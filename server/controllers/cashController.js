const db = require('../config/db');
const { logAudit } = require('../utils/auditLogger');
const { runCashClosingAndAuditMigration } = require('../database/run_cash_closing_migration');

// Helper to get a valid user ID (fallback to first user if no auth)
async function getValidUser(reqUserId) {
    if (reqUserId) return reqUserId;
    const [rows] = await db.query("SELECT id FROM users ORDER BY id ASC LIMIT 1");
    return rows.length > 0 ? rows[0].id : 1;
}

// Check if CURRENT USER or ANYONE has open session
exports.getStatus = async (req, res) => {
    try {
        // Check for ANY globally open session
        const [rows] = await db.query(
            'SELECT s.*, u.username as opener_name FROM cash_sessions s JOIN users u ON s.user_id = u.id WHERE s.status = ? ORDER BY s.start_time DESC LIMIT 1',
            ['open']
        );
        res.json(rows.length > 0 ? rows[0] : null);
    } catch (err) { res.status(500).send(err.message); }
};

// Get Live Statistics
exports.getSessionStats = async (req, res) => {
    try {
        // Find globally open session
        const [sessions] = await db.query('SELECT * FROM cash_sessions WHERE status = ?', ['open']);
        if (!sessions.length) return res.json(null);

        const sessionId = sessions[0].id;
        const startAmount = parseFloat(sessions[0].start_amount);

        // 1. Sales Breakdown (linked to THIS session) - Exclude 'void' and 'OUT' (provider payments)
        const [payments] = await db.query(`
            SELECT payment_method, SUM(amount) as total, COUNT(*) as count 
            FROM transactions 
            WHERE session_id = ? AND (status = 'SUCCESS' OR status = 'COMPLETED') AND type NOT IN ('void', 'OUT')
            GROUP BY payment_method
        `, [sessionId]);

        const [txExpenses] = await db.query(`
            SELECT COALESCE(SUM(amount), 0) as total
            FROM transactions
            WHERE session_id = ? AND (status = 'SUCCESS' OR status = 'COMPLETED') AND type = 'OUT'
        `, [sessionId]);
        const providerExpenses = parseFloat(txExpenses[0]?.total || 0);

        const stats = { sales_cash: 0, sales_card: 0, sales_transfer: 0, sales_dollars: 0, tx_count: 0 };

        payments.forEach(p => {
            if (p.payment_method === 'cash') stats.sales_cash = parseFloat(p.total);
            else if (p.payment_method === 'card') stats.sales_card = parseFloat(p.total);
            else if (p.payment_method === 'transfer') stats.sales_transfer = parseFloat(p.total);
            else if (p.payment_method === 'dollars') stats.sales_dollars = parseFloat(p.total);
            stats.tx_count += p.count;
        });

        // 2. Cash Movements (Detect Refunds)
        const [moves] = await db.query(`
            SELECT type, amount, description FROM cash_movements WHERE session_id = ?
        `, [sessionId]);

        let manualIn = 0, manualOut = 0, refunds = 0;
        moves.forEach(m => {
            if (m.type === 'IN') {
                manualIn += parseFloat(m.amount);
            } else if (m.type === 'REFUND') {
                refunds += parseFloat(m.amount);
            } else if (m.type === 'OUT') {
                if (m.description && m.description.includes('[REEMB]')) {
                    refunds += parseFloat(m.amount);
                } else {
                    manualOut += parseFloat(m.amount);
                }
            }
        });

        const totalExpenses = manualOut + providerExpenses;
        const currentRate = parseFloat(sessions[0].exchange_rate || 37);
        const dollarsInCordobas = stats.sales_dollars * currentRate;
        // Refunds are a reversal of income, so they subtract from the expected cash
        const cashInDrawer = startAmount + stats.sales_cash + dollarsInCordobas + manualIn - totalExpenses - refunds;

        res.json({
            ...stats,
            manual_in: manualIn,
            manual_out: totalExpenses,
            refunds: refunds,
            start_amount: startAmount,
            cash_in_drawer: cashInDrawer,
            session_id: sessionId
        });

    } catch (err) { res.status(500).send(err); }
};

// Open Session (Global)
exports.openSession = async (req, res) => {
    const { start_amount, exchange_rate, current_user_id } = req.body;

    try {
        const userId = await getValidUser(current_user_id || req.user?.id);

        // Check if ANYONE has a box open
        const [existing] = await db.query('SELECT * FROM cash_sessions WHERE status = ?', ['open']);
        if (existing.length > 0) return res.status(400).json({ msg: 'Ya existe una sesión de caja abierta.' });

        const [openRes] = await db.query(
            'INSERT INTO cash_sessions (user_id, start_amount, exchange_rate, start_time, session_type, status) VALUES (?, ?, ?, NOW(), "GLOBAL", "open")',
            [userId, start_amount, exchange_rate || 37.00]
        );
        await logAudit(db, req, {
            action: 'ABRIR_CAJA',
            entityType: 'cash_session',
            entityId: openRes.insertId,
            newValues: { start_amount: parseFloat(start_amount), exchange_rate: parseFloat(exchange_rate || 37.00) },
            description: `Apertura de Caja Global con fondo inicial C$ ${parseFloat(start_amount || 0).toFixed(2)}`,
            userIdOverride: userId
        });
        res.json({ msg: 'Caja abierta correctamente' });
    } catch (err) {
        console.error("Open Session Error:", err);
        res.status(500).send('Server Error: ' + err.message);
    }
};

