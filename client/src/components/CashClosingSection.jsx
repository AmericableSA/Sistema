import React, { useState, useEffect, useMemo, useCallback } from 'react';
import styled from 'styled-components';
import * as XLSX from 'xlsx';
import {
    FaCashRegister, FaSave, FaPrint, FaFileExcel, FaCheckCircle,
    FaExclamationTriangle, FaHistory, FaSearch, FaExchangeAlt,
    FaMoneyBillWave, FaBan, FaPlusCircle, FaReceipt, FaTimes
} from 'react-icons/fa';

const SectionBox = styled.div`
  background: rgba(30, 41, 59, 0.55);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 20px;
  padding: clamp(1rem, 2.5vw, 1.5rem);
  margin-bottom: 2rem;
`;

const SummaryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(185px, 1fr));
  gap: 0.9rem;
  margin-bottom: 1.5rem;
`;

const StatCard = styled.div`
  background: ${p => p.$bg || 'rgba(15, 23, 42, 0.6)'};
  border: 1px solid ${p => p.$border || 'rgba(255,255,255,0.08)'};
  border-radius: 16px;
  padding: 1rem 1.1rem;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
`;

const StatLabel = styled.div`
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: ${p => p.$color || '#94a3b8'};
  display: flex;
  align-items: center;
  gap: 0.4rem;
`;

const StatValue = styled.div`
  font-size: clamp(1.2rem, 2.2vw, 1.55rem);
  font-weight: 800;
  color: ${p => p.$color || '#f8fafc'};
`;

const TableScroll = styled.div`
  width: 100%;
  overflow-x: auto;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.06);
`;

const DataTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  min-width: 720px;
  th, td {
    padding: 0.75rem 0.9rem;
    text-align: left;
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    font-size: 0.85rem;
    color: #cbd5e1;
  }
  th {
    background: rgba(15, 23, 42, 0.8);
    color: #94a3b8;
    font-size: 0.72rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    font-weight: 700;
  }
  tbody tr:hover td {
    background: rgba(255, 255, 255, 0.03);
  }
  tfoot td {
    background: rgba(59, 130, 246, 0.12);
    color: #f8fafc;
    font-weight: 800;
    border-top: 2px solid rgba(59, 130, 246, 0.35);
  }
`;

const Pill = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.25rem 0.65rem;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 700;
  background: ${p => p.$bg || 'rgba(59,130,246,0.15)'};
  color: ${p => p.$color || '#60a5fa'};
  border: 1px solid ${p => p.$border || 'rgba(59,130,246,0.3)'};
`;

const Btn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.55rem 1rem;
  border-radius: 10px;
  font-weight: 600;
  font-size: 0.84rem;
  cursor: pointer;
  border: 1px solid ${p => p.$border || 'transparent'};
  background: ${p => p.$bg || 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)'};
  color: ${p => p.$color || 'white'};
  transition: all 0.2s;
  &:disabled { opacity: 0.5; cursor: not-allowed; }
  &:hover:not(:disabled) { transform: translateY(-1px); filter: brightness(1.08); }
`;

const TabBar = styled.div`
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin-bottom: 1.25rem;
`;

const TabBtn = styled.button`
  padding: 0.5rem 1rem;
  border-radius: 10px;
  font-weight: 700;
  font-size: 0.83rem;
  cursor: pointer;
  border: 1px solid ${p => p.$active ? 'rgba(59,130,246,0.5)' : 'rgba(255,255,255,0.08)'};
  background: ${p => p.$active ? 'rgba(59,130,246,0.2)' : 'rgba(15,23,42,0.5)'};
  color: ${p => p.$active ? '#60a5fa' : '#94a3b8'};
  transition: all 0.2s;
`;

const FilterInput = styled.input`
  background: rgba(15, 23, 42, 0.7);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: #f8fafc;
  padding: 0.5rem 0.85rem;
  border-radius: 10px;
  font-size: 0.85rem;
  outline: none;
  &:focus { border-color: #3b82f6; }
`;

const FilterSelect = styled.select`
  background: rgba(15, 23, 42, 0.7);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: #f8fafc;
  padding: 0.5rem 0.85rem;
  border-radius: 10px;
  font-size: 0.85rem;
  outline: none;
  option { background: #1e293b; }
`;

const TYPE_STYLES = {
    FACTURACION: { label: 'Facturación', bg: 'rgba(16,185,129,0.15)', color: '#34d399', border: 'rgba(16,185,129,0.3)' },
    ABONO: { label: 'Abono', bg: 'rgba(59,130,246,0.15)', color: '#60a5fa', border: 'rgba(59,130,246,0.3)' },
    OTRA_ENTRADA: { label: 'Otra Entrada', bg: 'rgba(14,165,233,0.15)', color: '#38bdf8', border: 'rgba(14,165,233,0.3)' },
    GASTO: { label: 'Gasto', bg: 'rgba(239,68,68,0.15)', color: '#f87171', border: 'rgba(239,68,68,0.3)' },
    DEVOLUCION: { label: 'Devolución', bg: 'rgba(245,158,11,0.15)', color: '#fbbf24', border: 'rgba(245,158,11,0.3)' },
    CANCELACION: { label: 'Cancelación', bg: 'rgba(148,163,184,0.15)', color: '#94a3b8', border: 'rgba(148,163,184,0.3)' }
};

