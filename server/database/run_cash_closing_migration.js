const db = require('../config/db');

async function runCashClosingAndAuditMigration(existingConn = null) {
    const conn = existingConn || await db.getConnection();
    const shouldRelease = !existingConn;

    try {
        // 1. cash_movements.user_id
        const [cmUserCols] = await conn.query("SHOW COLUMNS FROM cash_movements LIKE 'user_id'");
        if (cmUserCols.length === 0) {
            await conn.query("ALTER TABLE cash_movements ADD COLUMN user_id INT NULL AFTER session_id");
            await conn.query("CREATE INDEX idx_cm_user_id ON cash_movements(user_id)");
            console.log("🔄 Migration: Added 'user_id' to cash_movements");
        }

        // 2. cash_movements.payment_method
        const [cmPayCols] = await conn.query("SHOW COLUMNS FROM cash_movements LIKE 'payment_method'");
        if (cmPayCols.length === 0) {
            await conn.query("ALTER TABLE cash_movements ADD COLUMN payment_method VARCHAR(30) NOT NULL DEFAULT 'cash' AFTER amount");
            console.log("🔄 Migration: Added 'payment_method' to cash_movements");
        }

        // 2b. cash_movements.category
        const [cmCatCols] = await conn.query("SHOW COLUMNS FROM cash_movements LIKE 'category'");
        if (cmCatCols.length === 0) {
            await conn.query("ALTER TABLE cash_movements ADD COLUMN category VARCHAR(60) NULL DEFAULT 'Otros' AFTER payment_method");
            console.log("🔄 Migration: Added 'category' to cash_movements");
        }

        // 2c. cash_movements.reference
        const [cmRefCols] = await conn.query("SHOW COLUMNS FROM cash_movements LIKE 'reference'");
        if (cmRefCols.length === 0) {
            await conn.query("ALTER TABLE cash_movements ADD COLUMN reference VARCHAR(100) NULL AFTER category");
            console.log("🔄 Migration: Added 'reference' to cash_movements");
        }

        // 2d. cash_sessions.counted_other_methods (para arqueo separado)
        const [csOtherCols] = await conn.query("SHOW COLUMNS FROM cash_sessions LIKE 'counted_other_methods'");
        if (csOtherCols.length === 0) {
            await conn.query("ALTER TABLE cash_sessions ADD COLUMN counted_other_methods DECIMAL(12,2) NULL DEFAULT 0.00 AFTER end_amount_physical");
            console.log("🔄 Migration: Added 'counted_other_methods' to cash_sessions");
        }

        // 3. daily_closings table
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

        // 4. audit_logs table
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
