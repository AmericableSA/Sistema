-- ============================================================================
-- Migración Idempotente: Cierre de Caja Diario Inmutable + Bitácora de Auditoría
-- Compatible con MySQL 8+ (Zona horaria Nicaragua UTC-6)
-- ============================================================================

-- 1. Asegurar columnas user_id y payment_method en cash_movements
-- (Ejecutar con procedimiento seguro o mediante run_cash_closing_migration.js)

-- 2. Tabla de Cierres de Caja Diarios (Histórico auditable e inmutable)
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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Tabla de Bitácora de Auditoría por Usuario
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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
