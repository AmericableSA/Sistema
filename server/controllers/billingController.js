const db = require('../config/db');
const { logAudit } = require('../utils/auditLogger');

// Helper to get a valid user ID (fallback to first user if no auth)
async function getValidUser(reqUserId, reqUser) {
    if (reqUserId) return reqUserId;
    if (reqUser && reqUser.id) return reqUser.id;
    const [rows] = await db.query("SELECT id FROM users ORDER BY id ASC LIMIT 1");
    // Return found ID or strict 1 if DB is empty (which shouldn't happen)
    return rows.length > 0 ? rows[0].id : 1;
}

// --- HELPER: Calculate Months Difference ---
const getMonthDiff = (d1, d2) => {
    let months;
    months = (d2.getFullYear() - d1.getFullYear()) * 12;
    months -= d1.getMonth();
    months += d2.getMonth();
    return months <= 0 ? 0 : months;
};

// 1. Get Client Billing Status (Arrears & Total)
exports.getBillingDetails = async (req, res) => {
    const { clientId } = req.params;
    try {
        const [rows] = await db.query(`
            SELECT c.*, z.tariff as zone_tariff 
            FROM clients c 
            LEFT JOIN zones z ON c.zone_id = z.id 
            WHERE c.id = ?
        `, [clientId]);
        if (!rows.length) return res.status(404).json({ msg: 'Cliente no encontrado' });

        const client = rows[0];
        const [settings] = await db.query('SELECT * FROM system_settings');
        const settingsMap = settings.reduce((acc, row) => ({ ...acc, [row.setting_key]: row.setting_value }), {});

        const moraFee = parseFloat(settingsMap['mora_fee'] || 50);

        // OLD: Global Cutoff
        // const cutoffDay = parseInt(settingsMap['cutoff_day'] || 15);

        // NEW: Individual Cutoff based on "Mes Pagado" (Vencimiento)
        // Extract directly from string to avoid timezone offsets: "YYYY-MM-DD"
        let cutoffDay = 15;
        const todayStr = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Managua' });
        const todayParts = todayStr.split('-');
        const todayYear = parseInt(todayParts[0], 10);
        const todayMonth = parseInt(todayParts[1], 10) - 1;
        const currentDay = parseInt(todayParts[2], 10);

        let lastPaidYear = todayYear;
        let lastPaidMonth = todayMonth;

        const refDateObj = client.last_paid_month || client.created_at;
        if (refDateObj) {
            const dStr = new Date(refDateObj).toLocaleDateString('en-CA', { timeZone: 'America/Managua' });
            const parts = dStr.split('-');
            lastPaidYear = parseInt(parts[0], 10);
            lastPaidMonth = parseInt(parts[1], 10) - 1; // JS months 0-11
            cutoffDay = parseInt(parts[2], 10);
        }

        // Months diff interaction:
        let monthsOwedCount = (todayYear - lastPaidYear) * 12 + (todayMonth - lastPaidMonth);

        // Mora Logic
        let hasMora = false;
        if (monthsOwedCount > 1) {
            hasMora = true;
        } else if (monthsOwedCount === 1) {
            if (currentDay > cutoffDay) {
                hasMora = true;
            }
        }

        // If client already has mora stored
        const currentMoraBalance = parseFloat(client.mora_balance);

        // Prepare list of owed months names
        const owedMonths = [];
        let nextMonth = new Date(lastPaidYear, lastPaidMonth, 1);
        for (let i = 0; i < monthsOwedCount; i++) {
            nextMonth.setMonth(nextMonth.getMonth() + 1);
            owedMonths.push(nextMonth.toLocaleString('es-ES', { month: 'long', year: 'numeric' }));
        }

        res.json({
            client,
            months_owed: monthsOwedCount,
            owed_months_list: owedMonths,
            mora_amount: currentMoraBalance > 0 ? currentMoraBalance : (hasMora ? moraFee : 0),
            has_mora: hasMora || currentMoraBalance > 0,
            simulated_total: (monthsOwedCount * 12) + (hasMora ? moraFee : 0),
            client_cutoff_day: cutoffDay // Info for frontend
        });

    } catch (err) { res.status(500).send(err); }
};

