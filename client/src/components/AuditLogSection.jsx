import React, { useState, useEffect, useCallback, useMemo } from 'react';
import styled from 'styled-components';
import { FaShieldAlt, FaSearch, FaSync } from 'react-icons/fa';

const Box = styled.div`
  background: rgba(30, 41, 59, 0.55);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 20px;
  padding: clamp(1rem, 2.5vw, 1.5rem);
  margin-bottom: 2rem;
`;

const FiltersRow = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
  gap: 0.75rem;
  margin-bottom: 1rem;
`;

const Input = styled.input`
  background: rgba(15, 23, 42, 0.7);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: #f8fafc;
  padding: 0.55rem 0.85rem;
  border-radius: 10px;
  font-size: 0.85rem;
  outline: none;
  &:focus { border-color: #3b82f6; }
`;

const Select = styled.select`
  background: rgba(15, 23, 42, 0.7);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: #f8fafc;
  padding: 0.55rem 0.85rem;
  border-radius: 10px;
  font-size: 0.85rem;
  outline: none;
  option { background: #1e293b; }
`;

const TableWrap = styled.div`
  width: 100%;
  overflow-x: auto;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.06);
  max-height: 440px;
  overflow-y: auto;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  min-width: 760px;
  th, td {
    padding: 0.7rem 0.85rem;
    text-align: left;
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    font-size: 0.83rem;
    color: #cbd5e1;
    vertical-align: top;
  }
  th {
    position: sticky;
    top: 0;
    background: rgba(15, 23, 42, 0.95);
    color: #94a3b8;
    font-size: 0.72rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
  tbody tr:hover td { background: rgba(255, 255, 255, 0.03); }
`;

const Badge = styled.span`
  display: inline-block;
  padding: 0.2rem 0.55rem;
  border-radius: 8px;
  font-size: 0.72rem;
  font-weight: 700;
  background: ${p => p.$bg || 'rgba(59,130,246,0.15)'};
  color: ${p => p.$color || '#60a5fa'};
  border: 1px solid ${p => p.$border || 'rgba(59,130,246,0.3)'};
`;

const ACTION_COLORS = {
    CREAR_PAGO: { bg: 'rgba(16,185,129,0.15)', color: '#34d399', border: 'rgba(16,185,129,0.3)' },
    CREAR_MOVIMIENTO: { bg: 'rgba(14,165,233,0.15)', color: '#38bdf8', border: 'rgba(14,165,233,0.3)' },
    ANULAR_FACTURA: { bg: 'rgba(239,68,68,0.15)', color: '#f87171', border: 'rgba(239,68,68,0.3)' },
    ABRIR_CAJA: { bg: 'rgba(59,130,246,0.15)', color: '#60a5fa', border: 'rgba(59,130,246,0.3)' },
    CERRAR_CAJA: { bg: 'rgba(245,158,11,0.15)', color: '#fbbf24', border: 'rgba(245,158,11,0.3)' },
    GUARDAR_CIERRE_DIARIO: { bg: 'rgba(139,92,246,0.15)', color: '#c4b5fd', border: 'rgba(139,92,246,0.3)' },
    PAGO_PROVEEDOR: { bg: 'rgba(244,63,94,0.15)', color: '#fb7185', border: 'rgba(244,63,94,0.3)' }
};

const AuditLogSection = ({ startDate, endDate, usersList = [] }) => {
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(false);
    const [userId, setUserId] = useState('');
    const [action, setAction] = useState('ALL');
    const [search, setSearch] = useState('');
    const [expandedId, setExpandedId] = useState(null);

    const fetchLogs = useCallback(async () => {
        setLoading(true);
        try {
            const token = localStorage.getItem('token');
            const apiBase = (import.meta.env.VITE_API_URL || '/api') + '/reports';
            const params = new URLSearchParams({
                ...(startDate ? { startDate } : {}),
                ...(endDate ? { endDate } : {}),
                ...(userId ? { userId } : {}),
                ...(action && action !== 'ALL' ? { action } : {}),
                limit: '100'
            });
            const res = await fetch(`${apiBase}/audit-logs?${params.toString()}`, {
                headers: token ? { Authorization: `Bearer ${token}` } : {}
            });
            if (res.ok) {
                const json = await res.json();
                setLogs(Array.isArray(json.data) ? json.data : []);
            }
        } catch (e) {
            console.error('Error cargando bitácora:', e);
        } finally {
            setLoading(false);
        }
    }, [startDate, endDate, userId, action]);

    useEffect(() => {
        fetchLogs();
    }, [fetchLogs]);

    const filteredLogs = useMemo(() => {
        const q = search.trim().toLowerCase();
        if (!q) return logs;
        return logs.filter(l =>
            String(l.username || '').toLowerCase().includes(q) ||
            String(l.description || '').toLowerCase().includes(q) ||
            String(l.action || '').toLowerCase().includes(q) ||
            String(l.entity_id || '').toLowerCase().includes(q)
        );
    }, [logs, search]);

    const formatDateTime = (iso) => {
        if (!iso) return '—';
        return new Date(iso).toLocaleString('es-NI', {
            timeZone: 'America/Managua',
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
        });
    };

    return (
        <Box>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1rem' }}>
                <h2 style={{ margin: 0, fontSize: '1.2rem', color: '#f8fafc', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <FaShieldAlt color="#a78bfa" /> Bitácora de Auditoría por Usuario
                </h2>
                <button
                    onClick={fetchLogs}
                    disabled={loading}
                    style={{
                        display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
                        padding: '0.45rem 0.9rem', borderRadius: '10px', cursor: 'pointer',
                        background: 'rgba(139,92,246,0.15)', color: '#c4b5fd',
                        border: '1px solid rgba(139,92,246,0.35)', fontWeight: 600, fontSize: '0.82rem'
                    }}
                >
                    <FaSync /> {loading ? 'Cargando...' : 'Actualizar'}
                </button>
            </div>

            <FiltersRow>
                <div style={{ position: 'relative' }}>
                    <FaSearch style={{ position: 'absolute', left: 11, top: 11, color: '#64748b' }} />
                    <Input
                        style={{ width: '100%', paddingLeft: '2rem' }}
                        placeholder="Buscar usuario, descripción, ID..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />
                </div>
                <Select value={userId} onChange={e => setUserId(e.target.value)}>
                    <option value="">Todos los usuarios</option>
                    {usersList.map(u => (
                        <option key={u.id} value={u.id}>{u.full_name || u.username} (@{u.username})</option>
                    ))}
                </Select>
                <Select value={action} onChange={e => setAction(e.target.value)}>
                    <option value="ALL">Todas las acciones</option>
                    <option value="CREAR_PAGO">Crear Pago</option>
                    <option value="CREAR_MOVIMIENTO">Crear Movimiento</option>
                    <option value="ANULAR_FACTURA">Anular Factura</option>
                    <option value="ABRIR_CAJA">Abrir Caja</option>
                    <option value="CERRAR_CAJA">Cerrar Caja</option>
                    <option value="GUARDAR_CIERRE_DIARIO">Guardar Cierre Diario</option>
                    <option value="PAGO_PROVEEDOR">Pago a Proveedor</option>
                </Select>
            </FiltersRow>

            <TableWrap>
                <Table>
                    <thead>
                        <tr>
                            <th>Fecha / Hora (NI)</th>
                            <th>Usuario</th>
                            <th>Acción</th>
                            <th>Entidad</th>
                            <th>Descripción</th>
                            <th>Detalle</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading && filteredLogs.length === 0 ? (
                            <tr><td colSpan="6" style={{ textAlign: 'center', padding: '1.5rem', color: '#94a3b8' }}>Cargando registros...</td></tr>
                        ) : filteredLogs.length === 0 ? (
                            <tr><td colSpan="6" style={{ textAlign: 'center', padding: '1.5rem', color: '#64748b' }}>Sin eventos de auditoría en este rango.</td></tr>
                        ) : filteredLogs.map(log => {
                            const st = ACTION_COLORS[log.action] || {};
                            const isOpen = expandedId === log.id;
                            const hasDiff = log.old_values || log.new_values;
                            return (
                                <React.Fragment key={log.id}>
                                    <tr>
                                        <td style={{ fontFamily: 'monospace', whiteSpace: 'nowrap', color: '#94a3b8' }}>{formatDateTime(log.created_at)}</td>
                                        <td style={{ fontWeight: 700, color: '#f8fafc' }}>@{log.username}</td>
                                        <td><Badge $bg={st.bg} $color={st.color} $border={st.border}>{log.action}</Badge></td>
                                        <td style={{ fontFamily: 'monospace', fontSize: '0.78rem' }}>{log.entity_type}{log.entity_id ? ` #${log.entity_id}` : ''}</td>
                                        <td>{log.description || '—'}</td>
                                        <td>
                                            {hasDiff ? (
                                                <button
                                                    onClick={() => setExpandedId(isOpen ? null : log.id)}
                                                    style={{
                                                        background: 'rgba(59,130,246,0.12)', color: '#60a5fa',
                                                        border: '1px solid rgba(59,130,246,0.3)', borderRadius: '6px',
                                                        padding: '0.2rem 0.5rem', fontSize: '0.74rem', cursor: 'pointer'
                                                    }}
                                                >
                                                    {isOpen ? 'Ocultar' : 'Valores'}
                                                </button>
                                            ) : '—'}
                                        </td>
                                    </tr>
                                    {isOpen && hasDiff && (
                                        <tr>
                                            <td colSpan="6" style={{ background: 'rgba(15,23,42,0.85)', fontFamily: 'monospace', fontSize: '0.76rem' }}>
                                                {log.old_values && <div style={{ color: '#fca5a5', marginBottom: 4 }}>Anterior: {JSON.stringify(log.old_values)}</div>}
                                                {log.new_values && <div style={{ color: '#86efac' }}>Nuevo: {JSON.stringify(log.new_values)}</div>}
                                            </td>
                                        </tr>
                                    )}
                                </React.Fragment>
                            );
                        })}
                    </tbody>
                </Table>
            </TableWrap>
        </Box>
    );
};

export default React.memo(AuditLogSection);