// Add Manual Movement
exports.addMovement = async (req, res) => {
    try {
        const { type, amount, description, payment_method, category, reference, current_user_id } = req.body;

        const moveType = String(type || '').trim().toUpperCase();
        if (moveType !== 'IN' && moveType !== 'OUT') {
            return res.status(400).json({ msg: 'Tipo de movimiento inválido (debe ser IN o OUT).', error: 'Tipo de movimiento inválido (debe ser IN o OUT).' });
        }

        const numAmount = parseFloat(amount);
        if (isNaN(numAmount) || numAmount <= 0) {
            return res.status(400).json({ msg: 'El monto debe ser un número mayor a 0.', error: 'El monto debe ser un número mayor a 0.' });
        }

        const cleanDesc = String(description || '').trim();
        if (!cleanDesc) {
            return res.status(400).json({ msg: 'La descripción del movimiento es requerida.', error: 'La descripción del movimiento es requerida.' });
        }

        const userId = await getValidUser(req.user?.id || current_user_id);
        const payMethod = String(payment_method || 'cash').trim().slice(0, 30) || 'cash';
        const moveCategory = String(category || 'Otros').trim().slice(0, 60) || 'Otros';
        const trimmedRef = reference !== undefined && reference !== null ? String(reference).trim() : '';
        const moveRef = trimmedRef ? trimmedRef.slice(0, 100) : null;

        // Find global session
        const [sessions] = await db.query('SELECT id FROM cash_sessions WHERE status = ? ORDER BY start_time DESC LIMIT 1', ['open']);
        if (sessions.length === 0) {
            return res.status(400).json({ msg: 'No hay ninguna caja abierta.', error: 'No hay ninguna caja abierta.' });
        }

        const [actors] = await db.query('SELECT username FROM users WHERE id = ? LIMIT 1', [userId]);
        const actorName = actors[0]?.username || 'Usuario';
        const suffix = ` (Por: ${actorName})`;
        const maxBaseLen = Math.max(0, 255 - suffix.length);
        const finalDesc = `${cleanDesc.slice(0, maxBaseLen)}${suffix}`;

        const insertSql = 'INSERT INTO cash_movements (session_id, user_id, type, amount, payment_method, category, reference, description) VALUES (?, ?, ?, ?, ?, ?, ?, ?)';
        const insertParams = [sessions[0].id, userId, moveType, numAmount, payMethod, moveCategory, moveRef, finalDesc];

        let moveRes;
        try {
            [moveRes] = await db.query(insertSql, insertParams);
        } catch (insertErr) {
            if (insertErr.code === 'ER_BAD_FIELD_ERROR' || insertErr.errno === 1054) {
                console.warn('⚠️ [cashController.addMovement] Missing column detected, running cash_movements migration and retrying:', insertErr.sqlMessage || insertErr.message);
                await runCashClosingAndAuditMigration();
                [moveRes] = await db.query(insertSql, insertParams);
            } else {
                throw insertErr;
            }
        }

        try {
            await logAudit(db, req, {
                action: 'CREAR_MOVIMIENTO',
                entityType: 'cash_movement',
                entityId: moveRes.insertId,
                newValues: { session_id: sessions[0].id, user_id: userId, type: moveType, amount: numAmount, payment_method: payMethod, category: moveCategory, reference: moveRef, description: cleanDesc },
                description: `Movimiento manual (${moveType === 'IN' ? 'Otra Entrada' : 'Gasto/Salida'} - ${moveCategory}) por C$ ${numAmount.toFixed(2)}: ${cleanDesc}`,
                userIdOverride: userId,
                usernameOverride: actorName
            });
        } catch (auditErr) {
            console.error('⚠️ [cashController.addMovement] Error registrando audit_logs (no bloqueante):', auditErr.message);
        }

        res.json({ msg: 'Movimiento registrado', id: moveRes.insertId });
    } catch (err) {
        console.error('❌ [cashController.addMovement] Error:', err);
        const errMsg = err.sqlMessage || err.message || 'Error interno al guardar movimiento.';
        res.status(500).json({ msg: errMsg, error: errMsg, message: errMsg, code: err.code || 'INTERNAL_ERROR' });
    }
};

