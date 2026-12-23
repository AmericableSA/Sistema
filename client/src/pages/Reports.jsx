import React, { useState, useEffect, useCallback, useMemo } from 'react';
import styled, { keyframes, css } from 'styled-components';
import {
    FaCalendarAlt, FaChartBar, FaUserTimes, FaUserCheck, FaMoneyBillWave,
    FaArrowLeft, FaSync, FaCashRegister, FaBan, FaFileExcel, FaDownload,
    FaTools, FaShieldAlt, FaUsers, FaFileInvoiceDollar, FaSearch, FaTimes,
    FaBell, FaPhoneAlt, FaCheckCircle, FaExclamationTriangle, FaRoute,
    FaEdit, FaMapMarkerAlt, FaCut, FaBalanceScale, FaClipboardList, FaSpinner
} from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import DailyReportModal from '../components/DailyReportModal';
import CashClosingSection from '../components/CashClosingSection';
import AuditLogSection from '../components/AuditLogSection';
import * as XLSX from 'xlsx';

const getTodayISO = () => new Date().toLocaleDateString('sv-SE', { timeZone: 'America/Managua' });

const fadeIn = keyframes`from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); }`;
const spin = keyframes`from { transform: rotate(0deg); } to { transform: rotate(360deg); }`;

const PageWrapper = styled.div`
  padding: clamp(0.75rem, 2.2vw, 2rem);
  padding-bottom: 6rem;
  background: radial-gradient(circle at top right, #1e293b 0%, #0f172a 100%);
  min-height: 100vh;
  font-family: 'Inter', system-ui, sans-serif;
  color: #f8fafc;
  animation: ${fadeIn} 0.35s ease-out;
  overflow-x: hidden;

  @media (min-width: 768px) {
    padding-bottom: 2.5rem;
  }
`;

const TopHeader = styled.header`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 1.25rem;
  background: rgba(30, 41, 59, 0.7);
  backdrop-filter: blur(16px);
  padding: clamp(0.9rem, 2vw, 1.35rem);
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.45);

  @media (min-width: 1100px) {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
`;

const TitleBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
`;

const BackBtn = styled.button`
  background: none;
  border: none;
  color: #94a3b8;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.85rem;
  font-weight: 600;
  padding: 0;
  margin-bottom: 0.25rem;
  &:hover { color: #f8fafc; }
`;

const TitleHeader = styled.h1`
  font-size: clamp(1.3rem, 3vw, 1.9rem);
  margin: 0;
  font-weight: 800;
  color: #f8fafc;
  letter-spacing: -0.02em;
`;

const ControlsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  align-items: center;
`;

const DateBox = styled.div`
  display: flex;
  align-items: center;
  gap: 0.45rem;
  background: rgba(15, 23, 42, 0.7);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 0.45rem 0.8rem;
  flex: 1 1 140px;
  @media (min-width: 768px) { flex: 0 1 auto; }
  &:focus-within { border-color: #3b82f6; }
  span { font-size: 0.75rem; color: #94a3b8; font-weight: 600; }
  input {
    background: transparent;
    border: none;
    color: #f8fafc;
    font-family: inherit;
    font-size: 0.84rem;
    font-weight: 600;
    outline: none;
    width: 118px;
    &::-webkit-calendar-picker-indicator { filter: invert(0.85); cursor: pointer; }
  }
`;

const ActionBtn = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  padding: 0.55rem 0.95rem;
  border-radius: 12px;
  font-weight: 600;
  font-size: 0.84rem;
  cursor: pointer;
  min-height: 40px;
  transition: all 0.2s ease;
  border: 1px solid transparent;

  ${p => p.$variant === 'primary' && css`
    background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
    color: white;
    box-shadow: 0 4px 12px rgba(59, 130, 246, 0.28);
  `}
  ${p => p.$variant === 'success' && css`
    background: linear-gradient(135deg, #10b981 0%, #059669 100%);
    color: white;
    box-shadow: 0 4px 12px rgba(16, 185, 129, 0.28);
  `}
  ${p => p.$variant === 'outline' && css`
    background: rgba(59, 130, 246, 0.12);
    color: #60a5fa;
    border-color: rgba(59, 130, 246, 0.3);
  `}
  ${p => p.$variant === 'outline-success' && css`
    background: rgba(16, 185, 129, 0.12);
    color: #34d399;
    border-color: rgba(16, 185, 129, 0.3);
  `}
  ${p => p.$variant === 'outline-warning' && css`
    background: rgba(245, 158, 11, 0.12);
    color: #fbbf24;
    border-color: rgba(245, 158, 11, 0.3);
  `}
  ${p => p.$variant === 'outline-danger' && css`
    background: rgba(239, 68, 68, 0.12);
    color: #f87171;
    border-color: rgba(239, 68, 68, 0.3);
  `}
  ${p => p.$variant === 'outline-purple' && css`
    background: rgba(139, 92, 246, 0.12);
    color: #c4b5fd;
    border-color: rgba(139, 92, 246, 0.3);
  `}
  ${p => p.$variant === 'outline-muted' && css`
    background: rgba(148, 163, 184, 0.1);
    color: #cbd5e1;
    border-color: rgba(148, 163, 184, 0.25);
  `}

  &:hover:not(:disabled) { transform: translateY(-1px); filter: brightness(1.1); }
  &:disabled { opacity: 0.5; cursor: not-allowed; }
`;

/* ── Desktop Top Navigation Tabs ── */
const DesktopNav = styled.nav`
  display: none;
  @media (min-width: 768px) {
    display: flex;
    gap: 0.5rem;
    flex-wrap: wrap;
    margin-bottom: 1.5rem;
    padding: 0.45rem;
    background: rgba(15, 23, 42, 0.65);
    border: 1px solid rgba(255, 255, 255, 0.07);
    border-radius: 16px;
    position: sticky;
    top: 0.75rem;
    z-index: 40;
    backdrop-filter: blur(14px);
  }
`;

const NavTabBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.65rem 1.1rem;
  border-radius: 12px;
  font-weight: 700;
  font-size: 0.86rem;
  cursor: pointer;
  border: 1px solid ${p => p.$active ? 'rgba(59, 130, 246, 0.45)' : 'transparent'};
  background: ${p => p.$active ? 'linear-gradient(135deg, rgba(59,130,246,0.28), rgba(37,99,235,0.18))' : 'transparent'};
  color: ${p => p.$active ? '#f8fafc' : '#94a3b8'};
  transition: all 0.2s ease;
  &:hover { color: #f8fafc; background: rgba(255, 255, 255, 0.05); }
`;

/* ── Mobile Bottom App Navigation Bar ── */
const MobileBottomNav = styled.nav`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 90;
  background: rgba(15, 23, 42, 0.96);
  backdrop-filter: blur(18px);
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding: 0.4rem 0.25rem calc(0.4rem + env(safe-area-inset-bottom, 0px));
  box-shadow: 0 -8px 25px rgba(0, 0, 0, 0.45);

  @media (min-width: 768px) {
    display: none;
  }
`;

const MobileNavItem = styled.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.22rem;
  background: none;
  border: none;
  padding: 0.35rem 0.2rem;
  border-radius: 10px;
  cursor: pointer;
  color: ${p => p.$active ? '#60a5fa' : '#64748b'};
  font-size: 0.67rem;
  font-weight: ${p => p.$active ? 700 : 600};
  svg { font-size: 1.1rem; }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: clamp(0.75rem, 1.8vw, 1.25rem);
  margin-bottom: 1.75rem;
`;

const Card = styled.div`
  background: rgba(30, 41, 59, 0.55);
  backdrop-filter: blur(12px);
  padding: clamp(1rem, 2vw, 1.35rem);
  border-radius: 18px;
  border: 1px solid rgba(255, 255, 255, 0.07);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 0.5rem;
  transition: border-color 0.2s, transform 0.2s;
  &:hover { border-color: rgba(255, 255, 255, 0.16); }
`;

const Label = styled.div`
  font-size: 0.84rem;
  font-weight: 700;
  color: ${p => p.$color || '#94a3b8'};
  text-transform: uppercase;
  letter-spacing: 0.04em;
  display: flex;
  align-items: center;
  gap: 0.45rem;
`;

const Value = styled.div`
  font-size: clamp(1.65rem, 3.2vw, 2.2rem);
  font-weight: 800;
  color: ${p => p.$color || '#f8fafc'};
  font-variant-numeric: tabular-nums;
`;

const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 1rem;
`;

const SectionTitle = styled.h2`
  font-size: clamp(1.05rem, 2vw, 1.3rem);
  color: #f8fafc;
  margin: 0;
  font-weight: 700;
  border-left: 4px solid ${p => p.$accent || '#3b82f6'};
  padding-left: 0.75rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const TableWrap = styled.div`
  width: 100%;
  overflow-x: auto;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.06);
`;

const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  min-width: 680px;
  th, td {
    padding: 0.85rem 1rem;
    text-align: left;
    color: #e2e8f0;
    font-size: 0.93rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.06);
    font-variant-numeric: tabular-nums;
  }
  th {
    background: rgba(15, 23, 42, 0.85);
    color: #94a3b8;
    font-size: 0.8rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    font-weight: 700;
  }
  tbody tr:hover td { background: rgba(255, 255, 255, 0.03); }
`;

const FilterPanel = styled.div`
  background: rgba(15, 23, 42, 0.55);
  border: 1px solid rgba(255, 255, 255, 0.07);
  border-radius: 16px;
  padding: 1.15rem;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 0.85rem;
  margin-bottom: 1.25rem;
`;