// 2. Transact (Unified)
exports.createTransaction = async (req, res) => {
    const {
        client_id, type, amount, payment_method, description,
        items, service_plan_id, justification, reference_id, // EXPLICIT DESTRUCTURE
        details_json, collector_id, current_user_id
    } = req.body;
    console.log("Create Transaction Body:", req.body);
    console.log("Using Reference ID:", reference_id);

    const reqUserId = await getValidUser(current_user_id, req.user);
    const conn = await db.getConnection();

    try {
        await conn.beginTransaction();

        // 1. Determine Correct Cash Session (Unified Global Box)
        // Since there is only a single global cash register, we query the currently open session.
        let [sessions] = await conn.query(
            'SELECT id, exchange_rate FROM cash_sessions WHERE status = "open" LIMIT 1'
        );

        if (sessions.length === 0) {
            await conn.rollback();
            return res.status(403).json({ msg: 'No hay caja abierta. Por favor abre caja primero.' });
        }

        const session = sessions[0];
        const sessionId = session.id;
        const currentRate = session.exchange_rate;

        const [trxRes] = await conn.query(
            `INSERT INTO transactions 
            (session_id, client_id, amount, type, payment_method, description, justification, service_plan_id, reference_id, exchange_rate, details_json, collector_id, status) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'SUCCESS')`,
            [sessionId, client_id || null, amount, type, payment_method, description, justification, service_plan_id, reference_id || null, currentRate, JSON.stringify({ ...details_json, items }), collector_id || reqUserId]
        );
        const transactionId = trxRes.insertId;

        // Inventory Logic (Enhanced for Bundles and Kardex History)
        if (items && items.length > 0) {
            for (const item of items) {
                const itemQty = parseFloat(item.quantity) || 1;
                // 1. Check Product Type
                const [pRows] = await conn.query('SELECT id, type, current_stock, name, selling_price, creates_service_order, service_order_type FROM products WHERE id = ?', [item.product_id]);
                if (!pRows.length) throw new Error(`Producto ID ${item.product_id} no encontrado.`);
                const product = pRows[0];

                let itemsToDeduct = [];

                if (product.type === 'bundle') {
                    // Fetch Ingredients
                    const [bItems] = await conn.query('SELECT product_id, quantity FROM bundle_items WHERE bundle_id = ?', [item.product_id]);
                    if (!bItems.length) throw new Error(`El combo ${product.name} está vacío.`);

                    // Multiply: BundleQty (Sold) * IngredientQty (Recipe)
                    itemsToDeduct = bItems.map(bi => ({
                        product_id: bi.product_id,
                        quantity: bi.quantity * itemQty,
                        bundleName: product.name
                    }));
                } else if (product.type !== 'service') {
                    // Regular Product / Material (any non-service item deducts stock)
                    itemsToDeduct = [{ product_id: item.product_id, quantity: itemQty, bundleName: null }];
                }
                // Services don't deduct stock

                // 2. Process Deductions & Kardex Tracking
                for (const dItem of itemsToDeduct) {
                    // Check Stock
                    const [stockRows] = await conn.query('SELECT current_stock, name, selling_price, unit_cost FROM products WHERE id = ?', [dItem.product_id]);
                    if (!stockRows.length) continue;

                    const comp = stockRows[0];
                    if (comp.current_stock < dItem.quantity) {
                        throw new Error(`Stock insuficiente de: ${comp.name} (Requerido: ${dItem.quantity}, Disponible: ${comp.current_stock})`);
                    }

                    // Deduct Stock from Products (Merma)
                    await conn.query('UPDATE products SET current_stock = current_stock - ? WHERE id = ?', [dItem.quantity, dItem.product_id]);

                    // Log to inventory_moves (legacy/operational)
                    await conn.query(
                        `INSERT INTO inventory_moves(product_id, transaction_id, quantity, type) VALUES(?, ?, ?, 'sale')`,
                        [dItem.product_id, transactionId, -dItem.quantity]
                    );

                    // Log to inventory_transactions (Core Kardex History)
                    const invoiceRef = reference_id || `#${transactionId}`;
                    const reasonText = dItem.bundleName
                        ? `Venta Combo ${dItem.bundleName} (Factura ${invoiceRef})`
                        : `Venta Factura ${invoiceRef} - ${comp.name} (x${dItem.quantity})`;

                    await conn.query(
                        `INSERT INTO inventory_transactions (product_id, user_id, transaction_type, quantity, unit_price, reason)
                         VALUES (?, ?, 'OUT', ?, ?, ?)`,
                        [dItem.product_id, reqUserId, dItem.quantity, comp.selling_price || 0, reasonText]
                    );
                }

                // CHECK FOR AUTOMATIC SERVICE ORDER — driven by the product flag
                if (product.creates_service_order) {
                    const orderType = product.service_order_type || 'SERVICE';
                    const orderDesc = `Auto-generado al facturar: ${product.name}`;
                    await conn.query(
                        `INSERT INTO service_orders (client_id, type, status, description, created_by_user_id, created_at) 
                         VALUES (?, ?, 'PENDING', ?, ?, NOW())`,
                        [client_id || null, orderType, orderDesc, reqUserId]
                    );
                }
            }
        }

        // AUTO-UPDATE CLIENT DATES
        if (client_id && details_json && details_json.months_paid > 0) {
            const monthsToAdd = parseInt(details_json.months_paid, 10) || 0;

            // SMART STATUS: If paying months, reactivate client if suspended
            await conn.query(`
                UPDATE clients 
                SET last_paid_month = DATE_ADD(last_paid_month, INTERVAL ? MONTH), mora_balance = 0, has_mora = FALSE, status = 'active', last_payment_date = NOW()
                WHERE id = ?
            `, [monthsToAdd, client_id]);
        }

        // If Just Mora paid? 
        if (client_id && details_json && details_json.mora_paid > 0) {
            await conn.query('UPDATE clients SET mora_balance = 0 WHERE id = ?', [client_id]);
        }

        // RECONNECTION LOGIC
        if (client_id && details_json && details_json.reconnection_paid) {
            await conn.query("UPDATE clients SET status = 'active', reconnection_date = NOW() WHERE id = ?", [client_id]);

            // Create Service Order automatically (User Request)
            await conn.query(
                `INSERT INTO service_orders (client_id, type, status, created_by_user_id, created_at) 
                 VALUES (?, 'RECONNECTION', 'PENDING', ?, NOW())`,
                [client_id, reqUserId]
            );
        }

        // HISTORY LOGGING (Requirement: "que se asocie al historial")
        // We log the payment so it appears in the Client Timeline
        const logDetails = `Pago Registrado. Factura: #${req.body.reference_id || 'S/N'}. Meses: ${details_json.months_paid || 0}. Total: ${amount}.`;
        await conn.query(
            'INSERT INTO client_logs (client_id, user_id, action, details) VALUES (?, ?, ?, ?)',
            [client_id, reqUserId, 'PAYMENT', logDetails]
        );

        await conn.commit();
        await logAudit(db, req, {
            action: 'CREAR_PAGO',
            entityType: 'transaction',
            entityId: transactionId,
            newValues: { client_id: client_id || null, type, amount: parseFloat(amount), payment_method, reference_id: reference_id || null, collector_id: collector_id || reqUserId },
            description: `Cobro registrado (${type}) por C$ ${parseFloat(amount || 0).toFixed(2)}. Ref: ${reference_id || 'S/N'}`,
            userIdOverride: reqUserId
        });
        res.json({ msg: 'Cobro registrado exitosamente', transactionId });

    } catch (err) {
        await conn.rollback();
        console.error(err);
        // Return JSON so frontend can parse 'msg'
        res.status(400).json({ msg: err.message });
    } finally {
        conn.release();
    }
};

