import React, { useState, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import styled, { keyframes, css } from 'styled-components';
import { FaPrint, FaTimes, FaCalendarAlt, FaSearch, FaCashRegister, FaMoneyBillWave } from 'react-icons/fa';

const slideUp = keyframes`
  from { opacity: 0; transform: translateY(50px) scale(0.95); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`;

const ModalOverlay = styled.div`
  position: fixed; top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(15, 23, 42, 0.85);
  backdrop-filter: blur(12px);
  z-index: 1000;
  display: flex; justify-content: center; align-items: center;
  padding: clamp(0rem, 2vw, 1rem); /* Full width on mobile, padded on larger screens */
`;

const ModalContent = styled.div`
  background: radial-gradient(circle at top right, #1e293b 0%, #0f172a 100%);
  width: 100%; max-width: 1000px;
  height: 100vh;
  border-radius: 0;
  border: 1px solid rgba(255,255,255,0.08);
  display: flex; flex-direction: column;
  overflow: hidden;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
  animation: ${slideUp} 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;

  @media (min-width: 768px) {
    height: 90vh;
    border-radius: 24px;
  }
`;

const Header = styled.div`
  padding: clamp(1rem, 3vw, 1.5rem);
  border-bottom: 1px solid rgba(255,255,255,0.08);
  display: flex; justify-content: space-between; align-items: flex-start;
  flex-direction: column;
  gap: 1rem;
  background: rgba(15, 23, 42, 0.6);
  backdrop-filter: blur(16px);
  
  @media (min-width: 768px) {
    flex-direction: row;
    align-items: center;
  }
`;

const Content = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: clamp(1rem, 3vw, 1.5rem);
  background: transparent;
  
  &::-webkit-scrollbar { width: 8px; }
  &::-webkit-scrollbar-track { background: rgba(255,255,255,0.02); }
  &::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 10px; }
  &::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.2); }
`;

const Footer = styled.div`
  padding: clamp(1rem, 3vw, 1.5rem);
  background: rgba(15, 23, 42, 0.8);
  backdrop-filter: blur(16px);
  border-top: 1px solid rgba(255,255,255,0.08);
  display: flex; justify-content: space-between; align-items: flex-start;
  flex-direction: column;
  gap: 1.5rem;
  
  @media (min-width: 768px) {
    flex-direction: row;
    align-items: center;
    gap: 0;
  }
`;

const FooterStats = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: clamp(1rem, 3vw, 2.5rem);
  align-items: center;
  flex: 1 1 auto;
  justify-content: flex-start;

  @media (min-width: 768px) {
    justify-content: flex-end;
  }
`;

const TableWrapper = styled.div`
  width: 100%;
  overflow-x: auto;
  border-radius: 12px;
  -webkit-overflow-scrolling: touch;
`;

const Table = styled.table`
  width: 100%; border-collapse: separate; border-spacing: 0; min-width: 600px;
  th, td { padding: 1.05rem 1rem; text-align: left; border-bottom: 1px solid rgba(255,255,255,0.06); color: #e2e8f0; font-size: 0.94rem; font-variant-numeric: tabular-nums; }
  th { position: sticky; top: 0; background: rgba(30, 41, 59, 0.98); backdrop-filter: blur(8px); font-weight: 700; color: #94a3b8; text-transform: uppercase; font-size: 0.8rem; letter-spacing: 0.05em; z-index: 10; }
  tr { transition: background-color 0.2s; }
  tr:hover td { background-color: rgba(255,255,255,0.03); }
  tr:last-child td { border-bottom: none; }
`;

const Badge = styled.span`
  padding: 0.35rem 0.65rem; border-radius: 8px; font-size: 0.75rem; font-weight: 700; letter-spacing: 0.05em;
  ${props => props.type === 'IN' && `background: rgba(16, 185, 129, 0.15); color: #34d399; border: 1px solid rgba(16, 185, 129, 0.3);`}
  ${props => props.type === 'OUT' && `background: rgba(239, 68, 68, 0.15); color: #f87171; border: 1px solid rgba(239, 68, 68, 0.3);`}
  ${props => props.type === 'SALE' && `background: rgba(59, 130, 246, 0.15); color: #60a5fa; border: 1px solid rgba(59, 130, 246, 0.3);`}