const FilterField = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  label { font-size: 0.73rem; color: #94a3b8; font-weight: 700; text-transform: uppercase; }
  input, select {
    background: rgba(30, 41, 59, 0.85);
    border: 1px solid rgba(255, 255, 255, 0.12);
    color: #f8fafc;
    padding: 0.55rem 0.8rem;
    border-radius: 10px;
    font-size: 0.86rem;
    outline: none;
    &:focus { border-color: #3b82f6; }
    option { background: #1e293b; }
  }
`;

const SpinIcon = styled(FaSpinner)`
  animation: ${spin} 0.9s linear infinite;
`;

const PageBtn = styled.button`
  min-width: 34px;
  height: 34px;
  border-radius: 8px;
  border: 1px solid ${p => p.$active ? 'rgba(59,130,246,0.5)' : 'rgba(255,255,255,0.08)'};
  background: ${p => p.$active ? 'rgba(59,130,246,0.25)' : 'rgba(255,255,255,0.04)'};
  color: ${p => p.$active ? '#60a5fa' : '#94a3b8'};
  font-weight: 700;
  font-size: 0.82rem;
  cursor: pointer;
  &:disabled { opacity: 0.35; cursor: not-allowed; }
`;

const Reports = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('caja'); // 'caja' | 'cobradores' | 'operaciones' | 'cartera' | 'auditoria'
    const [loading, setLoading] = useState(true);
    const [errorBanner, setErrorBanner] = useState(null);
    const [showDailyReport, setShowDailyReport] = useState(false);
    const [refresh, setRefresh] = useState(0);

    const [startDate, setStartDate] = useState(getTodayISO());
    const [endDate, setEndDate] = useState(getTodayISO());

    const [cableStats, setCableStats] = useState({ morosos: { count: 0, deuda: 0 }, retirados: 0, instalaciones_mes: 0, clientes_activos: 0, suspendidos: 0, desconectados_solicitud: 0, al_dia: 0, total_clientes: 0 });
    const [dailyClosing, setDailyClosing] = useState({ ingresos: 0, egresos: 0, devoluciones: 0, balance_dia: 0, por_usuario: [], sesiones: [], movimientos: [] });
    const [collectorPerformance, setCollectorPerformance] = useState([]);
    const [movements, setMovements] = useState({});
    const [orders, setOrders] = useState({ byType: [], byStatus: [] });
    const [usersList, setUsersList] = useState([]);

    // Facturas por Cobrador
    const [invData, setInvData] = useState([]);
    const [invPagination, setInvPagination] = useState({ total: 0, page: 1, limit: 25, totalPages: 1 });
    const [invSummary, setInvSummary] = useState({ totalMonto: 0, totalCanceladas: 0, montoCancelado: 0, totalFacturas: 0 });
    const [invLoading, setInvLoading] = useState(false);
    const [invSearched, setInvSearched] = useState(false);
    const [invFilters, setInvFilters] = useState({
        collectorId: '',
        startDate: getTodayISO(),
        endDate: getTodayISO(),
        invoiceNumber: '',
        clientSearch: '',
        limit: '25'
    });

    const formatCurrency = useCallback(
        (val) => new Intl.NumberFormat('es-NI', { style: 'currency', currency: 'NIO' }).format(Number(val) || 0),
        []
    );

    const authHeaders = useCallback(() => {
        const token = localStorage.getItem('token');
        return token ? { Authorization: `Bearer ${token}` } : {};
    }, []);

    const downloadAuthFile = useCallback(async (url, filename) => {
        try {
            const res = await fetch(url, { headers: authHeaders() });
            if (!res.ok) throw new Error(`Error ${res.status} al descargar reporte`);
            const blob = await res.blob();
            const objUrl = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = objUrl;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            a.remove();
            window.URL.revokeObjectURL(objUrl);
        } catch (err) {
            setErrorBanner(err.message || 'No se pudo descargar el archivo.');
        }
    }, [authHeaders]);

    const fetchData = useCallback(async () => {
        setLoading(true);
        setErrorBanner(null);
        const apiBaseUrl = (import.meta.env.VITE_API_URL || '/api') + '/reports';
        const headers = authHeaders();

        const safeJson = async (promise, fallback) => {
            try {
                const res = await promise;
                if (!res.ok) return fallback;
                return await res.json();
            } catch {
                return fallback;
            }
        };

        try {
            const [stats, closing, perf, move, ord] = await Promise.all([
                safeJson(fetch(`${apiBaseUrl}/cable-stats?startDate=${startDate}&endDate=${endDate}`, { headers }), {}),
                safeJson(fetch(`${apiBaseUrl}/daily-closing?startDate=${startDate}&endDate=${endDate}`, { headers }), { ingresos: 0, egresos: 0, devoluciones: 0, balance_dia: 0, por_usuario: [], sesiones: [], movimientos: [] }),
                safeJson(fetch(`${apiBaseUrl}/collector-performance?startDate=${startDate}&endDate=${endDate}`, { headers }), []),
                safeJson(fetch(`${apiBaseUrl}/movements?startDate=${startDate}&endDate=${endDate}`, { headers }), {}),
                safeJson(fetch(`${apiBaseUrl}/orders?startDate=${startDate}&endDate=${endDate}`, { headers }), { byType: [], byStatus: [] })
            ]);

            setCableStats(prev => ({ ...prev, ...stats }));
            setDailyClosing(closing);
            setCollectorPerformance(Array.isArray(perf) ? perf : []);
            setMovements(move || {});
            setOrders({
                byType: Array.isArray(ord?.byType) ? ord.byType : [],
                byStatus: Array.isArray(ord?.byStatus) ? ord.byStatus : []
            });
        } catch (e) {
            setErrorBanner('Error cargando datos de reportes.');
        } finally {
            setLoading(false);
        }
    }, [refresh, startDate, endDate, authHeaders]);

    useEffect(() => { fetchData(); }, [fetchData]);

    useEffect(() => {
        fetch('/api/users', { headers: authHeaders() })
            .then(r => (r.ok ? r.json() : []))
            .then(data => setUsersList(Array.isArray(data) ? data : []))
            .catch(() => {});
    }, [authHeaders]);

    const totalOrdersCount = useMemo(
        () => (orders.byStatus || []).reduce((acc, curr) => acc + (Number(curr.total) || 0), 0),
        [orders.byStatus]
    );

    const fetchInvoices = useCallback(async (pageOverride = null) => {
        setInvLoading(true);
        setInvSearched(true);
        const apiBase = (import.meta.env.VITE_API_URL || '/api') + '/reports';
        const page = pageOverride !== null ? pageOverride : invPagination.page;
        const params = new URLSearchParams({
            ...(invFilters.collectorId ? { collectorId: invFilters.collectorId } : {}),
            ...(invFilters.startDate ? { startDate: invFilters.startDate } : {}),
            ...(invFilters.endDate ? { endDate: invFilters.endDate } : {}),
            ...(invFilters.invoiceNumber ? { invoiceNumber: invFilters.invoiceNumber } : {}),
            ...(invFilters.clientSearch ? { clientSearch: invFilters.clientSearch } : {}),
            page: String(page),
            limit: invFilters.limit || '25'
        });
        try {
            const res = await fetch(`${apiBase}/invoices-by-collector?${params.toString()}`, { headers: authHeaders() });
            const json = await res.json();
            setInvData(Array.isArray(json.data) ? json.data : []);
            setInvPagination(json.pagination || { total: 0, page: 1, limit: 25, totalPages: 1 });
            setInvSummary(json.summary || { totalMonto: 0, totalCanceladas: 0, montoCancelado: 0, totalFacturas: 0 });
        } catch (e) {
            setErrorBanner('Error consultando facturas por cobrador.');
        } finally {
            setInvLoading(false);
        }
    }, [invFilters, invPagination.page, authHeaders]);

    const handleInvExportXLS = () => {
        const rows = invData.map(r => ({
            'N° Factura': r.numero_factura,
            Fecha: new Date(r.fecha).toLocaleString('es-NI', { timeZone: 'America/Managua', hour12: true }),
            Cliente: r.cliente,
            Contrato: r.contrato,
            Cobrador: r.cobrador,
            Usuario: `@${r.usuario_cobrador}`,
            'Método Pago': r.metodo_pago,
            'Monto (NIO)': parseFloat(r.monto || 0),
            Estado: r.estado === 'CANCELLED' ? 'CANCELADO' : 'EXITOSO',
            'Motivo Cancelación': r.cancellation_reason || ''
        }));
        const ws = XLSX.utils.json_to_sheet(rows);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Facturas');
        XLSX.writeFile(wb, `Facturas_${invFilters.startDate || 'todo'}_${invFilters.endDate || ''}.xlsx`);
    };

    const exportToExcelBI = () => {
        const wb = XLSX.utils.book_new();
        const wsResumen = XLSX.utils.json_to_sheet([{
            'Fecha Inicio': startDate,
            'Fecha Fin': endDate,
            'Total Clientes': cableStats.total_clientes || 0,
            'Activos Al Día': cableStats.al_dia || 0,
            'Activos En Mora': cableStats.morosos?.count || 0,
            'Deuda Morosos (NIO)': cableStats.morosos?.deuda || 0,
            'Ingresos Caja (NIO)': dailyClosing.ingresos || 0,
            'Gastos Caja (NIO)': dailyClosing.egresos || 0,
            'Balance Neto (NIO)': dailyClosing.balance_dia || 0
        }]);
        XLSX.utils.book_append_sheet(wb, wsResumen, 'Resumen BI');
        XLSX.writeFile(wb, `Inteligencia_Negocios_Americable_${startDate}_al_${endDate}.xlsx`);
    };

    const navItems = [
        { id: 'caja', label: 'Caja y Cuadre', short: 'Caja', icon: <FaCashRegister /> },
        { id: 'cobradores', label: 'Cobradores y Facturas', short: 'Cobros', icon: <FaFileInvoiceDollar /> },
        { id: 'operaciones', label: 'Operaciones y Red', short: 'Red', icon: <FaTools /> },
        { id: 'cartera', label: 'Cartera Clientes', short: 'Clientes', icon: <FaUsers /> },
        { id: 'auditoria', label: 'Bitácora Auditoría', short: 'Auditoría', icon: <FaShieldAlt /> }
    ];

    return (
        <PageWrapper>
            <TopHeader>
                <TitleBlock>
                    <BackBtn onClick={() => navigate('/dashboard')}>
                        <FaArrowLeft /> Volver al Panel
                    </BackBtn>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <img
                            src="/logo.png"
                            alt="Americable"
                            style={{ height: 38, width: 'auto', objectFit: 'contain' }}
                            onError={e => { e.currentTarget.style.display = 'none'; }}
                        />
                        <TitleHeader>Centro de Reportes</TitleHeader>
                    </div>
                </TitleBlock>

                <ControlsRow>
                    <DateBox>
                        <FaCalendarAlt color="#60a5fa" />
                        <span>Desde</span>
                        <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} />
                    </DateBox>
                    <DateBox>
                        <FaCalendarAlt color="#60a5fa" />
                        <span>Hasta</span>
                        <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} />
                    </DateBox>
                    <ActionBtn $variant="outline" onClick={() => setShowDailyReport(true)}>
                        <FaClipboardList /> Detalle Diario
                    </ActionBtn>
                    <ActionBtn $variant="outline-success" onClick={() => downloadAuthFile('/api/clients/export-routes-xls', 'Reporte_Rutas_Cobradores.xlsx')}>
                        <FaRoute /> Rutas
                    </ActionBtn>
                    <ActionBtn $variant="success" onClick={exportToExcelBI}>
                        <FaFileExcel /> BI Excel
                    </ActionBtn>
                    <ActionBtn $variant="primary" onClick={() => setRefresh(r => r + 1)} disabled={loading}>
                        {loading ? <SpinIcon /> : <FaSync />} Actualizar
                    </ActionBtn>
                </ControlsRow>
            </TopHeader>

            {errorBanner && (
                <div style={{
                    marginBottom: '1rem', padding: '0.75rem 1rem', borderRadius: '12px',
                    background: 'rgba(239, 68, 68, 0.15)', border: '1px solid rgba(239, 68, 68, 0.35)',
                    color: '#fca5a5', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.88rem'
                }}>
                    <span><FaExclamationTriangle style={{ marginRight: 6 }} />{errorBanner}</span>
                    <button onClick={() => setErrorBanner(null)} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer' }}><FaTimes /></button>
                </div>
            )}

            {/* Desktop Tabs */}
            <DesktopNav>
                {navItems.map(item => (
                    <NavTabBtn key={item.id} $active={activeTab === item.id} onClick={() => setActiveTab(item.id)}>
                        {item.icon} {item.label}
                    </NavTabBtn>
                ))}
            </DesktopNav>

            {/* ═══ TAB 1: CAJA Y CUADRE ═══ */}
            {activeTab === 'caja' && (
                <>
                    <CashClosingSection
                        dailyClosing={dailyClosing}
                        startDate={startDate}
                        endDate={endDate}
                        loading={loading}
                        onClosingSaved={(saved) => setDailyClosing(prev => ({ ...prev, cierre_guardado: saved }))}
                    />

                    {dailyClosing.sesiones && dailyClosing.sesiones.length > 0 && (
                        <Card>
                            <SectionHeader>
                                <SectionTitle $accent="#f59e0b"><FaShieldAlt color="#fbbf24" /> Arqueo y Sesiones de Caja ({dailyClosing.sesiones.length})</SectionTitle>
                            </SectionHeader>
                            <TableWrap>
                                <StyledTable>
                                    <thead>
                                        <tr>
                                            <th>Turno / Cajero</th>
                                            <th>Apertura / Cierre</th>
                                            <th style={{ textAlign: 'right' }}>Fondo Inicial</th>
                                            <th style={{ textAlign: 'right' }}>Esperado</th>
                                            <th style={{ textAlign: 'right' }}>Físico</th>
                                            <th style={{ textAlign: 'right' }}>Diferencia</th>
                                            <th>Observaciones</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {dailyClosing.sesiones.map((s, i) => {
                                            const diff = Number(s.difference) || 0;
                                            return (
                                                <tr key={s.id || i}>
                                                    <td>
                                                        <strong style={{ color: '#f8fafc' }}>#{s.id} {s.session_type || 'GLOBAL'}</strong>
                                                        <div style={{ fontSize: '0.78rem', color: '#94a3b8' }}>@{s.username || 'Sistema'}</div>
                                                    </td>
                                                    <td style={{ fontSize: '0.8rem' }}>
                                                        <div><span style={{ color: '#34d399' }}>A:</span> {new Date(s.start_time).toLocaleString('es-NI', { timeZone: 'America/Managua', hour12: true })}</div>
                                                        <div><span style={{ color: '#f87171' }}>C:</span> {s.status === 'closed' && s.end_time ? new Date(s.end_time).toLocaleString('es-NI', { timeZone: 'America/Managua', hour12: true }) : 'EN CURSO'}</div>
                                                    </td>
                                                    <td style={{ textAlign: 'right' }}>{formatCurrency(s.start_amount)}</td>
                                                    <td style={{ textAlign: 'right' }}>{s.status === 'closed' ? formatCurrency(s.end_amount_system) : '—'}</td>
                                                    <td style={{ textAlign: 'right', fontWeight: 700, color: '#f8fafc' }}>{s.status === 'closed' ? formatCurrency(s.end_amount_physical) : '—'}</td>
                                                    <td style={{ textAlign: 'right', fontWeight: 700, color: Math.abs(diff) < 0.01 ? '#34d399' : (diff > 0 ? '#38bdf8' : '#f87171') }}>
                                                        {s.status === 'closed' ? (diff > 0 ? `+${formatCurrency(diff)}` : formatCurrency(diff)) : '—'}
                                                    </td>
                                                    <td style={{ fontSize: '0.8rem', color: '#fde047' }}>{s.closing_note || '—'}</td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </StyledTable>
                            </TableWrap>
                        </Card>
                    )}
                </>
            )}

            {/* ═══ TAB 2: COBRADORES Y FACTURAS ═══ */}
            {activeTab === 'cobradores' && (
                <>
                    <Card style={{ marginBottom: '1.75rem' }}>
                        <SectionHeader>
                            <SectionTitle $accent="#10b981"><FaMoneyBillWave color="#34d399" /> Rendimiento por Cobrador</SectionTitle>
                            <ActionBtn $variant="outline-success" onClick={() => downloadAuthFile(`/api/reports/collector-performance/export?startDate=${startDate}&endDate=${endDate}`, `Cierre_Cobradores_${startDate}.xlsx`)}>
                                <FaDownload /> Exportar Excel
                            </ActionBtn>
                        </SectionHeader>
                        <TableWrap>
                            <StyledTable>
                                <thead>
                                    <tr>
                                        <th>Cobrador</th>
                                        <th style={{ textAlign: 'right' }}>Total Cobrado</th>
                                        <th style={{ textAlign: 'center' }}>Recibos</th>
                                        <th style={{ textAlign: 'right' }}>Promedio</th>
                                        <th style={{ textAlign: 'right' }}>Último Cobro</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {collectorPerformance.length === 0 ? (
                                        <tr><td colSpan="5" style={{ textAlign: 'center', color: '#64748b', padding: '1.5rem' }}>No hay datos de cobro en este periodo.</td></tr>
                                    ) : collectorPerformance.map((c, i) => (
                                        <tr key={c.id || i}>
                                            <td>
                                                <div style={{ fontWeight: 700, color: '#f8fafc' }}>{c.full_name || c.username}</div>
                                                <small style={{ color: '#64748b' }}>@{c.username}</small>
                                            </td>
                                            <td style={{ textAlign: 'right', color: '#34d399', fontWeight: 700 }}>{formatCurrency(c.total_cobrado)}</td>
                                            <td style={{ textAlign: 'center' }}>{c.total_recibos}</td>
                                            <td style={{ textAlign: 'right' }}>{formatCurrency(c.promedio_recibo)}</td>
                                            <td style={{ textAlign: 'right', fontSize: '0.8rem' }}>
                                                {c.ultimo_cobro ? new Date(c.ultimo_cobro).toLocaleString('es-NI', { timeZone: 'America/Managua', hour12: true }) : '—'}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </StyledTable>
                        </TableWrap>
                    </Card>

                    <Card>
                        <SectionHeader>
                            <SectionTitle $accent="#8b5cf6"><FaSearch color="#a78bfa" /> Consulta de Facturas por Cobrador</SectionTitle>
                            {invSearched && invData.length > 0 && (
                                <ActionBtn $variant="outline-success" onClick={handleInvExportXLS}>
                                    <FaFileExcel /> Exportar ({invPagination.total})
                                </ActionBtn>
                            )}
                        </SectionHeader>

                        <FilterPanel>
                            <FilterField>
                                <label>Cobrador</label>
                                <select value={invFilters.collectorId} onChange={e => setInvFilters(f => ({ ...f, collectorId: e.target.value }))}>
                                    <option value="">Todos los cobradores</option>
                                    {usersList.map(u => <option key={u.id} value={u.id}>{u.full_name || u.username} (@{u.username})</option>)}
                                </select>
                            </FilterField>
                            <FilterField>
                                <label>Desde</label>
                                <input type="date" value={invFilters.startDate} onChange={e => setInvFilters(f => ({ ...f, startDate: e.target.value }))} />
                            </FilterField>
                            <FilterField>
                                <label>Hasta</label>
                                <input type="date" value={invFilters.endDate} onChange={e => setInvFilters(f => ({ ...f, endDate: e.target.value }))} />
                            </FilterField>
                            <FilterField>
                                <label>N° Factura</label>
                                <input type="text" placeholder="Ej: 00123" value={invFilters.invoiceNumber} onChange={e => setInvFilters(f => ({ ...f, invoiceNumber: e.target.value }))} onKeyDown={e => e.key === 'Enter' && fetchInvoices(1)} />
                            </FilterField>
                            <FilterField>
                                <label>Cliente / Contrato</label>
                                <input type="text" placeholder="Nombre o contrato" value={invFilters.clientSearch} onChange={e => setInvFilters(f => ({ ...f, clientSearch: e.target.value }))} onKeyDown={e => e.key === 'Enter' && fetchInvoices(1)} />
                            </FilterField>
                            <FilterField style={{ justifyContent: 'flex-end' }}>
                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                    <ActionBtn $variant="primary" style={{ flex: 1 }} onClick={() => fetchInvoices(1)} disabled={invLoading}>
                                        {invLoading ? <SpinIcon /> : <FaSearch />} Buscar
                                    </ActionBtn>
                                    <ActionBtn $variant="outline-danger" onClick={() => { setInvFilters({ collectorId: '', startDate: getTodayISO(), endDate: getTodayISO(), invoiceNumber: '', clientSearch: '', limit: '25' }); setInvData([]); setInvSearched(false); }}>
                                        <FaTimes />
                                    </ActionBtn>
                                </div>
                            </FilterField>
                        </FilterPanel>

                        {invSearched && !invLoading && (
                            <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '1rem', fontSize: '0.82rem' }}>
                                <span style={{ padding: '0.4rem 0.75rem', borderRadius: 8, background: 'rgba(99,102,241,0.12)', color: '#a5b4fc', fontWeight: 700 }}>{invSummary.totalFacturas} facturas</span>
                                <span style={{ padding: '0.4rem 0.75rem', borderRadius: 8, background: 'rgba(16,185,129,0.12)', color: '#34d399', fontWeight: 700 }}>Cobrado: {formatCurrency(invSummary.totalMonto)}</span>
                                {invSummary.totalCanceladas > 0 && (
                                    <span style={{ padding: '0.4rem 0.75rem', borderRadius: 8, background: 'rgba(239,68,68,0.12)', color: '#f87171', fontWeight: 700 }}>{invSummary.totalCanceladas} canceladas ({formatCurrency(invSummary.montoCancelado)})</span>
                                )}
                            </div>
                        )}

                        {invData.length > 0 && (
                            <>
                                <TableWrap>
                                    <StyledTable>
                                        <thead>
                                            <tr>
                                                <th>N° Factura</th>
                                                <th>Fecha</th>
                                                <th>Cliente</th>
                                                <th>Cobrador</th>
                                                <th>Método</th>
                                                <th style={{ textAlign: 'right' }}>Monto</th>
                                                <th>Estado</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {invData.map((r, i) => {
                                                const cancelled = r.estado === 'CANCELLED';
                                                return (
                                                    <tr key={r.id || i}>
                                                        <td style={{ fontFamily: 'monospace', color: '#a5b4fc', fontWeight: 700 }}>{r.numero_factura}</td>
                                                        <td style={{ fontSize: '0.8rem' }}>{new Date(r.fecha).toLocaleString('es-NI', { timeZone: 'America/Managua', hour12: true })}</td>
                                                        <td><strong style={{ color: '#f8fafc' }}>{r.cliente}</strong><div style={{ fontSize: '0.75rem', color: '#64748b' }}>{r.contrato}</div></td>
                                                        <td>{r.cobrador}</td>
                                                        <td style={{ textTransform: 'capitalize' }}>{r.metodo_pago}</td>
                                                        <td style={{ textAlign: 'right', fontWeight: 700, color: cancelled ? '#64748b' : '#4ade80', textDecoration: cancelled ? 'line-through' : 'none' }}>{formatCurrency(r.monto)}</td>
                                                        <td style={{ color: cancelled ? '#f87171' : '#34d399', fontWeight: 700 }}>{cancelled ? 'Cancelado' : 'Exitoso'}</td>
                                                    </tr>
                                                );
                                            })}
                                        </tbody>
                                    </StyledTable>
                                </TableWrap>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                                    <span style={{ fontSize: '0.82rem', color: '#94a3b8' }}>Página {invPagination.page} de {invPagination.totalPages || 1}</span>
                                    <div style={{ display: 'flex', gap: '0.35rem' }}>
                                        <PageBtn disabled={invPagination.page <= 1 || invLoading} onClick={() => fetchInvoices(invPagination.page - 1)}>‹</PageBtn>
                                        <PageBtn $active>{invPagination.page}</PageBtn>
                                        <PageBtn disabled={invPagination.page >= invPagination.totalPages || invLoading} onClick={() => fetchInvoices(invPagination.page + 1)}>›</PageBtn>
                                    </div>
                                </div>
                            </>
                        )}
                    </Card>
                </>
            )}

            {/* ═══ TAB 3: OPERACIONES Y RED ═══ */}
            {activeTab === 'operaciones' && (
                <>
                    <SectionHeader>
                        <SectionTitle $accent="#ec4899"><FaClipboardList color="#f472b6" /> Actividad Operativa</SectionTitle>
                    </SectionHeader>
                    <Grid>
                        <Card><Label $color="#f472b6"><FaEdit /> Cambios de Nombre</Label><Value>{movements.CHANGE_NAME || 0}</Value></Card>
                        <Card><Label $color="#c084fc"><FaMapMarkerAlt /> Traslados</Label><Value>{movements.CHANGE_ADDRESS || 0}</Value></Card>
                        <Card><Label $color="#f87171"><FaCut /> Solicitudes de Baja</Label><Value>{movements.DISCONNECT_REQ || 0}</Value></Card>
                        <Card><Label $color="#fbbf24"><FaBalanceScale /> Cortes por Mora</Label><Value>{movements.DISCONNECT_MORA || 0}</Value></Card>
                    </Grid>

                    <SectionHeader>
                        <SectionTitle $accent="#3b82f6"><FaTools color="#60a5fa" /> Instalaciones y Órdenes de Servicio</SectionTitle>
                        <ActionBtn $variant="outline" onClick={() => downloadAuthFile(`/api/reports/orders/export?startDate=${startDate}&endDate=${endDate}`, `Todas_Ordenes_${startDate}.xlsx`)}>
                            <FaDownload /> Exportar Todas
                        </ActionBtn>
                    </SectionHeader>
                    <Grid>
                        <Card>
                            <Label $color="#60a5fa"><FaTools /> Total Órdenes</Label>
                            <Value>{totalOrdersCount}</Value>
                        </Card>
                        {[
                            { type: 'INSTALLATION', label: 'Instalaciones', color: '#34d399', variant: 'outline-success' },
                            { type: 'RECONNECTION', label: 'Reconexiones', color: '#fbbf24', variant: 'outline-warning' },
                            { type: 'REPAIR', label: 'Reparaciones', color: '#c4b5fd', variant: 'outline-purple' },
                            { type: 'DISCONNECTION', label: 'Desconexiones', color: '#f87171', variant: 'outline-danger' }
                        ].map(item => {
                            const found = orders.byType.find(t => t.type === item.type);
                            return (
                                <Card key={item.type}>
                                    <Label $color={item.color}>{item.label}</Label>
                                    <Value>{found ? found.total : 0}</Value>
                                    <ActionBtn $variant={item.variant} onClick={() => downloadAuthFile(`/api/reports/orders/export?startDate=${startDate}&endDate=${endDate}&type=${item.type}`, `${item.label}_${startDate}.xlsx`)}>
                                        <FaDownload /> Excel
                                    </ActionBtn>
                                </Card>
                            );
                        })}
                    </Grid>

                    <SectionHeader>
                        <SectionTitle $accent="#f59e0b"><FaBell color="#fbbf24" /> Notificaciones Web</SectionTitle>
                    </SectionHeader>
                    <Grid>
                        <Card>
                            <Label $color="#fbbf24"><FaExclamationTriangle /> Averías Pendientes</Label>
                            <Value>{cableStats.averias_pendientes || 0}</Value>
                            <ActionBtn $variant="outline-warning" onClick={() => downloadAuthFile('/api/notifications/averias/export?status=Pendiente', 'Averias_Pendientes.xlsx')}><FaDownload /> Excel</ActionBtn>
                        </Card>
                        <Card>
                            <Label $color="#60a5fa"><FaPhoneAlt /> Contactos Pendientes</Label>
                            <Value>{cableStats.contactos_pendientes || 0}</Value>
                            <ActionBtn $variant="outline" onClick={() => downloadAuthFile('/api/notifications/contactos/export?status=pending', 'Contactos_Pendientes.xlsx')}><FaDownload /> Excel</ActionBtn>
                        </Card>
                        <Card>
                            <Label $color="#34d399"><FaCheckCircle /> Averías Atendidas</Label>
                            <Value>{cableStats.averias_atendidas || 0}</Value>
                            <ActionBtn $variant="outline-success" onClick={() => downloadAuthFile(`/api/notifications/averias/export?status=attended&startDate=${startDate}&endDate=${endDate}`, `Averias_Atendidas_${startDate}.xlsx`)}><FaDownload /> Excel</ActionBtn>
                        </Card>
                        <Card>
                            <Label $color="#c4b5fd"><FaCheckCircle /> Contactos Atendidos</Label>
                            <Value>{cableStats.contactos_atendidos || 0}</Value>
                            <ActionBtn $variant="outline-purple" onClick={() => downloadAuthFile(`/api/notifications/contactos/export?status=attended&startDate=${startDate}&endDate=${endDate}`, `Contactos_Atendidos_${startDate}.xlsx`)}><FaDownload /> Excel</ActionBtn>
                        </Card>
                    </Grid>
                </>
            )}

            {/* ═══ TAB 4: CARTERA CLIENTES ═══ */}
            {activeTab === 'cartera' && (
                <>
                    <SectionHeader>
                        <SectionTitle $accent="#22d3ee"><FaUsers color="#22d3ee" /> Estado de Cartera de Clientes</SectionTitle>
                        <ActionBtn $variant="outline" onClick={() => downloadAuthFile('/api/clients/export-xls?status=all', 'Total_Clientes.xlsx')}>
                            <FaDownload /> Exportar BD Completa ({cableStats.total_clientes || 0})
                        </ActionBtn>
                    </SectionHeader>
                    <Grid>
                        <Card style={{ borderColor: 'rgba(34,211,238,0.3)' }}>
                            <Label $color="#22d3ee"><FaUserCheck /> Clientes Activos</Label>
                            <Value $color="#22d3ee">{cableStats.clientes_activos || 0}</Value>
                            <ActionBtn $variant="outline" onClick={() => downloadAuthFile('/api/clients/export-xls?status=active', 'Clientes_Activos.xlsx')}><FaDownload /> Excel</ActionBtn>
                        </Card>
                        <Card>
                            <Label $color="#34d399"><FaUserCheck /> Activos: Al Día</Label>
                            <Value $color="#34d399">{cableStats.al_dia || 0}</Value>
                            <ActionBtn $variant="outline-success" onClick={() => downloadAuthFile('/api/clients/export-xls?status=up_to_date', 'Clientes_Al_Dia.xlsx')}><FaDownload /> Excel</ActionBtn>
                        </Card>
                        <Card>
                            <Label $color="#f87171"><FaUserTimes /> Activos: En Mora</Label>
                            <Value $color="#f87171">{cableStats.morosos?.count || 0}</Value>
                            <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Deuda: <strong style={{ color: '#f8fafc' }}>{formatCurrency(cableStats.morosos?.deuda || 0)}</strong></div>
                            <ActionBtn $variant="outline-danger" onClick={() => downloadAuthFile('/api/clients/export-xls?status=in_arrears', 'Clientes_Mora.xlsx')}><FaDownload /> Excel</ActionBtn>
                        </Card>
                        <Card>
                            <Label $color="#fbbf24"><FaUserTimes /> Cortados (Mora)</Label>
                            <Value $color="#fbbf24">{cableStats.suspendidos || 0}</Value>
                            <ActionBtn $variant="outline-warning" onClick={() => downloadAuthFile('/api/clients/export-xls?status=suspended', 'Clientes_Suspendidos.xlsx')}><FaDownload /> Excel</ActionBtn>
                        </Card>
                        <Card>
                            <Label $color="#c4b5fd"><FaUserTimes /> Cortados (Solicitud)</Label>
                            <Value $color="#c4b5fd">{cableStats.desconectados_solicitud || 0}</Value>
                            <ActionBtn $variant="outline-purple" onClick={() => downloadAuthFile('/api/clients/export-xls?status=disconnected_by_request', 'Clientes_Desconectados_Solicitud.xlsx')}><FaDownload /> Excel</ActionBtn>
                        </Card>
                        <Card>
                            <Label $color="#94a3b8"><FaBan /> Clientes Retirados</Label>
                            <Value $color="#94a3b8">{cableStats.retirados || 0}</Value>
                            <ActionBtn $variant="outline-muted" onClick={() => downloadAuthFile('/api/clients/export-xls?status=retired', 'Clientes_Retirados.xlsx')}><FaDownload /> Excel</ActionBtn>
                        </Card>
                    </Grid>
                </>
            )}

            {/* ═══ TAB 5: BITÁCORA AUDITORÍA ═══ */}
            {activeTab === 'auditoria' && (
                <AuditLogSection startDate={startDate} endDate={endDate} usersList={usersList} />
            )}

            {/* Mobile App Bottom Navigation */}
            <MobileBottomNav>
                {navItems.map(item => (
                    <MobileNavItem key={item.id} $active={activeTab === item.id} onClick={() => setActiveTab(item.id)}>
                        {item.icon}
                        <span>{item.short}</span>
                    </MobileNavItem>
                ))}
            </MobileBottomNav>

            {showDailyReport && <DailyReportModal onClose={() => setShowDailyReport(false)} />}
        </PageWrapper>
    );
};

export default Reports;