// 3. Get History (Filtered) — Timezone-safe: Nicaragua CST (UTC-6)
exports.getDailyTransactions = async (req, res) => {
    try {
        const { startDate, endDate, search, limit, collector, txType, status, paymentMethod } = req.query;

        // ── Zona horaria Nicaragua: convertimos created_at a UTC-6 para filtrar por fecha local ──
        const TZ_FROM = '+00:00';
        const TZ_NI = '-06:00';

        // Base Queries — usamos CONVERT_TZ para que DATE() aplique en hora de Nicaragua
        let querySales = `
            SELECT t.id, t.amount, t.description, t.created_at, 'SALE' as type,
                   t.type as tx_category, t.payment_method,
                   c.full_name as client_name, c.contract_number, t.status, t.cancellation_reason,
                   COALESCE(NULLIF(t.reference_id, ''), '⚠️ SIN NUMERO ⚠️') as reference_id
            FROM transactions t
            LEFT JOIN clients c ON t.client_id = c.id
            WHERE 1=1
        `;
        let queryMoves = `
            SELECT id, amount, description, created_at, type,
                   type as tx_category, 'cash' as payment_method,
                   NULL as client_name, NULL as contract_number, 'COMPLETED' as status, NULL as cancellation_reason, NULL as reference_id
            FROM cash_movements
            WHERE 1=1
        `;
        const paramsSales = [];
        const paramsMoves = [];

        // ── Filtros de fecha usando DATE en zona Nicaragua ──
        if (startDate) {
            querySales += ` AND DATE(CONVERT_TZ(t.created_at, '${TZ_FROM}', '${TZ_NI}')) >= ?`;
            queryMoves += ` AND DATE(CONVERT_TZ(created_at, '${TZ_FROM}', '${TZ_NI}')) >= ?`;
            paramsSales.push(startDate);
            paramsMoves.push(startDate);
        }
        if (endDate) {
            querySales += ` AND DATE(CONVERT_TZ(t.created_at, '${TZ_FROM}', '${TZ_NI}')) <= ?`;
            queryMoves += ` AND DATE(CONVERT_TZ(created_at, '${TZ_FROM}', '${TZ_NI}')) <= ?`;
            paramsSales.push(endDate);
            paramsMoves.push(endDate);
        }

        // ── Filtro por cobrador (desde la caja) ──
        if (collector && collector !== '') {
            querySales += ` AND t.collector_id = ?`;
            paramsSales.push(collector);
            queryMoves += ` AND 1=0`;
        }

        // ── Filtro por Categoría de Transacción (Mensualidad, Instalación, Materiales, Movimiento) ──
        if (txType && txType !== 'all') {
            if (txType === 'IN' || txType === 'OUT') {
                querySales += ` AND 1=0`;
                queryMoves += ` AND type = ?`;
                paramsMoves.push(txType);
            } else if (txType === 'materials' || txType === 'material_sale') {
                querySales += ` AND (t.type = 'material_sale' OR t.description LIKE '%Material%' OR t.description LIKE '%Producto%')`;
                queryMoves += ` AND 1=0`;
            } else {
                querySales += ` AND t.type = ?`;
                paramsSales.push(txType);
                queryMoves += ` AND 1=0`;
            }
        }

        // ── Filtro por Método de Pago ──
        if (paymentMethod && paymentMethod !== 'all') {
            querySales += ` AND t.payment_method = ?`;
            paramsSales.push(paymentMethod);
            if (paymentMethod !== 'cash') {
                queryMoves += ` AND 1=0`;
            }
        }

        // ── Filtro por Estado (SUCCESS/COMPLETED vs CANCELLED) ──
        if (status && status !== 'all') {
            if (status === 'CANCELLED') {
                querySales += ` AND t.status = 'CANCELLED'`;
                queryMoves += ` AND 1=0`;
            } else if (status === 'SUCCESS' || status === 'COMPLETED') {
                querySales += ` AND (t.status = 'SUCCESS' OR t.status = 'COMPLETED')`;
            }
        }

        // ── Búsqueda de texto (Nombre, Contrato, Factura, Concepto) ──
        if (search) {
            const likeTerm = `%${search}%`;
            querySales += ' AND (t.description LIKE ? OR c.full_name LIKE ? OR c.contract_number LIKE ? OR c.id LIKE ? OR t.reference_id LIKE ?)';
            queryMoves += ' AND (description LIKE ? OR id LIKE ?)';
            paramsSales.push(likeTerm, likeTerm, likeTerm, likeTerm, likeTerm);
            paramsMoves.push(likeTerm, likeTerm);
        }

        // ── Paginación ──
        const pageNum = parseInt(limit === 'all' ? 1 : req.query.page) || 1;
        const pageSize = parseInt(limit === 'all' ? 1000000 : limit) || 15;
        const offset = (pageNum - 1) * pageSize;

        const finalQuery = `
            SELECT * FROM (
                ${querySales}
                UNION ALL
                ${queryMoves}
            ) as combined
            ORDER BY created_at DESC
            LIMIT ? OFFSET ?
        `;

        const finalParams = [...paramsSales, ...paramsMoves, pageSize, offset];
        const [rows] = await db.query(finalQuery, finalParams);

        // ── Conteo total y métricas sumarias ──
        const summaryQuery = `
            SELECT 
                COUNT(*) as total_count,
                COALESCE(SUM(CASE WHEN (type = 'SALE' OR type = 'IN') AND (status != 'CANCELLED' OR status IS NULL) THEN amount ELSE 0 END), 0) as total_income,
                COALESCE(SUM(CASE WHEN type = 'OUT' THEN amount ELSE 0 END), 0) as total_expense,
                COALESCE(SUM(CASE WHEN status = 'CANCELLED' THEN amount ELSE 0 END), 0) as total_cancelled
            FROM (
                ${querySales}
                UNION ALL
                ${queryMoves}
            ) as combined_summary
        `;
        const [summaryRes] = await db.query(summaryQuery, [...paramsSales, ...paramsMoves]);
        const summary = summaryRes[0] || { total_count: 0, total_income: 0, total_expense: 0, total_cancelled: 0 };
        const total = summary.total_count;

        res.json({
            data: rows,
            summary: {
                totalIncome: parseFloat(summary.total_income || 0),
                totalExpense: parseFloat(summary.total_expense || 0),
                totalCancelled: parseFloat(summary.total_cancelled || 0),
                netBalance: parseFloat(summary.total_income || 0) - parseFloat(summary.total_expense || 0)
            },
            pagination: {
                total,
                page: pageNum,
                limit: pageSize,
                totalPages: Math.ceil(total / pageSize)
            }
        });

    } catch (err) {
        console.error('getDailyTransactions Error:', err);
        res.status(500).send(err);
    }
};