// Close Session (Global)
exports.closeSession = async (req, res) => {
    const { session_id, end_amount_physical, counted_other_methods, closing_note, current_user_id } = req.body;
    const closerId = await getValidUser(current_user_id || req.user?.id);

    const physicalAmount = parseFloat(end_amount_physical);
    const otherMethodsAmount = parseFloat(counted_other_methods) || 0;
    if (end_amount_physical === undefined || end_amount_physical === '' || isNaN(physicalAmount)) {
        return res.status(400).json({ msg: 'El monto físico final es requerido y debe ser un número.' });
    }

    const connection = await db.getConnection();

    try {
        await connection.beginTransaction();

        // 1. Get Session with Lock to prevent double closure or concurrent modifications
        const [sessionRows] = await connection.query('SELECT * FROM cash_sessions WHERE id = ? FOR UPDATE', [session_id]);
        if (sessionRows.length === 0) {
            await connection.rollback();
            return res.status(404).json({ msg: 'Sesión no encontrada' });
        }
        const session = sessionRows[0];

        if (session.status === 'closed') {
            await connection.rollback();
            return res.status(400).json({ msg: 'Esta sesión ya ha sido cerrada previamente.' });
        }

        // 2. Calculate Sales Income (Cash and Dollars) - Only SUCCESSFUL and excluding 'OUT'
        const [income] = await connection.query(
            'SELECT payment_method, SUM(amount) as total FROM transactions WHERE session_id = ? AND (status = "SUCCESS" OR status = "COMPLETED") AND type NOT IN ("void", "OUT") GROUP BY payment_method',
            [session_id]
        );

        const [txOutRows] = await connection.query(
            'SELECT COALESCE(SUM(amount), 0) as total FROM transactions WHERE session_id = ? AND (status = "SUCCESS" OR status = "COMPLETED") AND type = "OUT"',
            [session_id]
        );
        const txProviderOut = Number(txOutRows[0]?.total || 0);

        let cashSales = 0, dollarSales = 0;
        income.forEach(i => {
            if (i.payment_method === 'cash') cashSales = Number(i.total);
            if (i.payment_method === 'dollars') dollarSales = Number(i.total);
        });

        // 3. Calculate Manual Movements (Detailed)
        const [movements] = await connection.query(
            'SELECT type, amount, description FROM cash_movements WHERE session_id = ?',
            [session_id]
        );

        let manualIn = 0, manualOut = 0, refunds = 0;
        movements.forEach(m => {
            if (m.type === 'IN') {
                manualIn += Number(m.amount);
            } else if (m.type === 'REFUND') {
                refunds += Number(m.amount);
            } else if (m.type === 'OUT') {
                if (m.description && m.description.includes('[REEMB]')) {
                    refunds += Number(m.amount);
                } else {
                    manualOut += Number(m.amount);
                }
            }
        });

        const startAmount = Number(session.start_amount);
        const sessionRate = parseFloat(session.exchange_rate || 37);
        const dollarValueInCordobas = dollarSales * sessionRate;

        // 4. Final Totals
        // Balance = Start + Sales + Manual In - Manual Out - Provider Out - Refunds
        const systemTotal = startAmount + cashSales + dollarValueInCordobas + manualIn - manualOut - txProviderOut - refunds;
        const difference = physicalAmount - systemTotal;

        // 5. Justification check — allow negative values but require a note if there's a discrepancy
        if (Math.abs(difference) > 0.99 && !closing_note) {
            await connection.rollback();
            return res.status(400).json({
                error: 'JUSTIFICATION_REQUIRED',
                msg: `Diferencia detectada de C$ ${difference.toFixed(2)}. Debe agregar una NOTA DE JUSTIFICACIÓN para cerrar con este descuadre.`,
                systemTotal,
                difference
            });
        }

        // 6. Update Session (Close it)
        await connection.query(
            `UPDATE cash_sessions SET 
             end_time = NOW(), 
             status = "closed", 
             end_amount_system = ?, 
             end_amount_physical = ?, 
             counted_other_methods = ?,
             difference = ?,
             closing_note = ?,
             closed_by_user_id = ?
             WHERE id = ?`,
            [systemTotal, physicalAmount, otherMethodsAmount, difference, closing_note || null, closerId, session_id]
        );

        await connection.commit();
        const arqueoEstado = Math.abs(difference) < 0.01 ? 'CUADRE_EXACTO' : (difference > 0 ? 'SOBRANTE' : 'FALTANTE');
        await logAudit(db, req, {
            action: Math.abs(difference) >= 0.01 ? 'ARQUEO_CON_DIFERENCIA' : 'CERRAR_CAJA',
            entityType: 'cash_session',
            entityId: session_id,
            oldValues: { status: 'open', start_amount: startAmount },
            newValues: { status: 'closed', end_amount_system: systemTotal, end_amount_physical: physicalAmount, counted_other_methods: otherMethodsAmount, difference, arqueo_estado: arqueoEstado, closing_note: closing_note || null },
            description: `Cierre de turno #${session_id} (${arqueoEstado}). Sistema: C$ ${systemTotal.toFixed(2)}, Físico: C$ ${physicalAmount.toFixed(2)}, Otros: C$ ${otherMethodsAmount.toFixed(2)}, Diferencia: C$ ${difference.toFixed(2)}`,
            userIdOverride: closerId
        });
        res.json({
            msg: 'Caja Cerrada Correctamente',
            stats: { systemTotal, end_amount_physical: physicalAmount, difference }
        });

    } catch (err) {
        await connection.rollback();
        console.error("Close Session Error:", err);
        res.status(500).json({ msg: 'Error crítico al cerrar caja: ' + err.message });
    } finally {
        connection.release();
    }
};