`;

const InputGroup = styled.div`
  display: flex; align-items: center; gap: 0.5rem;
  background: rgba(15, 23, 42, 0.6); padding: 0.6rem 1rem; border-radius: 12px; border: 1px solid rgba(255,255,255,0.1);
  box-shadow: inset 0 2px 4px 0 rgba(0, 0, 0, 0.06);
  transition: all 0.3s ease;
  &:focus-within {
    border-color: rgba(59, 130, 246, 0.5);
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
`;

const ActionButton = styled.button`
  display: flex; align-items: center; justify-content: center; gap: 0.5rem;
  padding: 0.6rem 1.2rem; border-radius: 12px; font-weight: 600; font-size: 0.9rem;
  cursor: pointer; transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  border: 1px solid transparent;
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  color: white;
  box-shadow: 0 4px 15px rgba(16, 185, 129, 0.3);
  width: 100%;
  
  @media (min-width: 768px) { width: auto; }

  &:hover { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(16, 185, 129, 0.4); }
  &:active { transform: translateY(0); }
`;

const DailyReportModal = ({ onClose }) => {
    // Default to today
    const [date, setDate] = useState(new Date().toLocaleDateString('sv-SE', { timeZone: 'America/Managua' }));
    // Initialize structure for new split
    const [data, setData] = useState({
        office: { data: [], sessions: [], summary: {} },
        collectors: { data: [], sessions: [], summary: {} },
        grandTotal: {}
    });
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [typeFilter, setTypeFilter] = useState('ALL');

    const fetchReport = async () => {
        setLoading(true);
        try {
            const token = localStorage.getItem('token');
            const res = await fetch(`/api/reports/daily-details?startDate=${date}&endDate=${date}`, {
                headers: token ? { 'Authorization': `Bearer ${token}` } : {}
            });
            const json = await res.json();
            if (json.globalBox || json.office) {
                setData(json);
            } else {
                setData({
                    globalBox: { data: json.details || [], sessions: [], summary: json.summary || {} },
                    office: { data: json.details || [], sessions: [], summary: json.summary || {} },
                    collectors: { data: [], sessions: [], summary: {} },
                    grandTotal: json.summary || {}
                });
            }
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchReport(); }, [date]);

    const formatMoney = (amount) => new Intl.NumberFormat('es-NI', { style: 'currency', currency: 'NIO' }).format(amount || 0);

    const handleExport = async () => {
        const btn = document.getElementById('btn-export-daily');
        if (btn) btn.innerText = '⌛ Generando...';

        try {
            const token = localStorage.getItem('token');
            const res = await fetch(`/api/reports/daily-details/export?startDate=${date}&endDate=${date}`, {
                headers: token ? { 'Authorization': `Bearer ${token}` } : {}
            });
            if (!res.ok) throw new Error('Error generando reporte');
            const blob = await res.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `Bitacora_Diaria_${date}.xlsx`;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
        } catch (error) {
            console.error('Export Failed:', error);
            alert('Error al exportar el archivo');
        } finally {
            if (btn) btn.innerText = '📊 Exportar Excel';
        }
    };

    // Helper: Render Section
    const renderSection = (title, icon, groupData, colorTheme) => {
        const { data: rows, sessions, summary } = groupData;
        const filteredRows = (rows || []).filter(row => {
            const isCancelled = row.status === 'CANCELLED';
            const isOut = row.type === 'OUT' || row.type === 'REFUND';
            if (typeFilter === 'IN' && (isCancelled || isOut)) return false;
            if (typeFilter === 'OUT' && (isCancelled || !isOut)) return false;
            if (typeFilter === 'CANCELLED' && !isCancelled) return false;
            if (!searchTerm.trim()) return true;
            const q = searchTerm.toLowerCase();
            return (
                String(row.client_name || '').toLowerCase().includes(q) ||
                String(row.description || '').toLowerCase().includes(q) ||
                String(row.collector || '').toLowerCase().includes(q) ||
                String(row.contract_number || '').toLowerCase().includes(q)
            );
        });
        const hasData = filteredRows.length > 0;

        // Find latest session for display
        const mainSession = sessions.length > 0 ? sessions[0] : null;

        return (
            <div style={{ marginBottom: '2.5rem', background: 'rgba(30, 41, 59, 0.4)', backdropFilter: 'blur(12px)', borderRadius: '20px', border: `1px solid ${colorTheme}30`, boxShadow: '0 10px 25px -5px rgba(0,0,0,0.2)' }}>
                {/* Section Header */}
                <div style={{ padding: '1.2rem', borderBottom: `1px solid ${colorTheme}20`, background: `linear-gradient(90deg, ${colorTheme}15 0%, transparent 100%)`, borderTopLeftRadius: '20px', borderTopRightRadius: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                    <h3 style={{ margin: 0, color: colorTheme, display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.2rem' }}>
                        {icon} {title}
                    </h3>
                    {/* Session Info Badge */}
                    {mainSession ? (
                        <div style={{ fontSize: '0.85rem', color: '#cbd5e1', textAlign: 'right' }}>
                            <div>
                                <span style={{ opacity: 0.7 }}>Iniciada por:</span> <strong style={{ color: 'white' }}>{mainSession.username}</strong>
                                <span style={{ marginLeft: '10px', fontSize: '0.8rem', opacity: 0.5, backgroundColor: 'rgba(0,0,0,0.3)', padding: '2px 6px', borderRadius: '4px' }}>{new Date(mainSession.start_time).toLocaleTimeString('es-NI', { timeZone: 'America/Managua', hour12: true, hour: '2-digit', minute: '2-digit'  })}</span>
                            </div>
                            {mainSession.status === 'closed' && (
                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', marginTop: '0.5rem' }}>
                                    <div style={{ color: '#f87171' }}>
                                        <span style={{ opacity: 0.6 }}>Cerrada físico:</span> <strong>{formatMoney(mainSession.end_amount_physical)}</strong>
                                    </div>
                                    <div style={{ fontSize: '0.75rem', marginTop: '4px' }}>
                                        <span style={{ opacity: 0.6 }}>Esperado sistema:</span> <strong style={{ color: 'white' }}>{formatMoney(mainSession.end_amount_system)}</strong>
                                    </div>
                                    <div style={{ fontSize: '0.8rem', marginTop: '4px' }}>
                                        <span style={{ opacity: 0.8 }}>Diferencia:</span> <strong style={{ color: mainSession.difference > 0 ? '#34d399' : (mainSession.difference < 0 ? '#f87171' : 'white') }}>
                                            {mainSession.difference > 0 ? '+' : ''}{formatMoney(mainSession.difference)}
                                        </strong>
                                    </div>
                                    {mainSession.closing_note && (
                                        <div style={{ marginTop: '0.5rem', background: 'rgba(234, 179, 8, 0.15)', borderLeft: '3px solid #eab308', padding: '6px 10px', color: '#fde047', fontSize: '0.75rem', maxWidth: '350px', textAlign: 'left', wordBreak: 'break-word', borderRadius: '0 4px 4px 0' }}>
                                            <span style={{ fontWeight: 'bold', display: 'block', marginBottom: '2px' }}>⚠️ Justificación de descuadre: </span>
                                            {mainSession.closing_note}
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    ) : (
                        <div style={{ fontSize: '0.8rem', color: '#64748b', fontStyle: 'italic' }}>Sin sesión formal iniciada</div>
                    )}
                </div>

                {/* Data Content */}
                <div style={{ padding: '1rem' }}>
                    {!hasData ? (
                        <div style={{ textAlign: 'center', padding: '2rem', color: '#64748b', fontStyle: 'italic' }}>
                            No hay movimientos registrados en {title}
                        </div>
                    ) : (
                        <>
                            <TableWrapper style={{ maxHeight: '400px', marginBottom: '1.5rem' }}>
                                <Table>
                                    <thead>
                                        <tr>
                                            <th>Hora</th>
                                            <th>Tipo</th>
                                            <th>Cliente / Razón</th>
                                            <th>Responsable</th>
                                            <th>Método</th>
                                            <th style={{ textAlign: 'right' }}>Monto</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredRows.map((row, i) => {
                                            const isCancelled = row.status === 'CANCELLED';
                                            const isOut = row.type === 'OUT' || row.type === 'REFUND';
                                            const isIncome = !isOut && (row.type === 'SALE' || row.type === 'IN' || row.category === 'TRANSACTION');
                                            return (
                                                <tr key={i} style={{ opacity: isCancelled ? 0.55 : 1 }}>
                                                    <td style={{ fontFamily: 'monospace', color: '#94a3b8' }}>
                                                        {new Date(row.created_at).toLocaleTimeString('es-NI', { timeZone: 'America/Managua', hour12: true, hour: '2-digit', minute: '2-digit'  })}
                                                    </td>
                                                    <td>
                                                        {isCancelled ? (
                                                            <span style={{ padding: '0.35rem 0.65rem', borderRadius: '8px', fontSize: '0.75rem', fontWeight: '700', letterSpacing: '0.05em', background: 'rgba(239, 68, 68, 0.15)', color: '#f87171', border: '1px solid rgba(239, 68, 68, 0.3)' }}>ANULADO</span>
                                                        ) : (
                                                            <Badge type={isOut ? 'OUT' : (row.category === 'TRANSACTION' ? 'SALE' : row.type)}>
                                                                {isOut ? 'SALIDA' : (row.category === 'TRANSACTION' ? 'COBRO' : 'INGRESO')}
                                                            </Badge>
                                                        )}
                                                    </td>
                                                    <td>
                                                        <div style={{ fontWeight: '500', color: 'white', textDecoration: isCancelled ? 'line-through' : 'none' }}>{row.client_name || row.description}</div>
                                                        {row.client_name && row.description && row.client_name !== row.description && (
                                                            <div style={{ fontSize: '0.8rem', color: '#64748b' }}>{row.description}</div>
                                                        )}
                                                        {row.contract_number && <div style={{ fontSize: '0.75rem', color: '#3b82f6' }}>#{row.contract_number}</div>}
                                                        {isCancelled && row.cancellation_reason && (
                                                            <div style={{ fontSize: '0.8rem', color: '#f87171', marginTop: '4px' }}>Motivo: {row.cancellation_reason}</div>
                                                        )}
                                                    </td>
                                                    <td>{row.collector}</td>
                                                    <td style={{ textTransform: 'capitalize' }}>{row.payment_method}</td>
                                                    <td style={{ textAlign: 'right', fontWeight: 'bold', color: isCancelled ? '#94a3b8' : (isIncome ? '#34d399' : '#f87171'), textDecoration: isCancelled ? 'line-through' : 'none' }}>
                                                        {isCancelled ? '' : (isIncome ? '+' : '-')} {Number(row.amount).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </Table>
                            </TableWrapper>

                            {/* Section Summary */}
                            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1.5rem', padding: '1.5rem', background: 'rgba(0,0,0,0.25)', borderRadius: '14px', flexWrap: 'wrap' }}>
                                <div style={{ textAlign: 'right', flex: '1 1 auto' }}>
                                    <div style={{ fontSize: '0.75rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Ingresos</div>
                                    <div style={{ color: '#34d399', fontWeight: 'bold', fontSize: '1.1rem' }}>{formatMoney((summary.totalSales || 0) + (summary.totalManualIn || 0))}</div>
                                </div>
                                <div style={{ textAlign: 'right', flex: '1 1 auto' }}>
                                    <div style={{ fontSize: '0.75rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Salidas</div>
                                    <div style={{ color: '#f87171', fontWeight: 'bold', fontSize: '1.1rem' }}>{formatMoney((summary.totalManualOut || 0) + (summary.totalRefunds || 0))}</div>
                                </div>
                                <div style={{ textAlign: 'right', borderLeft: '1px solid rgba(255,255,255,0.1)', paddingLeft: '1.5rem', flex: '1 1 auto' }}>
                                    <div style={{ fontSize: '0.75rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Total {title}</div>
                                    <div style={{ color: 'white', fontWeight: '900', fontSize: '1.4rem', textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>{formatMoney(summary.net)}</div>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>
        );
    };

    return createPortal(
        <ModalOverlay onClick={e => e.target === e.currentTarget && onClose()}>
            <ModalContent className="animate-slide-up">
                <Header>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap', width: '100%' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', gap: '1rem' }}>
                            <h2 style={{ margin: 0, color: 'white', display: 'flex', alignItems: 'center', gap: '12px', fontSize: 'clamp(1.25rem, 3vw, 1.55rem)' }}>
                                <img src="/logo.png" alt="Americable" style={{ height: 34, width: 'auto', objectFit: 'contain' }} onError={e => { e.currentTarget.style.display = 'none'; }} />
                                <span>Bitácora Diaria (Caja Global)</span>
                            </h2>
                            <button onClick={onClose} className="btn-icon" style={{ fontSize: '1.25rem', color: '#94a3b8', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', cursor: 'pointer', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <FaTimes />
                            </button>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', flexWrap: 'wrap', width: '100%' }}>
                            <InputGroup>
                                <FaCalendarAlt color="#94a3b8" />
                                <input
                                    type="date"
                                    value={date}
                                    onChange={e => setDate(e.target.value)}
                                    style={{ background: 'transparent', border: 'none', color: 'white', fontFamily: 'inherit', outline: 'none', fontWeight: '500' }}
                                />
                            </InputGroup>
                            <InputGroup style={{ flex: '1 1 200px' }}>
                                <FaSearch color="#94a3b8" />
                                <input
                                    type="text"
                                    placeholder="Buscar cliente, concepto o cajero..."
                                    value={searchTerm}
                                    onChange={e => setSearchTerm(e.target.value)}
                                    style={{ background: 'transparent', border: 'none', color: 'white', fontFamily: 'inherit', outline: 'none', width: '100%' }}
                                />
                            </InputGroup>
                            <select
                                value={typeFilter}
                                onChange={e => setTypeFilter(e.target.value)}
                                style={{ background: 'rgba(15, 23, 42, 0.6)', color: 'white', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', padding: '0.6rem 0.9rem', outline: 'none' }}
                            >
                                <option value="ALL" style={{ background: '#1e293b' }}>Todos</option>
                                <option value="IN" style={{ background: '#1e293b' }}>Ingresos</option>
                                <option value="OUT" style={{ background: '#1e293b' }}>Salidas</option>
                                <option value="CANCELLED" style={{ background: '#1e293b' }}>Anulados</option>
                            </select>
                            <ActionButton id="btn-export-daily" onClick={handleExport}>
                                <FaPrint /> Exportar Excel
                            </ActionButton>
                        </div>
                    </div>
                </Header>

                <Content>
                    {loading ? (
                        <div style={{ textAlign: 'center', padding: '4rem', color: '#94a3b8', fontSize: '1rem' }}>Cargando cajas...</div>
                    ) : (
                        <>
                            {/* CAJA GLOBAL */}
                            {renderSection('Caja Global', <FaCashRegister />, data.globalBox || data.office, '#3b82f6')}
                        </>
                    )}
                </Content>

                <Footer>
                    <div style={{ display: 'flex', gap: '1.25rem', flex: '1 1 auto', alignItems: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'rgba(255,255,255,0.05)', padding: '0.85rem 1.1rem', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.08)' }}>
                            <FaMoneyBillWave size={28} color="#fbbf24" />
                            <div style={{ lineHeight: '1.25' }}>
                                <div style={{ fontWeight: '800', color: 'white', fontSize: '1.05rem' }}>Resumen de Caja</div>
                                <div style={{ fontSize: '0.82rem', color: '#94a3b8' }}>Total consolidado del día</div>
                            </div>
                        </div>
                    </div>

                    <FooterStats>
                        <div>
                            <div style={{ fontSize: '0.75rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Total Global Ingresos</div>
                            <div style={{ fontSize: '1.2rem', color: '#34d399', fontWeight: 'bold' }}>{formatMoney((data.grandTotal?.totalSales || data.grandTotal?.sales || 0) + (data.grandTotal?.totalManualIn || data.grandTotal?.entries || 0))}</div>
                        </div>
                        <div>
                            <div style={{ fontSize: '0.75rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Total Global Salidas</div>
                            <div style={{ fontSize: '1.2rem', color: '#f87171', fontWeight: 'bold' }}>{formatMoney((data.grandTotal?.totalManualOut || data.grandTotal?.exits || 0) + (data.grandTotal?.totalRefunds || data.grandTotal?.refunds || 0))}</div>
                        </div>
                        <div style={{ borderLeft: '2px solid rgba(255,255,255,0.1)', paddingLeft: 'clamp(1rem, 3vw, 2rem)' }}>
                            <div style={{ fontSize: '0.85rem', color: '#cbd5e1', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Gran Total Efectivo</div>
                            <div style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', color: '#fbbf24', fontWeight: '900', textShadow: '0 4px 10px rgba(251, 191, 36, 0.3)', lineHeight: '1' }}>{formatMoney(data.grandTotal?.net)}</div>
                        </div>
                    </FooterStats>
                </Footer>
            </ModalContent>
        </ModalOverlay>,
        document.body
    );
};

export default DailyReportModal;
