const db = require('../config/db');

async function ensureColumn(conn, tableName, columnName, columnDefinition) {
    try {
        const [cols] = await conn.query(`SHOW COLUMNS FROM \`${tableName}\` LIKE ?`, [columnName]);
        if (cols.length === 0) {
            await conn.query(`ALTER TABLE \`${tableName}\` ADD COLUMN \`${columnName}\` ${columnDefinition}`);
            console.log(`🔄 Migration: Added '${columnName}' to ${tableName}`);
        }
    } catch (err) {
        if (err.code !== 'ER_DUP_FIELDNAME') {
            console.error(`⚠️ Migration warning (${tableName}.${columnName}):`, err.message);
        }
    }
}

async function ensureIndex(conn, tableName, indexName, columnName) {
    try {
        const [indexes] = await conn.query(`SHOW INDEX FROM \`${tableName}\` WHERE Key_name = ?`, [indexName]);
        if (indexes.length === 0) {
            await conn.query(`CREATE INDEX \`${indexName}\` ON \`${tableName}\`(\`${columnName}\`)`);
            console.log(`🔄 Migration: Added index '${indexName}' on ${tableName}(${columnName})`);
        }
    } catch (err) {
        if (err.code !== 'ER_DUP_KEYNAME') {
            console.error(`⚠️ Migration warning (index ${indexName}):`, err.message);
        }
    }
}

async function runCashClosingAndAuditMigration(existingConn = null) {
    const conn = existingConn || await db.getConnection();
    const shouldRelease = !existingConn;

    try {
        // 1. cash_movements columns (each step isolated & idempotent)
        await ensureColumn(conn, 'cash_movements', 'session_id', 'INT NULL');
        await ensureColumn(conn, 'cash_movements', 'user_id', 'INT NULL');
        await ensureIndex(conn, 'cash_movements', 'idx_cm_user_id', 'user_id');
        await ensureColumn(conn, 'cash_movements', 'payment_method', "VARCHAR(30) NOT NULL DEFAULT 'cash'");
        await ensureColumn(conn, 'cash_movements', 'category', "VARCHAR(60) NULL DEFAULT 'Otros'");
        await ensureColumn(conn, 'cash_movements', 'reference', 'VARCHAR(100) NULL');

        // 2. cash_sessions.counted_other_methods (para arqueo separado)
        await ensureColumn(conn, 'cash_sessions', 'counted_other_methods', 'DECIMAL(12,2) NULL DEFAULT 0.00');

        // 3. daily_closings table
        try {
            await conn.query(`
                CREATE TABLE IF NOT EXISTS daily_closings (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    closing_date DATE NOT NULL,
                    shift_label VARCHAR(50) NOT NULL DEFAULT 'DIA_COMPLETO',
                    closed_by_user_id INT NOT NULL,
                    closed_by_username VARCHAR(100) NULL,
                    opening_balance DECIMAL(12,2) NOT NULL DEFAULT 0.00,
                    total_billing DECIMAL(12,2) NOT NULL DEFAULT 0.00,
                    total_abonos DECIMAL(12,2) NOT NULL DEFAULT 0.00,
                    total_other_income DECIMAL(12,2) NOT NULL DEFAULT 0.00,
                    total_income DECIMAL(12,2) NOT NULL DEFAULT 0.00,
                    total_expenses DECIMAL(12,2) NOT NULL DEFAULT 0.00,
                    total_cancellations DECIMAL(12,2) NOT NULL DEFAULT 0.00,
                    net_expected DECIMAL(12,2) NOT NULL DEFAULT 0.00,
                    payment_methods_json JSON NULL,
                    cashiers_breakdown_json JSON NULL,
                    movements_snapshot_json JSON NULL,
                    notes TEXT NULL,
                    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                    UNIQUE KEY uq_daily_closing_date_shift (closing_date, shift_label),
                    KEY idx_daily_closings_date (closing_date),
                    KEY idx_daily_closings_user (closed_by_user_id)
                ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
            `);
        } catch (err) {
            console.error('⚠️ Migration warning (daily_closings):', err.message);
        }

        // 4. audit_logs table
        try {
            await conn.query(`
                CREATE TABLE IF NOT EXISTS audit_logs (
                    id BIGINT AUTO_INCREMENT PRIMARY KEY,
                    user_id INT NULL,
                    username VARCHAR(100) NOT NULL DEFAULT 'Sistema',
                    action VARCHAR(60) NOT NULL,
                    entity_type VARCHAR(60) NOT NULL,
                    entity_id VARCHAR(64) NULL,
                    old_values JSON NULL,
                    new_values JSON NULL,
                    description TEXT NULL,
                    ip_address VARCHAR(64) NULL,
                    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                    KEY idx_audit_created_at (created_at),
                    KEY idx_audit_user_id (user_id),
                    KEY idx_audit_action (action),
                    KEY idx_audit_entity (entity_type, entity_id)
                ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
            `);
        } catch (err) {
            console.error('⚠️ Migration warning (audit_logs):', err.message);
        }

        console.log("✅ Cash Closing & Audit Logs migration verified.");
    } finally {
        if (shouldRelease && conn) conn.release();
    }
}

if (require.main === module) {
    runCashClosingAndAuditMigration()
        .then(() => process.exit(0))
        .catch(err => {
            console.error("❌ Migration failed:", err);
            process.exit(1);
        });
}

module.exports = { runCashClosingAndAuditMigration };
