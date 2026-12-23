const db = require('../config/db');

/**
 * Extrae la IP real del cliente desde Express req.
 */
function getClientIp(req) {
    if (!req) return null;
    const forwarded = req.headers && req.headers['x-forwarded-for'];
    if (forwarded) {
        return String(forwarded).split(',')[0].trim().slice(0, 64);
    }
    return (req.ip || req.connection?.remoteAddress || null);
}

/**
 * Helper reutilizable para registrar eventos en audit_logs.
 * Nunca lanza excepción hacia el flujo principal para no romper operaciones críticas.
 *
 * @param {object|null} connOrPool - Conexión activa o pool (si es null usa db)
 * @param {object|null} req - Objeto Express Request
 * @param {object} payload - { action, entityType, entityId, oldValues, newValues, description, userIdOverride, usernameOverride }
 */
async function logAudit(connOrPool, req, payload = {}) {
    try {
        const executor = connOrPool || db;
        const {
            action = 'UNKNOWN',
            entityType = 'SYSTEM',
            entityId = null,
            oldValues = null,
            newValues = null,
            description = null,
            userIdOverride = null,
            usernameOverride = null
        } = payload;

        let userId = userIdOverride || req?.user?.id || req?.body?.current_user_id || null;
        let username = usernameOverride || req?.user?.username || null;

        if (!username && userId) {
            try {
                const [uRows] = await executor.query('SELECT username FROM users WHERE id = ? LIMIT 1', [userId]);
                if (uRows && uRows.length > 0) {
                    username = uRows[0].username;
                }
            } catch (_) {
                // fallback silencioso
            }
        }

        const ipAddress = getClientIp(req);

        await executor.query(
            `INSERT INTO audit_logs
             (user_id, username, action, entity_type, entity_id, old_values, new_values, description, ip_address)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                userId || null,
                username || 'Sistema',
                String(action).slice(0, 60),
                String(entityType).slice(0, 60),
                entityId !== null && entityId !== undefined ? String(entityId).slice(0, 64) : null,
                oldValues ? JSON.stringify(oldValues) : null,
                newValues ? JSON.stringify(newValues) : null,
                description || null,
                ipAddress
            ]
        );
    } catch (err) {
        console.error('⚠️ [auditLogger] Error registrando auditoría (no bloqueante):', err.message);
    }
}

module.exports = { logAudit };