// 4. Get Single Transaction (For Reprint)

exports.getTransactionById = async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT t.*, c.full_name as client_name, c.contract_number, 
                   COALESCE(u_col.full_name, u_sess.full_name) as collector_name, 
                   COALESCE(u_col.username, u_sess.username) as collector_username
            FROM transactions t 
            LEFT JOIN clients c ON t.client_id = c.id
            LEFT JOIN cash_sessions s ON t.session_id = s.id
            LEFT JOIN users u_sess ON s.user_id = u_sess.id
            LEFT JOIN users u_col ON t.collector_id = u_col.id
            WHERE t.id = ?
        `, [req.params.id]);

        if (!rows.length) return res.status(404).json({ msg: 'Transacción no encontrada' });

        const tx = rows[0];
        // Parse details to get items
        let details = {};
        if (typeof tx.details_json === 'string') {
            try { details = JSON.parse(tx.details_json); } catch (e) { }
        } else if (typeof tx.details_json === 'object' && tx.details_json !== null) {
            details = tx.details_json;
        }

        const result = {
            ...tx,
            items: details.items || [], // Recover items for receipt
            months_paid: details.months_paid,
            mora_paid: details.mora_paid
        };
        res.json(result);
    } catch (err) { res.status(500).send(err.message); }
};

// 5. Cancel Transaction (Refund & Revert)
exports.cancelTransaction = async (req, res) => {
    const { id } = req.params;
    const { reason, current_user_id } = req.body;

    if (!reason) return res.status(400).json({ msg: 'Debe especificar un motivo de cancelación' });

    // Helper to get user ID
    const reqUserId = current_user_id || 1; // Fallback or use getValidUser logic if available in scope

    // Check if getValidUser is available in scope (it was defined at top). 
    // Yes, line 4: async function getValidUser(reqUserId) ...

    const validUserId = await getValidUser(reqUserId, req.user);
    const conn = await db.getConnection();

    try {
        await conn.beginTransaction();

        // 1. Fetch Transaction
        const [rows] = await conn.query('SELECT * FROM transactions WHERE id = ?', [id]);
        if (rows.length === 0) {
            await conn.rollback();
            return res.status(404).json({ msg: 'Transacción no encontrada' });
        }
        const tx = rows[0];

        if (tx.status === 'CANCELLED') {
            await conn.rollback();
            return res.status(400).json({ msg: 'Esta transacción ya está cancelada' });
        }

        // 2. Find Open Session (Unified Global Box)
        let [sessions] = await conn.query(
            'SELECT id FROM cash_sessions WHERE status = "open" LIMIT 1'
        );

        if (sessions.length === 0) {
            await conn.rollback();
            return res.status(403).json({ msg: 'No hay ninguna caja abierta para registrar el reembolso. Abra caja primero.' });
        }

        // En el flujo actual, las anulaciones son solo lógicas para el sistema de clientes
        // y no implican una devolución física del efectivo en la gaveta, especialmente si
        // provienen de sesiones anteriores.
        // Por ende, no se inserta 'REFUND' ni 'OUT' en la caja actual, manteniendo la 
        // integridad del conteo físico.        // 4. Update Transaction Status
        await conn.query(
            `UPDATE transactions 
             SET status = 'CANCELLED', cancellation_reason = ?, cancelled_by = ?, cancelled_at = NOW() 
             WHERE id = ?`,
            [reason, validUserId, id]
        );

        // 5. Revert Client Dates & Status (Rollback to previous state)
        if (tx.client_id) {
            let details = {};
            if (typeof tx.details_json === 'string') {
                try { details = JSON.parse(tx.details_json); } catch (e) { }
            } else if (typeof tx.details_json === 'object' && tx.details_json !== null) {
                details = tx.details_json;
            }

            const monthsPaid = parseInt(details.months_paid, 10) || 0;
            const hadReconnection = details.include_reconnection || details.reconnection_fee > 0;

            // 5a. Revert Mes Pagado & Status
            let [cRows] = await conn.query('SELECT status FROM clients WHERE id = ?', [tx.client_id]);
            if (cRows.length > 0) {
                let updateFields = {};

                // Revert Status if it was a reconnection
                if (hadReconnection) {
                    updateFields.status = 'suspended';
                }

                // Revert Last Payment Date (Find previous successful payment)
                const [prevTx] = await conn.query(
                    'SELECT created_at FROM transactions WHERE client_id = ? AND status = "SUCCESS" AND id != ? ORDER BY created_at DESC LIMIT 1',
                    [tx.client_id, id]
                );

                if (prevTx.length > 0) {
                    updateFields.last_payment_date = prevTx[0].created_at;
                } else {
                    updateFields.last_payment_date = null;
                }

                if (Object.keys(updateFields).length > 0) {
                    const setClause = Object.keys(updateFields).map(k => `${k} = ?`).join(', ');
                    const setValues = Object.values(updateFields);
                    await conn.query(`UPDATE clients SET ${setClause} WHERE id = ?`, [...setValues, tx.client_id]);
                }

                // Safely revert month using Database logic instead of JS Dates timezone parsing
                if (monthsPaid > 0) {
                    await conn.query('UPDATE clients SET last_paid_month = DATE_SUB(last_paid_month, INTERVAL ? MONTH) WHERE id = ?', [monthsPaid, tx.client_id]);
                }
            }
        }

        // 5b. Revert Inventory Stock & Log Reversal (if items were sold)
        let parsedDetails = {};
        if (typeof tx.details_json === 'string') {
            try { parsedDetails = JSON.parse(tx.details_json); } catch (e) { }
        } else if (typeof tx.details_json === 'object' && tx.details_json !== null) {
            parsedDetails = tx.details_json;
        }

        if (parsedDetails.items && Array.isArray(parsedDetails.items) && parsedDetails.items.length > 0) {
            for (const item of parsedDetails.items) {
                const itemQty = parseFloat(item.quantity) || 1;
                const [pRows] = await conn.query('SELECT id, type, name, selling_price FROM products WHERE id = ?', [item.product_id]);
                if (!pRows.length) continue;
                const product = pRows[0];

                let itemsToRestore = [];
                if (product.type === 'bundle') {
                    const [bItems] = await conn.query('SELECT product_id, quantity FROM bundle_items WHERE bundle_id = ?', [item.product_id]);
                    itemsToRestore = bItems.map(bi => ({
                        product_id: bi.product_id,
                        quantity: bi.quantity * itemQty,
                        bundleName: product.name
                    }));
                } else if (product.type !== 'service') {
                    itemsToRestore = [{ product_id: item.product_id, quantity: itemQty, bundleName: null }];
                }

                for (const rItem of itemsToRestore) {
                    await conn.query('UPDATE products SET current_stock = current_stock + ? WHERE id = ?', [rItem.quantity, rItem.product_id]);

                    const invoiceRef = tx.reference_id || `#${id}`;
                    const revReason = rItem.bundleName
                        ? `Anulación Factura ${invoiceRef} - Devolución Combo ${rItem.bundleName}`
                        : `Anulación Factura ${invoiceRef} - Devolución ${product.name} (x${rItem.quantity})`;

                    await conn.query(
                        `INSERT INTO inventory_transactions (product_id, user_id, transaction_type, quantity, unit_price, reason)
                         VALUES (?, ?, 'IN', ?, ?, ?)`,
                        [rItem.product_id, validUserId, rItem.quantity, product.selling_price || 0, revReason]
                    );

                    await conn.query(
                        `INSERT INTO inventory_moves (product_id, transaction_id, quantity, type)
                         VALUES (?, ?, ?, 'adjustment')`,
                        [rItem.product_id, id, rItem.quantity]
                    );
                }
            }
        }

        // 6. Log interaction
        if (tx.client_id) {
            await conn.query(
                'INSERT INTO client_logs (client_id, user_id, action, details) VALUES (?, ?, ?, ?)',
                [tx.client_id, validUserId, 'CANCELLATION', `Factura #${tx.reference_id || id} Cancelada. Reembolso: ${tx.amount}. Motivo: ${reason}`]
            );
        }

        await conn.commit();
        await logAudit(db, req, {
            action: 'ANULAR_FACTURA',
            entityType: 'transaction',
            entityId: id,
            oldValues: { status: tx.status, amount: parseFloat(tx.amount), reference_id: tx.reference_id },
            newValues: { status: 'CANCELLED', cancellation_reason: reason },
            description: `Factura #${tx.reference_id || id} anulada por C$ ${parseFloat(tx.amount || 0).toFixed(2)}. Motivo: ${reason}`,
            userIdOverride: validUserId
        });
        res.json({ msg: 'Factura cancelada y reembolso registrado correctamente.' });

    } catch (err) {
        await conn.rollback();
        console.error("Cancel Transaction Error:", err);
        res.status(500).json({ msg: 'Error crítico al cancelar: ' + err.message });
    } finally {
        conn.release();
    }
};
