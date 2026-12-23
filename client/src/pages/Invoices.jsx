import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
    FaArrowLeft, FaPlus, FaSearch, FaFileInvoiceDollar, FaClock,
    FaMoneyBillWave, FaTrashAlt, FaStore, FaUserPlus, FaCheckCircle
} from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import * as api from '../service/api';
import { API_URL } from '../service/api';
import {
    Card, KpiCard, Button, Badge, Input, Select, Modal, SkeletonLoader, ResponsiveTable, Tabular
} from '../components/ui';
import { useToast } from '../components/ui/ToastContext';

const getTodayManaguaISO = () => new Date().toLocaleDateString('sv-SE', { timeZone: 'America/Managua' });

const formatDateManagua = (isoString) => {
    if (!isoString) return '—';
    const date = new Date(isoString.includes('T') ? isoString : `${isoString}T12:00:00`);
    return new Intl.DateTimeFormat('es-NI', {
        timeZone: 'America/Managua', day: '2-digit', month: '2-digit', year: 'numeric'
    }).format(date);
};

const Invoices = () => {
    const navigate = useNavigate();
    const { token } = useAuth();
    const toast = useToast();

    const [invoices, setInvoices] = useState([]);
    const [providers, setProviders] = useState([]);
    const [loading, setLoading] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [refreshTrigger, setRefreshTrigger] = useState(0);
    const [filter, setFilter] = useState('PENDIENTE');
    const [searchTerm, setSearchTerm] = useState('');

    const [showCreateModal, setShowCreateModal] = useState(false);
    const [showProviderModal, setShowProviderModal] = useState(false);
    const [showPayModal, setShowPayModal] = useState(false);
    const [selectedInvoice, setSelectedInvoice] = useState(null);
    const [confirmDeleteInv, setConfirmDeleteInv] = useState(null);

    const [formData, setFormData] = useState({
        proveedor: '',
        numero_factura: '',
        fecha_emision: getTodayManaguaISO(),
        fecha_vencimiento: '',
        monto_total: '',
        notas: ''
    });
    const [provData, setProvData] = useState({ nombre: '', contacto: '', telefono: '', email: '', direccion: '' });
    const [payData, setPayData] = useState({ amount: '', reference: '' });

    const fmt = useCallback(
        (v) => new Intl.NumberFormat('es-NI', { style: 'currency', currency: 'NIO' }).format(Number(v) || 0),
        []
    );

    useEffect(() => {
        if (!token) return;
        const load = async () => {
            setLoading(true);
            try {
                const [provRes, invRes] = await Promise.all([
                    axios.get(`${API_URL}/providers`, { headers: { Authorization: `Bearer ${token}` } }).catch(() => ({ data: [] })),
                    api.fetchProviderInvoices(token).catch(() => [])
                ]);
                setProviders(Array.isArray(provRes.data) ? provRes.data : []);
                setInvoices(Array.isArray(invRes) ? invRes : []);
            } catch (e) {
                console.error(e);
                toast.error('Error cargando cuentas por pagar.');
            } finally {
                setLoading(false);
            }
        };
        load();
    }, [token, refreshTrigger, toast]);

    const handleCreateProvider = async (e) => {
        e.preventDefault();
        if (submitting) return;
        setSubmitting(true);
        try {
            await api.createProvider(provData, token);
            setRefreshTrigger(p => p + 1);
            setShowProviderModal(false);
            setProvData({ nombre: '', contacto: '', telefono: '', email: '', direccion: '' });
            toast.success('Proveedor registrado correctamente.');
        } catch {
            toast.error('No se pudo crear el proveedor.');
        } finally {
            setSubmitting(false);
        }
    };

    const handleCreateInvoice = async (e) => {
        e.preventDefault();
        if (submitting) return;
        setSubmitting(true);
        try {
            await api.createProviderInvoice(formData, token);
            setRefreshTrigger(p => p + 1);
            setShowCreateModal(false);
            setFormData(f => ({ ...f, numero_factura: '', monto_total: '', notas: '' }));
            toast.success('Factura registrada correctamente.');
        } catch {
            toast.error('Error al registrar la factura.');
        } finally {
            setSubmitting(false);
        }
    };

    const handlePay = async (e) => {
        e.preventDefault();
        if (!selectedInvoice || submitting) return;
        setSubmitting(true);
        try {
            const payAmount = parseFloat(payData.amount);
            const total = parseFloat(selectedInvoice.monto_total || 0);
            const paid = parseFloat(selectedInvoice.monto_abonado || 0);
            const pending = total - paid;
            const newStatus = payAmount >= pending - 0.1 ? 'PAGADA' : 'PENDIENTE';

            await api.payProviderInvoice(selectedInvoice.id, payAmount, payData.reference, newStatus, token);
            setRefreshTrigger(p => p + 1);
            setShowPayModal(false);
            setPayData({ amount: '', reference: '' });
            toast.success('Pago registrado correctamente y reflejado en caja.');
        } catch {
            toast.error('No se pudo procesar el pago.');
        } finally {
            setSubmitting(false);
        }
    };

    const confirmDeleteAction = async () => {
        if (!confirmDeleteInv || submitting) return;
        setSubmitting(true);
        try {
            await api.deleteProviderInvoice(confirmDeleteInv.id, token);
            setConfirmDeleteInv(null);
            setRefreshTrigger(p => p + 1);
            toast.success('Factura eliminada correctamente.');
        } catch {
            toast.error('No se pudo eliminar la factura.');
        } finally {
            setSubmitting(false);
        }
    };

    const filtered = useMemo(() => {
        const q = searchTerm.trim().toLowerCase();
        return invoices.filter(inv => {
            const total = parseFloat(inv.monto_total || 0);
            const paid = parseFloat(inv.monto_abonado || 0);
            const status = paid >= total - 0.1 ? 'PAGADA' : 'PENDIENTE';
            if (filter !== 'TODAS' && filter !== status) return false;
            if (!q) return true;
            return (
                String(inv.proveedor || '').toLowerCase().includes(q) ||
                String(inv.numero_factura || '').toLowerCase().includes(q)
            );
        });
    }, [invoices, filter, searchTerm]);

    const stats = useMemo(() => {
        let totalDebt = 0;
        let totalPaid = 0;
        invoices.forEach(i => {
            const total = parseFloat(i.monto_total || 0);
            const paid = parseFloat(i.monto_abonado || 0);
            totalPaid += paid;
            totalDebt += Math.max(0, total - paid);
        });
        return { totalDebt, totalPaid, count: invoices.length };
    }, [invoices]);

    const columns = useMemo(() => [
        {
            key: 'proveedor',
            label: 'Proveedor',
            render: (inv) => (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 700, color: '#f8fafc' }}>
                    <FaStore color="#60a5fa" /> {inv.proveedor || '—'}
                </div>
            )
        },
        {
            key: 'numero_factura',
            label: 'N° Factura',
            render: (inv) => <Tabular style={{ color: '#a5b4fc', fontWeight: 700 }}>#{inv.numero_factura || 'S/N'}</Tabular>
        },
        {
            key: 'fecha_vencimiento',
            label: 'Vencimiento',
            render: (inv) => <Tabular>{formatDateManagua(inv.fecha_vencimiento)}</Tabular>
        },
        {
            key: 'monto_total',
            label: 'Total',
            align: 'right',
            render: (inv) => <Tabular>{fmt(inv.monto_total)}</Tabular>
        },
        {
            key: 'balance',
            label: 'Saldo Pendiente',
            align: 'right',
            render: (inv) => {
                const balance = Math.max(0, parseFloat(inv.monto_total || 0) - parseFloat(inv.monto_abonado || 0));
                return (
                    <Tabular style={{ fontWeight: 800, color: balance > 0.1 ? '#f87171' : '#34d399' }}>
                        {fmt(balance)}
                    </Tabular>
                );
            }
        },
        {
            key: 'status',
            label: 'Estado',
            render: (inv) => {
                const balance = parseFloat(inv.monto_total || 0) - parseFloat(inv.monto_abonado || 0);
                const isPaid = balance < 0.1;
                return <Badge $variant={isPaid ? 'success' : 'warning'}>{isPaid ? 'Pagada' : 'Pendiente'}</Badge>;
            }
        },
        {
            key: 'actions',
            label: 'Acciones',
            align: 'right',
            render: (inv) => {
                const balance = parseFloat(inv.monto_total || 0) - parseFloat(inv.monto_abonado || 0);
                return (
                    <div style={{ display: 'inline-flex', gap: '0.4rem' }}>
                        {balance > 0.1 && (
                            <Button
                                size="sm"
                                variant="primary"
                                icon={<FaMoneyBillWave />}
                                onClick={() => { setSelectedInvoice(inv); setPayData({ amount: balance.toFixed(2), reference: '' }); setShowPayModal(true); }}
                            >
                                Abonar
                            </Button>
                        )}
                        <Button size="sm" variant="danger" icon={<FaTrashAlt />} onClick={() => setConfirmDeleteInv(inv)} />
                    </div>
                );
            }
        }
    ], [fmt]);

    return (
        <div className="page-container" style={{ padding: 'clamp(0.75rem, 2.2vw, 2rem)', paddingBottom: '5.5rem', maxWidth: '1400px', margin: '0 auto' }}>
            {/* Header */}
            <Card style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
                <div>
                    <h1 style={{ fontSize: 'clamp(1.35rem, 3vw, 1.9rem)', margin: 0, color: '#f8fafc', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                        <FaFileInvoiceDollar color="#3b82f6" /> Cuentas por Pagar
                    </h1>
                    <p style={{ margin: '0.2rem 0 0', color: '#94a3b8', fontSize: '0.86rem' }}>
                        Gestión de facturas de proveedores y abonos
                    </p>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <Button size="sm" variant="ghost" icon={<FaArrowLeft />} onClick={() => navigate('/')}>Volver</Button>
                    <Button size="sm" variant="secondary" icon={<FaUserPlus />} onClick={() => setShowProviderModal(true)}>Proveedor</Button>
                    <Button size="sm" variant="primary" icon={<FaPlus />} onClick={() => setShowCreateModal(true)}>Nueva Factura</Button>
                </div>
            </Card>

            {/* KPIs */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginBottom: '1.25rem' }}>
                <KpiCard label="Deuda Total Pendiente" value={fmt(stats.totalDebt)} icon={<FaMoneyBillWave />} color="#fbbf24" valueColor="#f87171" border="rgba(245,158,11,0.3)" />
                <KpiCard label="Total Abonado" value={fmt(stats.totalPaid)} icon={<FaCheckCircle />} color="#34d399" valueColor="#34d399" border="rgba(16,185,129,0.3)" />
                <KpiCard label="Facturas Registradas" value={stats.count} icon={<FaClock />} color="#60a5fa" />
            </div>

            {/* Filters */}
            <Card style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.25rem' }}>
                <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                    {['PENDIENTE', 'PAGADA', 'TODAS'].map(tab => (
                        <Button key={tab} size="sm" variant={filter === tab ? 'primary' : 'ghost'} onClick={() => setFilter(tab)}>
                            {tab === 'PENDIENTE' ? 'Pendientes' : tab === 'PAGADA' ? 'Pagadas' : 'Todas'}
                        </Button>
                    ))}
                </div>
                <div style={{ position: 'relative', flex: '1 1 240px', maxWidth: '360px' }}>
                    <FaSearch style={{ position: 'absolute', left: '0.9rem', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
                    <Input placeholder="Buscar por proveedor o N° factura..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} style={{ paddingLeft: '2.5rem' }} />
                </div>
            </Card>

            {/* Table / Cards */}
            {loading ? (
                <SkeletonLoader variant="table" rows={5} />
            ) : (
                <ResponsiveTable
                    columns={columns}
                    data={filtered}
                    keyExtractor={(inv) => inv.id}
                    emptyTitle="No hay facturas en esta categoría."
                />
            )}

            {/* Create Provider Modal */}
            <Modal isOpen={showProviderModal} onClose={() => setShowProviderModal(false)} title="Nuevo Proveedor">
                <form onSubmit={handleCreateProvider} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                    <Input required placeholder="Nombre de la empresa *" value={provData.nombre} onChange={e => setProvData({ ...provData, nombre: e.target.value })} />
                    <Input placeholder="Contacto principal" value={provData.contacto} onChange={e => setProvData({ ...provData, contacto: e.target.value })} />
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                        <Input placeholder="Teléfono" value={provData.telefono} onChange={e => setProvData({ ...provData, telefono: e.target.value })} />
                        <Input placeholder="Email" value={provData.email} onChange={e => setProvData({ ...provData, email: e.target.value })} />
                    </div>
                    <Input placeholder="Dirección" value={provData.direccion} onChange={e => setProvData({ ...provData, direccion: e.target.value })} />
                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.6rem', marginTop: '0.5rem' }}>
                        <Button type="button" variant="ghost" onClick={() => setShowProviderModal(false)}>Cancelar</Button>
                        <Button type="submit" variant="primary" loading={submitting}>Guardar Proveedor</Button>
                    </div>
                </form>
            </Modal>

            {/* Create Invoice Modal */}
            <Modal isOpen={showCreateModal} onClose={() => setShowCreateModal(false)} title="Registrar Factura de Proveedor">
                <form onSubmit={handleCreateInvoice} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                    <Select required value={formData.proveedor} onChange={e => setFormData({ ...formData, proveedor: e.target.value })}>
                        <option value="">Seleccione un proveedor...</option>
                        {providers.map(p => <option key={p.id} value={p.id}>{p.nombre || p.name}</option>)}
                    </Select>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                        <Input required placeholder="N° Factura *" value={formData.numero_factura} onChange={e => setFormData({ ...formData, numero_factura: e.target.value })} />
                        <Input type="number" step="0.01" required placeholder="Monto Total (C$) *" value={formData.monto_total} onChange={e => setFormData({ ...formData, monto_total: e.target.value })} />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                        <Input type="date" required value={formData.fecha_emision} onChange={e => setFormData({ ...formData, fecha_emision: e.target.value })} />
                        <Input type="date" required value={formData.fecha_vencimiento} onChange={e => setFormData({ ...formData, fecha_vencimiento: e.target.value })} />
                    </div>
                    <Input as="textarea" rows={2} placeholder="Notas u observaciones..." value={formData.notas} onChange={e => setFormData({ ...formData, notas: e.target.value })} style={{ minHeight: '72px' }} />
                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.6rem', marginTop: '0.5rem' }}>
                        <Button type="button" variant="ghost" onClick={() => setShowCreateModal(false)}>Cancelar</Button>
                        <Button type="submit" variant="primary" loading={submitting}>Registrar Factura</Button>
                    </div>
                </form>
            </Modal>

            {/* Pay Modal */}
            <Modal isOpen={showPayModal} onClose={() => setShowPayModal(false)} title={`Registrar Abono — Factura #${selectedInvoice?.numero_factura || ''}`}>
                <form onSubmit={handlePay} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                    <Input autoFocus type="number" step="0.01" required placeholder="Monto a pagar (C$) *" value={payData.amount} onChange={e => setPayData({ ...payData, amount: e.target.value })} />
                    <Input placeholder="Referencia (Banco, Cheque, Comprobante...)" value={payData.reference} onChange={e => setPayData({ ...payData, reference: e.target.value })} />
                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.6rem', marginTop: '0.5rem' }}>
                        <Button type="button" variant="ghost" onClick={() => setShowPayModal(false)}>Cancelar</Button>
                        <Button type="submit" variant="success" loading={submitting} icon={<FaMoneyBillWave />}>Confirmar Pago</Button>
                    </div>
                </form>
            </Modal>

            {/* Confirm Delete Modal */}
            <Modal
                isOpen={!!confirmDeleteInv}
                onClose={() => setConfirmDeleteInv(null)}
                title="Eliminar Factura"
                footer={
                    <>
                        <Button variant="ghost" onClick={() => setConfirmDeleteInv(null)}>Cancelar</Button>
                        <Button variant="danger" loading={submitting} icon={<FaTrashAlt />} onClick={confirmDeleteAction}>Eliminar</Button>
                    </>
                }
            >
                <p style={{ margin: 0, color: '#cbd5e1' }}>
                    ¿Seguro que deseas eliminar la factura <strong>#{confirmDeleteInv?.numero_factura}</strong> de <strong>{confirmDeleteInv?.proveedor}</strong>?
                </p>
            </Modal>
        </div>
    );
};

export default Invoices;