const CashClosingSection = ({ dailyClosing, startDate, endDate, loading, onClosingSaved }) => {
    const [activeSubTab, setActiveSubTab] = useState('cuadre'); // 'cuadre' | 'movimientos' | 'historial'
    const [searchMove, setSearchMove] = useState('');
    const [typeFilter, setTypeFilter] = useState('ALL');
    const [cashierFilter, setCashierFilter] = useState('ALL');
    const [methodFilter, setMethodFilter] = useState('ALL');

    // Guardar cierre
    const [saving, setSaving] = useState(false);
    const [closingNotes, setClosingNotes] = useState('');
    const [showSaveModal, setShowSaveModal] = useState(false);
    const [savedFeedback, setSavedFeedback] = useState(null);
    const [localSavedClosing, setLocalSavedClosing] = useState(null);

    // Historial de cierres guardados
    const [historyList, setHistoryList] = useState([]);
    const [historyLoading, setHistoryLoading] = useState(false);
    const [selectedClosing, setSelectedClosing] = useState(null);

    useEffect(() => {
        setLocalSavedClosing(dailyClosing?.cierre_guardado || null);
    }, [dailyClosing?.cierre_guardado, startDate, endDate]);

    const fmt = useCallback(
        (v) => new Intl.NumberFormat('es-NI', { style: 'currency', currency: 'NIO' }).format(Number(v) || 0),
        []
    );

    const resumen = dailyClosing?.resumen || {
        saldo_inicial: 0,
        total_facturacion: dailyClosing?.ingresos || 0,
        total_abonos: 0,
        total_otras_entradas: 0,
        total_ingresos: dailyClosing?.ingresos || 0,
        total_gastos: dailyClosing?.egresos || 0,
        total_devoluciones: dailyClosing?.devoluciones || 0,
        total_cancelaciones: 0,
        balance_operativo: dailyClosing?.balance_dia || 0,
        total_neto_esperado: dailyClosing?.balance_dia || 0
    };

    const porUsuario = useMemo(() => dailyClosing?.por_usuario || [], [dailyClosing?.por_usuario]);
    const porMetodo = useMemo(() => dailyClosing?.por_metodo_pago || [], [dailyClosing?.por_metodo_pago]);
    const movimientos = useMemo(() => dailyClosing?.movimientos || [], [dailyClosing?.movimientos]);
    const sesiones = useMemo(() => dailyClosing?.sesiones || [], [dailyClosing?.sesiones]);
    const cuadre = dailyClosing?.cuadre_verificado || { cuadra_exacto: true, diferencia_ingresos: 0 };

    const totalesCajeros = useMemo(() => {
        return porUsuario.reduce(
            (acc, u) => ({
                facturacion: acc.facturacion + (Number(u.facturacion) || 0),
                abonos: acc.abonos + (Number(u.abonos) || 0),
                otras_entradas: acc.otras_entradas + (Number(u.otras_entradas) || 0),
                total_ingresos: acc.total_ingresos + (Number(u.total_ingresos ?? u.total) || 0),
                gastos: acc.gastos + (Number(u.gastos) || 0),
                subtotal_neto: acc.subtotal_neto + (Number(u.subtotal_neto) || 0)
            }),
            { facturacion: 0, abonos: 0, otras_entradas: 0, total_ingresos: 0, gastos: 0, subtotal_neto: 0 }
        );
    }, [porUsuario]);

    const filteredMovements = useMemo(() => {
        const q = searchMove.trim().toLowerCase();
        return movimientos.filter(m => {
            if (typeFilter !== 'ALL' && m.movement_type !== typeFilter) return false;
            if (cashierFilter !== 'ALL' && m.username !== cashierFilter) return false;
            if (methodFilter !== 'ALL' && m.payment_method !== methodFilter) return false;
            if (!q) return true;
            return (
                String(m.description || '').toLowerCase().includes(q) ||
                String(m.client_name || '').toLowerCase().includes(q) ||
                String(m.username || '').toLowerCase().includes(q) ||
                String(m.category || '').toLowerCase().includes(q) ||
                String(m.reference_id || '').toLowerCase().includes(q)
            );
        });
    }, [movimientos, searchMove, typeFilter, cashierFilter, methodFilter]);

    const filteredSubtotals = useMemo(() => {
        return filteredMovements.reduce(
            (acc, m) => {
                const amt = Number(m.amount) || 0;
                if (m.movement_type === 'CANCELACION') {
                    acc.cancelado += amt;
                } else if (m.movement_type === 'GASTO' || m.movement_type === 'DEVOLUCION') {
                    acc.salida += amt;
                } else {
                    acc.entrada += amt;
                }
                return acc;
            },
            { entrada: 0, salida: 0, cancelado: 0 }
        );
    }, [filteredMovements]);

    const fetchSavedHistory = useCallback(async () => {
        setHistoryLoading(true);
        try {
            const token = localStorage.getItem('token');
            const apiBase = (import.meta.env.VITE_API_URL || '/api') + '/reports';
            const res = await fetch(`${apiBase}/daily-closings?limit=50`, {
                headers: token ? { Authorization: `Bearer ${token}` } : {}
            });
            if (res.ok) {
                const rows = await res.json();
                setHistoryList(Array.isArray(rows) ? rows : []);
            }
        } catch (e) {
            console.error('Error cargando historial de cierres:', e);
        } finally {
            setHistoryLoading(false);
        }
    }, []);

    useEffect(() => {
        if (activeSubTab === 'historial') {
            fetchSavedHistory();
        }
    }, [activeSubTab, fetchSavedHistory]);

    const handleSaveClosing = async () => {
        setSaving(true);
        setSavedFeedback(null);
        try {
            const token = localStorage.getItem('token');
            const apiBase = (import.meta.env.VITE_API_URL || '/api') + '/reports';
            const res = await fetch(`${apiBase}/daily-closings`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    ...(token ? { Authorization: `Bearer ${token}` } : {})
                },
                body: JSON.stringify({
                    closing_date: startDate,
                    shift_label: 'DIA_COMPLETO',
                    notes: closingNotes.trim() || null
                })
            });
            const data = await res.json();
            if (res.ok) {
                setLocalSavedClosing(data.closing);
                setShowSaveModal(false);
                setClosingNotes('');
                setSavedFeedback({ type: 'success', text: `Cierre del ${startDate} guardado correctamente (ID #${data.closing.id}).` });
                if (onClosingSaved) onClosingSaved(data.closing);
            } else {
                setSavedFeedback({ type: 'error', text: data.msg || 'No se pudo guardar el cierre.' });
            }
        } catch (e) {
            setSavedFeedback({ type: 'error', text: 'Error de conexión al guardar cierre.' });
        } finally {
            setSaving(false);
        }
    };

    const handleExportExcel = () => {
        const wb = XLSX.utils.book_new();
        const autoFit = (rows) => {
            if (!rows || !rows.length) return [];
            const keys = Object.keys(rows[0]);
            return keys.map(k => ({
                wch: Math.min(45, Math.max(k.length + 2, ...rows.map(r => String(r[k] ?? '').length + 2)))
            }));
        };

        // 1. Resumen General
        const resumenRows = [
            { Concepto: 'Periodo del Reporte', Valor: `${startDate} al ${endDate}` },
            { Concepto: 'Saldo Inicial (Fondo de Caja)', Valor: Number(resumen.saldo_inicial || 0) },
            { Concepto: 'Total Facturación / Cobros', Valor: Number(resumen.total_facturacion || 0) },
            { Concepto: 'Total Abonos Recibidos', Valor: Number(resumen.total_abonos || 0) },
            { Concepto: 'Total Otras Entradas', Valor: Number(resumen.total_otras_entradas || 0) },
            { Concepto: 'TOTAL RECAUDADO (INGRESOS)', Valor: Number(resumen.total_ingresos || 0) },
            { Concepto: 'Total Gastos / Egresos', Valor: Number(resumen.total_gastos || 0) },
            { Concepto: 'Total Cancelaciones (Solo Auditoría)', Valor: Number(resumen.total_cancelaciones || 0) },
            { Concepto: 'TOTAL NETO ESPERADO EN CAJA', Valor: Number(resumen.total_neto_esperado || 0) },
            { Concepto: 'Estado del Cuadre', Valor: cuadre.cuadra_exacto ? 'CUADRE EXACTO 100%' : `DIFERENCIA: ${cuadre.diferencia_ingresos}` },
            ...porMetodo.map(m => ({ Concepto: `Método de Pago — ${m.label} (Neto)`, Valor: Number(m.neto || 0) }))
        ];
        const wsResumen = XLSX.utils.json_to_sheet(resumenRows);
        wsResumen['!cols'] = autoFit(resumenRows);
        XLSX.utils.book_append_sheet(wb, wsResumen, 'Resumen General');

        // 2. Desglose por Cajero
        const cajeroRows = porUsuario.map(u => ({
            Cajero: u.username,
            Nombre: u.full_name || u.username,
            'Facturación (C$)': Number(u.facturacion || 0),
            'Abonos (C$)': Number(u.abonos || 0),
            'Otras Entradas (C$)': Number(u.otras_entradas || 0),
            'Total Ingresos (C$)': Number(u.total_ingresos ?? u.total ?? 0),
            'Gastos (C$)': Number(u.gastos || 0),
            'Subtotal Neto (C$)': Number(u.subtotal_neto || 0)
        }));
        cajeroRows.push({
            Cajero: 'TOTALES (CUADRE)',
            Nombre: cuadre.cuadra_exacto ? 'VERIFICADO 100%' : 'REVISAR',
            'Facturación (C$)': totalesCajeros.facturacion,
            'Abonos (C$)': totalesCajeros.abonos,
            'Otras Entradas (C$)': totalesCajeros.otras_entradas,
            'Total Ingresos (C$)': totalesCajeros.total_ingresos,
            'Gastos (C$)': totalesCajeros.gastos,
            'Subtotal Neto (C$)': totalesCajeros.subtotal_neto
        });
        const wsCajeros = XLSX.utils.json_to_sheet(cajeroRows);
        wsCajeros['!cols'] = autoFit(cajeroRows);
        XLSX.utils.book_append_sheet(wb, wsCajeros, 'Desglose por Cajero');

        // 3. Detalle de Movimientos
        const movRows = movimientos.map(m => {
            const isOut = m.movement_type === 'GASTO' || m.movement_type === 'DEVOLUCION';
            const isCancel = m.movement_type === 'CANCELACION';
            return {
                'Fecha y Hora (NI)': new Date(m.created_at).toLocaleString('es-NI', { timeZone: 'America/Managua', hour12: true }),
                Tipo: TYPE_STYLES[m.movement_type]?.label || m.movement_type,
                Categoría: m.category || 'Otros',
                'Factura / Ref.': m.reference_id || '—',
                'Cliente / Beneficiario': m.client_name || 'N/A',
                Descripción: m.description || '',
                Cajero: m.username,
                'Método de Pago': m.payment_method,
                'Entrada (C$)': (!isOut && !isCancel) ? Number(m.amount || 0) : 0,
                'Salida (C$)': (isOut && !isCancel) ? Number(m.amount || 0) : 0,
                Estado: isCancel ? 'ANULADO' : 'COMPLETADO'
            };
        });
        const wsMovs = XLSX.utils.json_to_sheet(movRows.length ? movRows : [{ Mensaje: 'Sin movimientos en este periodo' }]);
        wsMovs['!cols'] = autoFit(movRows.length ? movRows : [{ Mensaje: 'Sin movimientos en este periodo' }]);
        XLSX.utils.book_append_sheet(wb, wsMovs, 'Detalle de Movimientos');

        // 4. Arqueo y Turnos
        const sesionRows = sesiones.map(s => {
            const diff = Number(s.difference || 0);
            return {
                'ID Turno': s.id,
                Cajero: s.username || 'Sistema',
                Apertura: s.start_time ? new Date(s.start_time).toLocaleString('es-NI', { timeZone: 'America/Managua', hour12: true }) : '—',
                Cierre: s.end_time ? new Date(s.end_time).toLocaleString('es-NI', { timeZone: 'America/Managua', hour12: true }) : 'EN CURSO',
                Estado: s.status === 'closed' ? 'CERRADA' : 'ABIERTA',
                'Fondo Inicial (C$)': Number(s.start_amount || 0),
                'Esperado Sistema (C$)': s.status === 'closed' ? Number(s.end_amount_system || 0) : 0,
                'Contado Físico (C$)': s.status === 'closed' ? Number(s.end_amount_physical || 0) : 0,
                'Diferencia (C$)': s.status === 'closed' ? diff : 0,
                Resultado: s.status !== 'closed' ? 'EN CURSO' : (Math.abs(diff) < 0.01 ? 'CUADRE EXACTO' : (diff > 0 ? 'SOBRANTE' : 'FALTANTE')),
                Observaciones: s.closing_note || ''
            };
        });
        const wsArqueo = XLSX.utils.json_to_sheet(sesionRows.length ? sesionRows : [{ Mensaje: 'Sin sesiones de caja en este periodo' }]);
        wsArqueo['!cols'] = autoFit(sesionRows.length ? sesionRows : [{ Mensaje: 'Sin sesiones de caja en este periodo' }]);
        XLSX.utils.book_append_sheet(wb, wsArqueo, 'Arqueo y Turnos');

        XLSX.writeFile(wb, `Reporte_Caja_Completo_${startDate}_al_${endDate}.xlsx`);
    };

    const handlePrint = () => {
        const win = window.open('', '_blank', 'width=980,height=760');
        if (!win) return;
        let currentUserName = 'Usuario del Sistema';
        try {
            const stored = JSON.parse(localStorage.getItem('user') || '{}');
            if (stored.full_name || stored.username) currentUserName = stored.full_name || stored.username;
        } catch (_) {}

        const rowsCajeros = porUsuario.map(u => `
            <tr>
                <td>${u.username}</td>
                <td class="num">${fmt(u.facturacion)}</td>
                <td class="num">${fmt(u.abonos)}</td>
                <td class="num">${fmt(u.otras_entradas)}</td>
                <td class="num"><b>${fmt(u.total_ingresos ?? u.total)}</b></td>
                <td class="num">${fmt(u.gastos)}</td>
                <td class="num"><b>${fmt(u.subtotal_neto)}</b></td>
            </tr>
        `).join('');

        const rowsSesiones = sesiones.map(s => {
            const diff = Number(s.difference || 0);
            return `
            <tr>
                <td>#${s.id} (${s.username || 'Sistema'})</td>
                <td>${s.start_time ? new Date(s.start_time).toLocaleString('es-NI', { timeZone: 'America/Managua', hour12: true }) : '—'}</td>
                <td>${s.end_time ? new Date(s.end_time).toLocaleString('es-NI', { timeZone: 'America/Managua', hour12: true }) : 'ABIERTA'}</td>
                <td class="num">${fmt(s.start_amount)}</td>
                <td class="num">${s.status === 'closed' ? fmt(s.end_amount_system) : '—'}</td>
                <td class="num">${s.status === 'closed' ? fmt(s.end_amount_physical) : '—'}</td>
                <td class="num"><b>${s.status === 'closed' ? fmt(diff) : '—'}</b></td>
            </tr>`;
        }).join('');

        const rowsMovs = movimientos.map(m => {
            const isOut = m.movement_type === 'GASTO' || m.movement_type === 'DEVOLUCION';
            const isCancel = m.movement_type === 'CANCELACION';
            return `
            <tr>
                <td>${new Date(m.created_at).toLocaleTimeString('es-NI', { timeZone: 'America/Managua', hour12: true, hour: '2-digit', minute: '2-digit' })}</td>
                <td>${TYPE_STYLES[m.movement_type]?.label || m.movement_type}</td>
                <td>${m.category || 'Otros'}</td>
                <td>${m.reference_id || '—'}</td>
                <td>${m.client_name} — ${m.description}</td>
                <td>${m.username}</td>
                <td class="num">${(!isOut && !isCancel) ? fmt(m.amount) : '—'}</td>
                <td class="num">${(isOut && !isCancel) ? fmt(m.amount) : '—'}</td>
            </tr>`;
        }).join('');

        win.document.write(`
            <html><head><title>Cierre de Caja ${startDate}</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 24px; color: #111; font-size: 12px; }
                .header { display: flex; justify-content: space-between; border-bottom: 2px solid #1e293b; padding-bottom: 10px; margin-bottom: 14px; }
                h2 { margin: 0 0 4px; font-size: 18px; }
                h3 { margin: 16px 0 6px; font-size: 14px; border-left: 3px solid #2563eb; padding-left: 6px; }
                table { width: 100%; border-collapse: collapse; margin-top: 6px; font-size: 11px; }
                th, td { border: 1px solid #cbd5e1; padding: 5px 7px; }
                th { background: #f1f5f9; text-align: left; }
                .num { text-align: right; white-space: nowrap; }
                .grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin: 10px 0; }
                .box { border: 1px solid #cbd5e1; padding: 8px; border-radius: 4px; background: #f8fafc; }
                .signatures { display: grid; grid-template-columns: 1fr 1fr; gap: 60px; margin-top: 50px; page-break-inside: avoid; }
                .sig-line { border-top: 1px solid #111; padding-top: 6px; text-align: center; font-size: 12px; }
                @media print { body { padding: 10px; } }
            </style></head><body>
            <div class="header">
                <div>
                    <h2>AMERICABLE — REPORTE DE CIERRE DE CAJA</h2>
                    <div>Periodo: <b>${startDate}</b> al <b>${endDate}</b></div>
                </div>
                <div style="text-align:right">
                    <div>Impreso: ${new Date().toLocaleString('es-NI', { timeZone: 'America/Managua', hour12: true })}</div>
                    <div>Generado por: <b>${currentUserName}</b></div>
                </div>
            </div>

            <div class="grid">
                <div class="box">Saldo Inicial:<br><b>${fmt(resumen.saldo_inicial)}</b></div>
                <div class="box">Facturación:<br><b>${fmt(resumen.total_facturacion)}</b></div>
                <div class="box">Abonos:<br><b>${fmt(resumen.total_abonos)}</b></div>
                <div class="box">Otras Entradas:<br><b>${fmt(resumen.total_otras_entradas)}</b></div>
                <div class="box">Total Recaudado:<br><b>${fmt(resumen.total_ingresos)}</b></div>
                <div class="box">Total Gastos:<br><b>${fmt(resumen.total_gastos)}</b></div>
                <div class="box">Cancelaciones (Aud.):<br><b>${fmt(resumen.total_cancelaciones)}</b></div>
                <div class="box"><b>Neto Esperado Caja:</b><br><b>${fmt(resumen.total_neto_esperado)}</b></div>
            </div>

            <h3>1. Desglose por Cajero</h3>
            <table>
                <thead><tr><th>Cajero</th><th class="num">Facturación</th><th class="num">Abonos</th><th class="num">Otras Entradas</th><th class="num">Total Ingresos</th><th class="num">Gastos</th><th class="num">Subtotal Neto</th></tr></thead>
                <tbody>${rowsCajeros || '<tr><td colspan="7">Sin movimientos</td></tr>'}</tbody>
                <tfoot><tr>
                    <td><b>TOTALES</b></td>
                    <td class="num"><b>${fmt(totalesCajeros.facturacion)}</b></td>
                    <td class="num"><b>${fmt(totalesCajeros.abonos)}</b></td>
                    <td class="num"><b>${fmt(totalesCajeros.otras_entradas)}</b></td>
                    <td class="num"><b>${fmt(totalesCajeros.total_ingresos)}</b></td>
                    <td class="num"><b>${fmt(totalesCajeros.gastos)}</b></td>
                    <td class="num"><b>${fmt(totalesCajeros.subtotal_neto)}</b></td>
                </tr></tfoot>
            </table>

            <h3>2. Arqueo y Sesiones de Turno</h3>
            <table>
                <thead><tr><th>Turno / Cajero</th><th>Apertura</th><th>Cierre</th><th class="num">Fondo Inicial</th><th class="num">Esperado</th><th class="num">Físico</th><th class="num">Diferencia</th></tr></thead>
                <tbody>${rowsSesiones || '<tr><td colspan="7">Sin sesiones registradas</td></tr>'}</tbody>
            </table>

            <h3>3. Detalle de Movimientos del Periodo (${movimientos.length})</h3>
            <table>
                <thead><tr><th>Hora</th><th>Tipo</th><th>Categoría</th><th>Ref.</th><th>Cliente / Descripción</th><th>Cajero</th><th class="num">Entrada</th><th class="num">Salida</th></tr></thead>
                <tbody>${rowsMovs || '<tr><td colspan="8">Sin movimientos</td></tr>'}</tbody>
            </table>

            <div class="signatures">
                <div class="sig-line"><b>Firma Cajero Responsable</b><br>Nombre y Fecha</div>
                <div class="sig-line"><b>Firma Gerencia / Revisión</b><br>Nombre y Fecha</div>
            </div>
            <script>window.print();</script>
            </body></html>
        `);
        win.document.close();
    };

    const isSingleDay = startDate === endDate;

    return (
        <SectionBox>
            {/* Header + Acciones */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                    <h2 style={{ margin: 0, fontSize: '1.25rem', color: '#f8fafc', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <FaCashRegister color="#3b82f6" /> Cuadre de Caja ({startDate}{startDate !== endDate ? ` al ${endDate}` : ''})
                    </h2>
                    {loading ? (
                        <Pill $bg="rgba(148,163,184,0.15)" $color="#cbd5e1" $border="rgba(148,163,184,0.3)">Actualizando...</Pill>
                    ) : cuadre.cuadra_exacto ? (
                        <Pill $bg="rgba(16,185,129,0.15)" $color="#34d399" $border="rgba(16,185,129,0.35)">
                            <FaCheckCircle /> Cuadre Exacto 100%
                        </Pill>
                    ) : (
                        <Pill $bg="rgba(239,68,68,0.15)" $color="#f87171" $border="rgba(239,68,68,0.35)">
                            <FaExclamationTriangle /> Diferencia: {fmt(cuadre.diferencia_ingresos)}
                        </Pill>
                    )}
                    {localSavedClosing && isSingleDay && (
                        <Pill $bg="rgba(139,92,246,0.15)" $color="#c4b5fd" $border="rgba(139,92,246,0.35)">
                            Cierre Guardado (#{localSavedClosing.id})
                        </Pill>
                    )}
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    {isSingleDay && (
                        <Btn
                            $bg={localSavedClosing ? 'rgba(139,92,246,0.2)' : 'linear-gradient(135deg, #10b981 0%, #059669 100%)'}
                            $border={localSavedClosing ? 'rgba(139,92,246,0.4)' : 'transparent'}
                            $color="white"
                            disabled={!!localSavedClosing || saving}
                            onClick={() => setShowSaveModal(true)}
                            title={localSavedClosing ? 'Ya existe un cierre guardado para esta fecha' : 'Guardar cierre inmutable en base de datos'}
                        >
                            <FaSave /> {localSavedClosing ? 'Cierre Guardado' : 'Guardar Cierre del Día'}
                        </Btn>
                    )}
                    <Btn $bg="rgba(59,130,246,0.15)" $border="rgba(59,130,246,0.35)" $color="#60a5fa" onClick={handlePrint}>
                        <FaPrint /> Imprimir
                    </Btn>
                    <Btn $bg="rgba(16,185,129,0.15)" $border="rgba(16,185,129,0.35)" $color="#34d399" onClick={handleExportExcel}>
                        <FaFileExcel /> Excel
                    </Btn>
                </div>
            </div>

            {savedFeedback && (
                <div style={{
                    padding: '0.75rem 1rem',
                    borderRadius: '10px',
                    marginBottom: '1rem',
                    fontSize: '0.88rem',
                    background: savedFeedback.type === 'success' ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)',
                    border: `1px solid ${savedFeedback.type === 'success' ? 'rgba(16,185,129,0.4)' : 'rgba(239,68,68,0.4)'}`,
                    color: savedFeedback.type === 'success' ? '#34d399' : '#f87171',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                }}>
                    <span>{savedFeedback.text}</span>
                    <button onClick={() => setSavedFeedback(null)} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer' }}><FaTimes /></button>
                </div>
            )}

            {/* Sub-pestañas */}
            <TabBar>
                <TabBtn $active={activeSubTab === 'cuadre'} onClick={() => setActiveSubTab('cuadre')}>
                    Resumen y Cajeros
                </TabBtn>
                <TabBtn $active={activeSubTab === 'movimientos'} onClick={() => setActiveSubTab('movimientos')}>
                    Movimientos del Día ({movimientos.length})
                </TabBtn>
                <TabBtn $active={activeSubTab === 'historial'} onClick={() => setActiveSubTab('historial')}>
                    <FaHistory style={{ marginRight: 5 }} /> Historial de Cierres Guardados
                </TabBtn>
            </TabBar>

            {/* TAB 1: RESUMEN + MÉTODOS DE PAGO + DESGLOSE POR CAJERO */}
            {activeSubTab === 'cuadre' && (
                <>
                    <SummaryGrid>
                        <StatCard>
                            <StatLabel><FaMoneyBillWave /> Saldo Inicial</StatLabel>
                            <StatValue>{fmt(resumen.saldo_inicial)}</StatValue>
                        </StatCard>
                        <StatCard $border="rgba(16,185,129,0.25)">
                            <StatLabel $color="#34d399"><FaReceipt /> Facturación</StatLabel>
                            <StatValue $color="#34d399">{fmt(resumen.total_facturacion)}</StatValue>
                        </StatCard>
                        <StatCard $border="rgba(59,130,246,0.25)">
                            <StatLabel $color="#60a5fa"><FaPlusCircle /> Abonos</StatLabel>
                            <StatValue $color="#60a5fa">{fmt(resumen.total_abonos)}</StatValue>
                        </StatCard>
                        <StatCard $border="rgba(14,165,233,0.25)">
                            <StatLabel $color="#38bdf8"><FaPlusCircle /> Otras Entradas</StatLabel>
                            <StatValue $color="#38bdf8">{fmt(resumen.total_otras_entradas)}</StatValue>
                        </StatCard>
                        <StatCard $border="rgba(239,68,68,0.25)">
                            <StatLabel $color="#f87171"><FaExchangeAlt /> Gastos / Egresos</StatLabel>
                            <StatValue $color="#f87171">{fmt(resumen.total_gastos)}</StatValue>
                        </StatCard>
                        <StatCard $border="rgba(148,163,184,0.25)">
                            <StatLabel $color="#94a3b8"><FaBan /> Cancelaciones (Auditoría)</StatLabel>
                            <StatValue $color="#94a3b8">{fmt(resumen.total_cancelaciones)}</StatValue>
                        </StatCard>
                        <StatCard $bg="linear-gradient(135deg, rgba(16,185,129,0.2) 0%, rgba(5,150,105,0.12) 100%)" $border="rgba(16,185,129,0.45)">
                            <StatLabel $color="#6ee7b7">Total Recaudado</StatLabel>
                            <StatValue $color="#4ade80">{fmt(resumen.total_ingresos)}</StatValue>
                        </StatCard>
                        <StatCard $bg="linear-gradient(135deg, rgba(59,130,246,0.25) 0%, rgba(37,99,235,0.12) 100%)" $border="rgba(59,130,246,0.5)">
                            <StatLabel $color="#93c5fd">Neto Esperado en Caja</StatLabel>
                            <StatValue $color="#fbbf24">{fmt(resumen.total_neto_esperado)}</StatValue>
                        </StatCard>
                    </SummaryGrid>

                    {/* Desglose por Método de Pago */}
                    {porMetodo.length > 0 && (
                        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
                            {porMetodo.map(m => (
                                <div key={m.metodo} style={{
                                    background: 'rgba(15, 23, 42, 0.6)',
                                    border: '1px solid rgba(255,255,255,0.08)',
                                    borderRadius: '12px',
                                    padding: '0.6rem 1rem',
                                    fontSize: '0.82rem'
                                }}>
                                    <span style={{ color: '#94a3b8', fontWeight: 700, textTransform: 'uppercase' }}>{m.label}: </span>
                                    <strong style={{ color: '#f8fafc' }}>{fmt(m.neto)}</strong>
                                    {m.gastos > 0 && <span style={{ color: '#f87171', marginLeft: 6 }}>(Gastos: -{fmt(m.gastos)})</span>}
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Desglose Exacto por Cajero */}
                    <h3 style={{ margin: '0 0 0.75rem', fontSize: '1rem', color: '#e2e8f0' }}>
                        Desglose Exacto por Cajero / Usuario
                    </h3>
                    <TableScroll>
                        <DataTable>
                            <thead>
                                <tr>
                                    <th>Cajero</th>
                                    <th style={{ textAlign: 'right' }}>Facturación</th>
                                    <th style={{ textAlign: 'right' }}>Abonos</th>
                                    <th style={{ textAlign: 'right' }}>Otras Entradas</th>
                                    <th style={{ textAlign: 'right' }}>Total Ingresos</th>
                                    <th style={{ textAlign: 'right' }}>Gastos</th>
                                    <th style={{ textAlign: 'right' }}>Subtotal Neto</th>
                                    <th style={{ textAlign: 'right' }}>%</th>
                                </tr>
                            </thead>
                            <tbody>
                                {porUsuario.length === 0 ? (
                                    <tr><td colSpan="8" style={{ textAlign: 'center', color: '#64748b', padding: '1.5rem' }}>Sin movimientos en este periodo</td></tr>
                                ) : porUsuario.map((u, i) => {
                                    const ing = Number(u.total_ingresos ?? u.total) || 0;
                                    const pct = resumen.total_ingresos > 0 ? ((ing / resumen.total_ingresos) * 100).toFixed(1) : '0.0';
                                    return (
                                        <tr key={`${u.user_id || 'na'}-${u.username}-${i}`}>
                                            <td>
                                                <div style={{ fontWeight: 700, color: '#f8fafc' }}>{u.username}</div>
                                                {u.full_name && u.full_name !== u.username && <small style={{ color: '#64748b' }}>{u.full_name}</small>}
                                            </td>
                                            <td style={{ textAlign: 'right' }}>{fmt(u.facturacion)}</td>
                                            <td style={{ textAlign: 'right', color: '#60a5fa' }}>{fmt(u.abonos)}</td>
                                            <td style={{ textAlign: 'right', color: '#38bdf8', fontWeight: u.otras_entradas > 0 ? 700 : 400 }}>{fmt(u.otras_entradas)}</td>
                                            <td style={{ textAlign: 'right', color: '#4ade80', fontWeight: 700 }}>{fmt(ing)}</td>
                                            <td style={{ textAlign: 'right', color: '#f87171' }}>{fmt(u.gastos)}</td>
                                            <td style={{ textAlign: 'right', color: '#fbbf24', fontWeight: 800 }}>{fmt(u.subtotal_neto)}</td>
                                            <td style={{ textAlign: 'right' }}>{pct}%</td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                            {porUsuario.length > 0 && (
                                <tfoot>
                                    <tr>
                                        <td>TOTALES (CUADRE)</td>
                                        <td style={{ textAlign: 'right' }}>{fmt(totalesCajeros.facturacion)}</td>
                                        <td style={{ textAlign: 'right' }}>{fmt(totalesCajeros.abonos)}</td>
                                        <td style={{ textAlign: 'right' }}>{fmt(totalesCajeros.otras_entradas)}</td>
                                        <td style={{ textAlign: 'right', color: '#4ade80' }}>{fmt(totalesCajeros.total_ingresos)}</td>
                                        <td style={{ textAlign: 'right', color: '#f87171' }}>{fmt(totalesCajeros.gastos)}</td>
                                        <td style={{ textAlign: 'right', color: '#fbbf24' }}>{fmt(totalesCajeros.subtotal_neto)}</td>
                                        <td style={{ textAlign: 'right' }}>100%</td>
                                    </tr>
                                </tfoot>
                            )}
                        </DataTable>
                    </TableScroll>
                </>
            )}

            {/* TAB 2: LISTADO DETALLADO DE MOVIMIENTOS DEL DÍA */}
            {activeSubTab === 'movimientos' && (
                <>
                    <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
                        <div style={{ position: 'relative', flex: '1 1 220px' }}>
                            <FaSearch style={{ position: 'absolute', left: 12, top: 11, color: '#64748b' }} />
                            <FilterInput
                                style={{ width: '100%', paddingLeft: '2.1rem' }}
                                placeholder="Buscar por concepto, cliente, cajero o referencia..."
                                value={searchMove}
                                onChange={e => setSearchMove(e.target.value)}
                            />
                        </div>
                        <FilterSelect value={typeFilter} onChange={e => setTypeFilter(e.target.value)}>
                            <option value="ALL">Todos los tipos</option>
                            <option value="FACTURACION">Facturación</option>
                            <option value="ABONO">Abono</option>
                            <option value="OTRA_ENTRADA">Otra Entrada</option>
                            <option value="GASTO">Gasto</option>
                            <option value="DEVOLUCION">Devolución</option>
                            <option value="CANCELACION">Cancelación</option>
                        </FilterSelect>
                        <FilterSelect value={cashierFilter} onChange={e => setCashierFilter(e.target.value)}>
                            <option value="ALL">Todos los cajeros</option>
                            {porUsuario.map((u, idx) => (
                                <option key={idx} value={u.username}>{u.username}</option>
                            ))}
                        </FilterSelect>
                        <FilterSelect value={methodFilter} onChange={e => setMethodFilter(e.target.value)}>
                            <option value="ALL">Todos los métodos</option>
                            <option value="efectivo">Efectivo</option>
                            <option value="transferencia">Transferencia</option>
                            <option value="tarjeta">Tarjeta</option>
                            <option value="dolares">Dólares</option>
                        </FilterSelect>
                    </div>

                    <TableScroll style={{ maxHeight: '480px', overflowY: 'auto' }}>
                        <DataTable style={{ minWidth: '1020px' }}>
                            <thead>
                                <tr>
                                    <th>Hora (NI)</th>
                                    <th>Tipo</th>
                                    <th>Categoría</th>
                                    <th>Ref. / Factura</th>
                                    <th>Cliente / Beneficiario</th>
                                    <th>Descripción</th>
                                    <th>Cajero</th>
                                    <th>Método</th>
                                    <th style={{ textAlign: 'right' }}>Entrada</th>
                                    <th style={{ textAlign: 'right' }}>Salida</th>
                                    <th>Estado</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredMovements.length === 0 ? (
                                    <tr><td colSpan="11" style={{ textAlign: 'center', color: '#64748b', padding: '1.5rem' }}>No hay movimientos que coincidan con el filtro.</td></tr>
                                ) : filteredMovements.map(m => {
                                    const st = TYPE_STYLES[m.movement_type] || TYPE_STYLES.FACTURACION;
                                    const isOut = m.movement_type === 'GASTO' || m.movement_type === 'DEVOLUCION';
                                    const isCancel = m.movement_type === 'CANCELACION';
                                    return (
                                        <tr key={m.id} style={{ opacity: isCancel ? 0.6 : 1 }}>
                                            <td style={{ fontFamily: 'monospace', whiteSpace: 'nowrap' }}>
                                                {new Date(m.created_at).toLocaleTimeString('es-NI', { timeZone: 'America/Managua', hour12: true, hour: '2-digit', minute: '2-digit' })}
                                            </td>
                                            <td><Pill $bg={st.bg} $color={st.color} $border={st.border}>{st.label}</Pill></td>
                                            <td style={{ fontSize: '0.8rem', color: '#94a3b8' }}>{m.category || 'Otros'}</td>
                                            <td style={{ fontFamily: 'monospace', fontSize: '0.8rem' }}>{m.reference_id || '—'}</td>
                                            <td>{m.client_name}</td>
                                            <td>
                                                <div style={{ textDecoration: isCancel ? 'line-through' : 'none' }}>{m.description}</div>
                                                {isCancel && m.cancellation_reason && <small style={{ color: '#f87171' }}>Motivo: {m.cancellation_reason}</small>}
                                            </td>
                                            <td style={{ fontWeight: 600, color: '#e2e8f0' }}>{m.username}</td>
                                            <td style={{ textTransform: 'capitalize' }}>{m.payment_method}</td>
                                            <td style={{ textAlign: 'right', fontWeight: 700, color: '#4ade80' }}>
                                                {(!isOut && !isCancel) ? fmt(m.amount) : '—'}
                                            </td>
                                            <td style={{ textAlign: 'right', fontWeight: 700, color: '#f87171' }}>
                                                {(isOut && !isCancel) ? fmt(m.amount) : '—'}
                                            </td>
                                            <td>
                                                <Pill $bg={isCancel ? 'rgba(239,68,68,0.15)' : 'rgba(16,185,129,0.12)'} $color={isCancel ? '#f87171' : '#34d399'} $border="transparent">
                                                    {isCancel ? 'Anulado' : 'OK'}
                                                </Pill>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                            {filteredMovements.length > 0 && (
                                <tfoot>
                                    <tr>
                                        <td colSpan="8">SUBTOTALES FILTRADOS ({filteredMovements.length} registros) — Neto: {fmt(filteredSubtotals.entrada - filteredSubtotals.salida)}</td>
                                        <td style={{ textAlign: 'right', color: '#4ade80' }}>{fmt(filteredSubtotals.entrada)}</td>
                                        <td style={{ textAlign: 'right', color: '#f87171' }}>{fmt(filteredSubtotals.salida)}</td>
                                        <td style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{filteredSubtotals.cancelado > 0 ? `Anul: ${fmt(filteredSubtotals.cancelado)}` : ''}</td>
                                    </tr>
                                </tfoot>
                            )}
                        </DataTable>
                    </TableScroll>
                </>
            )}

            {/* TAB 3: HISTORIAL DE CIERRES GUARDADOS */}
            {activeSubTab === 'historial' && (
                <>
                    {historyLoading ? (
                        <div style={{ textAlign: 'center', padding: '2rem', color: '#94a3b8' }}>Cargando historial de cierres...</div>
                    ) : (
                        <TableScroll>
                            <DataTable>
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Fecha</th>
                                        <th>Cerrado Por</th>
                                        <th style={{ textAlign: 'right' }}>Facturación</th>
                                        <th style={{ textAlign: 'right' }}>Otras Entradas</th>
                                        <th style={{ textAlign: 'right' }}>Gastos</th>
                                        <th style={{ textAlign: 'right' }}>Neto Esperado</th>
                                        <th>Notas</th>
                                        <th>Acción</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {historyList.length === 0 ? (
                                        <tr><td colSpan="9" style={{ textAlign: 'center', color: '#64748b', padding: '1.5rem' }}>Aún no hay cierres diarios guardados.</td></tr>
                                    ) : historyList.map(c => (
                                        <tr key={c.id}>
                                            <td style={{ fontFamily: 'monospace' }}>#{c.id}</td>
                                            <td style={{ fontWeight: 700, color: '#f8fafc' }}>{String(c.closing_date).split('T')[0]}</td>
                                            <td>@{c.closed_by_username || 'Sistema'}</td>
                                            <td style={{ textAlign: 'right' }}>{fmt(c.total_billing)}</td>
                                            <td style={{ textAlign: 'right', color: '#38bdf8' }}>{fmt(c.total_other_income)}</td>
                                            <td style={{ textAlign: 'right', color: '#f87171' }}>{fmt(c.total_expenses)}</td>
                                            <td style={{ textAlign: 'right', color: '#fbbf24', fontWeight: 800 }}>{fmt(c.net_expected)}</td>
                                            <td style={{ maxWidth: 200, fontSize: '0.8rem' }}>{c.notes || '—'}</td>
                                            <td>
                                                <Btn $bg="rgba(59,130,246,0.15)" $border="rgba(59,130,246,0.3)" $color="#60a5fa" style={{ padding: '0.3rem 0.65rem', fontSize: '0.78rem' }} onClick={() => setSelectedClosing(c)}>
                                                    Ver Detalle
                                                </Btn>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </DataTable>
                        </TableScroll>
                    )}

                    {selectedClosing && (
                        <div style={{ marginTop: '1rem', padding: '1rem', borderRadius: '12px', background: 'rgba(15,23,42,0.75)', border: '1px solid rgba(59,130,246,0.35)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                                <strong style={{ color: '#60a5fa' }}>Detalle Cierre #{selectedClosing.id} — {String(selectedClosing.closing_date).split('T')[0]}</strong>
                                <button onClick={() => setSelectedClosing(null)} style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer' }}><FaTimes /></button>
                            </div>
                            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', fontSize: '0.85rem', marginBottom: '0.75rem' }}>
                                <span>Saldo Inicial: <b>{fmt(selectedClosing.opening_balance)}</b></span>
                                <span>Ingresos Totales: <b style={{ color: '#4ade80' }}>{fmt(selectedClosing.total_income)}</b></span>
                                <span>Gastos: <b style={{ color: '#f87171' }}>{fmt(selectedClosing.total_expenses)}</b></span>
                                <span>Cancelaciones: <b>{fmt(selectedClosing.total_cancellations)}</b></span>
                                <span>Neto Esperado: <b style={{ color: '#fbbf24' }}>{fmt(selectedClosing.net_expected)}</b></span>
                            </div>
                            {Array.isArray(selectedClosing.cashiers_breakdown_json) && selectedClosing.cashiers_breakdown_json.length > 0 && (
                                <div style={{ fontSize: '0.82rem', color: '#cbd5e1' }}>
                                    <strong>Cajeros incluidos:</strong>{' '}
                                    {selectedClosing.cashiers_breakdown_json.map(u => `${u.username} (${fmt(u.total_ingresos ?? u.total)})`).join(' • ')}
                                </div>
                            )}
                        </div>
                    )}
                </>
            )}

            {/* Modal Confirmación Guardar Cierre */}
            {showSaveModal && (
                <div style={{
                    position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.8)', backdropFilter: 'blur(6px)',
                    zIndex: 1200, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem'
                }}>
                    <div style={{
                        background: '#1e293b', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '18px',
                        padding: '1.5rem', width: '100%', maxWidth: '460px', color: '#f8fafc'
                    }}>
                        <h3 style={{ marginTop: 0 }}>Confirmar Cierre Diario ({startDate})</h3>
                        <p style={{ fontSize: '0.88rem', color: '#94a3b8' }}>
                            Se guardará un registro histórico e inmutable con <b>{fmt(resumen.total_ingresos)}</b> en ingresos,
                            <b> {fmt(resumen.total_gastos)}</b> en gastos y <b>{fmt(resumen.total_neto_esperado)}</b> de neto esperado.
                        </p>
                        <textarea
                            rows={3}
                            placeholder="Notas u observaciones del cierre (opcional)..."
                            value={closingNotes}
                            onChange={e => setClosingNotes(e.target.value)}
                            style={{
                                width: '100%', background: 'rgba(15,23,42,0.7)', color: '#f8fafc',
                                border: '1px solid rgba(255,255,255,0.12)', borderRadius: '10px', padding: '0.65rem', marginBottom: '1rem'
                            }}
                        />
                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.6rem' }}>
                            <Btn $bg="rgba(148,163,184,0.15)" $color="#cbd5e1" onClick={() => setShowSaveModal(false)}>Cancelar</Btn>
                            <Btn $bg="linear-gradient(135deg, #10b981 0%, #059669 100%)" disabled={saving} onClick={handleSaveClosing}>
                                {saving ? 'Guardando...' : 'Confirmar y Guardar'}
                            </Btn>
                        </div>
                    </div>
                </div>
            )}
        </SectionBox>
    );
};

export default React.memo(CashClosingSection);
