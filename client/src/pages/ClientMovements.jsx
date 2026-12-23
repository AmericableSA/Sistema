import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
    FaBroadcastTower, FaEdit, FaMapMarkerAlt, FaCut, FaBalanceScale,
    FaWrench, FaPlug, FaSearch, FaBell, FaFileExcel, FaClipboardList,
    FaHistory, FaBoxes, FaTrash, FaSave, FaArrowLeft, FaCheckCircle,
    FaClock, FaListUl
} from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import HistoryModal from '../components/HistoryModal';
import WebNotificationsModal from '../components/WebNotificationsModal';
import MaterialsModal from '../components/MaterialsModal';
import {
    Card, Button, Badge, Input, Select, Modal, SkeletonLoader, ResponsiveTable, Tabular, EmptyState
} from '../components/ui';
import { useToast } from '../components/ui/ToastContext';

const STATUS_VARIANTS = {
    PENDING: { label: 'Pendiente', variant: 'warning' },
    PENDIENTE: { label: 'Pendiente', variant: 'warning' },
    IN_PROGRESS: { label: 'En Proceso', variant: 'primary' },
    COMPLETED: { label: 'Finalizada', variant: 'success' },
    FINALIZADO: { label: 'Finalizado', variant: 'success' },
    CANCELLED: { label: 'Cancelada', variant: 'danger' },
    ATENDIDO: { label: 'Atendido', variant: 'purple' }
};

const ACTION_TILES = [
    { action: 'INSTALLATION', icon: <FaBroadcastTower />, label: 'Nueva Instalación', desc: 'Crear orden de instalación', color: '#3b82f6' },
    { action: 'CHANGE_NAME', icon: <FaEdit />, label: 'Cambio de Nombre', desc: 'Corregir titular del contrato', color: '#8b5cf6' },
    { action: 'CHANGE_ADDRESS', icon: <FaMapMarkerAlt />, label: 'Cambio de Dirección', desc: 'Traslado del servicio', color: '#06b6d4' },
    { action: 'DISCONNECT_REQ', icon: <FaCut />, label: 'Baja Voluntaria', desc: 'Cliente solicita desconexión', color: '#ef4444' },
    { action: 'DISCONNECT_MORA', icon: <FaBalanceScale />, label: 'Corte por Mora', desc: 'Suspensión por falta de pago', color: '#f59e0b' },
    { action: 'REPAIR', icon: <FaWrench />, label: 'Reportar Avería', desc: 'Crear orden de reparación', color: '#eab308' },
    { action: 'RECONNECT', icon: <FaPlug />, label: 'Reconexión', desc: 'Restablecer servicio cortado', color: '#10b981' }
];

const ClientMovements = () => {
    const { user } = useAuth();
    const toast = useToast();

    const [viewMode, setViewMode] = useState('SEARCH'); // 'SEARCH' | 'PENDING' | 'COMPLETED' | 'LIST'
    const [clients, setClients] = useState([]);
    const [loading, setLoading] = useState(false);

    const [search, setSearch] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState('');
    const [letterFilter, setLetterFilter] = useState('');

    const [selectedClient, setSelectedClient] = useState(null);
    const [selectedAction, setSelectedAction] = useState('');
    const [formValue, setFormValue] = useState('');
    const [formReason, setFormReason] = useState('');
    const [actionLoading, setActionLoading] = useState(false);

    const [orders, setOrders] = useState([]);
    const [techs, setTechs] = useState([]);
    const [loadingOrders, setLoadingOrders] = useState(false);
    const [pendingChanges, setPendingChanges] = useState({});
    const [savingOrderId, setSavingOrderId] = useState(null);

    const [dailyOrders, setDailyOrders] = useState([]);
    const [loadingDaily, setLoadingDaily] = useState(false);
    const [exporting, setExporting] = useState(false);
    const [startDate, setStartDate] = useState(new Date().toLocaleDateString('sv-SE', { timeZone: 'America/Managua' }));
    const [endDate, setEndDate] = useState(new Date().toLocaleDateString('sv-SE', { timeZone: 'America/Managua' }));

    const [showHistory, setShowHistory] = useState(false);
    const [showNotifications, setShowNotifications] = useState(false);
    const [notificationCount, setNotificationCount] = useState(0);
    const [showMaterialsModal, setShowMaterialsModal] = useState(false);
    const [selectedOrderForMaterials, setSelectedOrderForMaterials] = useState(null);
    const [confirmDeleteOrder, setConfirmDeleteOrder] = useState(null);
    const [deletingOrder, setDeletingOrder] = useState(false);

    const authHeaders = useCallback(() => {
        const token = localStorage.getItem('token');
        return token ? { Authorization: `Bearer ${token}` } : {};
    }, []);

    useEffect(() => {
        const timer = setTimeout(() => setDebouncedSearch(search), 400);
        return () => clearTimeout(timer);
    }, [search]);

    useEffect(() => {
        const fetchClients = async () => {
            setLoading(true);
            try {
                const params = new URLSearchParams({ page: '1', limit: '50', search: debouncedSearch, start_letter: letterFilter, status: 'all' });
                const res = await fetch(`/api/clients?${params.toString()}`, { cache: 'no-store', headers: authHeaders() });
                const data = await res.json();
                setClients(Array.isArray(data.clients) ? data.clients : []);
            } catch {
                setClients([]);
            } finally {
                setLoading(false);
            }
        };
        fetchClients();
    }, [debouncedSearch, letterFilter, authHeaders]);

    useEffect(() => {
        const checkNotifs = async () => {
            try {
                const [resA, resC] = await Promise.all([
                    fetch('/api/notifications/averias?status=Pendiente', { headers: authHeaders() }),
                    fetch('/api/notifications/contactos?status=pending', { headers: authHeaders() })
                ]);
                const dataA = resA.ok ? await resA.json() : [];
                const dataC = resC.ok ? await resC.json() : [];
                setNotificationCount((Array.isArray(dataA) ? dataA.length : 0) + (Array.isArray(dataC) ? dataC.length : 0));
            } catch {}
        };
        checkNotifs();
    }, [authHeaders]);

    const fetchOrders = useCallback(async (clientId) => {
        setLoadingOrders(true);
        try {
            const res = await fetch(`/api/clients/${clientId}/orders`, { headers: authHeaders() });
            const data = await res.json();
            setOrders(Array.isArray(data) ? data : []);
        } catch {
            toast.error('Error cargando órdenes del cliente.');
        } finally {
            setLoadingOrders(false);
        }
    }, [authHeaders, toast]);

    const fetchTechs = useCallback(async () => {
        if (techs.length > 0) return;
        try {
            const res = await fetch('/api/clients/technicians/list', { headers: authHeaders() });
            const data = await res.json();
            setTechs(Array.isArray(data) ? data : []);
        } catch {}
    }, [techs.length, authHeaders]);

    const handleSelectClient = (client) => {
        setSelectedClient(client);
        setSelectedAction('');
        setFormValue('');
        setFormReason('');
        setPendingChanges({});
        fetchOrders(client.id);
        fetchTechs();
    };

    const handleOrderFieldChange = (orderId, field, value) => {
        if (field === 'status' && value === 'COMPLETED') {
            const order = orders.find(o => o.id === orderId);
            const techId = (pendingChanges[orderId]?.assigned_tech_id) ?? order?.assigned_tech_id;
            if (!techId) {
                toast.warning('Debe asignar un técnico antes de finalizar la orden.');
                return;
            }
        }
        setOrders(prev => prev.map(o => (o.id === orderId ? { ...o, [field]: value } : o)));
        setPendingChanges(prev => ({
            ...prev,
            [orderId]: { ...(prev[orderId] || {}), [field]: value }
        }));
    };

    const handleSaveOrder = async (orderId) => {
        const changes = pendingChanges[orderId];
        if (!changes || savingOrderId) return;
        const order = orders.find(o => o.id === orderId);
        setSavingOrderId(orderId);
        try {
            const res = await fetch(`/api/clients/orders/${orderId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json', ...authHeaders() },
                body: JSON.stringify({ ...order, ...changes, notes: changes.technician_notes ?? order.technician_notes })
            });
            if (!res.ok) throw new Error('Error guardando orden');
            setPendingChanges(prev => {
                const next = { ...prev };
                delete next[orderId];
                return next;
            });
            const finalStatus = changes.status ?? order.status;
            toast.success(finalStatus === 'COMPLETED' ? 'Orden finalizada correctamente.' : 'Cambios guardados.');
        } catch {
            toast.error('No se pudieron guardar los cambios.');
        } finally {
            setSavingOrderId(null);
        }
    };

    const handleSubmitMovement = async (e) => {
        e.preventDefault();
        if (!selectedAction || !selectedClient || actionLoading) return;
        setActionLoading(true);
        try {
            const res = await fetch('/api/clients/movements', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', ...authHeaders() },
                body: JSON.stringify({
                    client_id: selectedClient.id,
                    type: selectedAction,
                    new_value: formValue,
                    reason: formReason,
                    user_id: user?.id || 1
                })
            });
            const data = await res.json();
            if (res.ok) {
                toast.success('Trámite registrado exitosamente.');
                setSelectedAction('');
                setFormValue('');
                setFormReason('');
                fetchOrders(selectedClient.id);
            } else {
                toast.error(data.msg || 'Error al guardar trámite.');
            }
        } catch {
            toast.error('Error de conexión al guardar trámite.');
        } finally {
            setActionLoading(false);
        }
    };

    const fetchDailyOrders = useCallback(async () => {
        setLoadingDaily(true);
        try {
            let url = '/api/reports/orders?list=true';
            if (viewMode === 'PENDING') url += '&status=PENDING';
            else if (viewMode === 'COMPLETED') url += '&status=COMPLETED';
            else url += '&status=ALL';
            if (startDate && endDate) url += `&startDate=${startDate}&endDate=${endDate}`;
            const res = await fetch(url, { headers: authHeaders() });
            const data = await res.json();
            setDailyOrders(Array.isArray(data) ? data : []);
        } catch {
            toast.error('Error cargando órdenes del periodo.');
        } finally {
            setLoadingDaily(false);
        }
    }, [viewMode, startDate, endDate, authHeaders, toast]);

    useEffect(() => {
        if (viewMode !== 'SEARCH') fetchDailyOrders();
    }, [viewMode, fetchDailyOrders]);

    const confirmDeleteAction = async () => {
        if (!confirmDeleteOrder || deletingOrder) return;
        setDeletingOrder(true);
        try {
            const res = await fetch(`/api/clients/orders/${confirmDeleteOrder}`, {
                method: 'DELETE',
                headers: authHeaders()
            });
            if (!res.ok) throw new Error('Error eliminando');
            toast.success('Orden eliminada correctamente.');
            setConfirmDeleteOrder(null);
            if (selectedClient) fetchOrders(selectedClient.id);
            if (viewMode !== 'SEARCH') fetchDailyOrders();
        } catch {
            toast.error('No se pudo eliminar la orden.');
        } finally {
            setDeletingOrder(false);
        }
    };

    const handleExportExcel = async () => {
        if (exporting) return;
        setExporting(true);
        try {
            const res = await fetch(`/api/reports/orders/export?startDate=${startDate}&endDate=${endDate}`, { headers: authHeaders() });
            if (!res.ok) throw new Error('Error exportando');
            const blob = await res.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `Ordenes_Servicio_${startDate}.xlsx`;
            document.body.appendChild(a);
            a.click();
            a.remove();
            window.URL.revokeObjectURL(url);
            toast.success('Reporte Excel descargado.');
        } catch {
            toast.error('Error al exportar a Excel.');
        } finally {
            setExporting(false);
        }
    };

    const dailyColumns = useMemo(() => [
        {
            key: 'created_at',
            label: 'Fecha',
            render: (o) => <Tabular>{o.created_at ? new Date(o.created_at).toLocaleDateString('es-NI', { timeZone: 'America/Managua' }) : '—'}</Tabular>
        },
        {
            key: 'type',
            label: 'Tipo',
            render: (o) => <Badge $variant="primary">{o.type}</Badge>
        },
        {
            key: 'client_name',
            label: 'Cliente',
            render: (o) => (
                <div>
                    <div style={{ fontWeight: 700, color: '#f8fafc' }}>{o.client_name || 'N/A'}</div>
                    <div className="tabular-nums" style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{o.contract_number ? `#${o.contract_number}` : o.address_street || ''}</div>
                </div>
            )
        },
        {
            key: 'description',
            label: 'Detalle',
            render: (o) => <span style={{ fontSize: '0.82rem' }}>{o.description || '—'}</span>
        },
        {
            key: 'status',
            label: 'Estado',
            render: (o) => {
                const st = STATUS_VARIANTS[o.status] || { label: o.status || 'Registrado', variant: 'muted' };
                return <Badge $variant={st.variant}>{st.label}</Badge>;
            }
        },
        {
            key: 'actions',
            label: 'Acción',
            align: 'right',
            render: (o) => (
                !String(o.id).startsWith('WEB-') && !String(o.id).startsWith('LOG-') ? (
                    <Button size="sm" variant="danger" icon={<FaTrash />} onClick={() => setConfirmDeleteOrder(o.id)} />
                ) : '—'
            )
        }
    ], []);

    return (
        <div className="page-container" style={{ padding: 'clamp(0.75rem, 2.2vw, 2rem)', paddingBottom: '5.5rem', maxWidth: '1400px', margin: '0 auto' }}>
            {/* Header */}
            <Card style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
                <div>
                    <h1 style={{ fontSize: 'clamp(1.35rem, 3vw, 1.9rem)', margin: 0, color: '#f8fafc', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                        <FaClipboardList color="#06b6d4" /> Trámites y Órdenes de Servicio
                    </h1>
                    <p style={{ margin: '0.2rem 0 0', color: '#94a3b8', fontSize: '0.86rem' }}>
                        Instalaciones, traslados, averías, reconexiones y control técnico
                    </p>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <Button size="sm" variant={viewMode === 'SEARCH' ? 'primary' : 'ghost'} icon={<FaSearch />} onClick={() => { setViewMode('SEARCH'); setSelectedClient(null); }}>
                        Buscar Cliente
                    </Button>
                    <Button size="sm" variant={viewMode === 'PENDING' ? 'primary' : 'ghost'} icon={<FaClock />} onClick={() => setViewMode('PENDING')}>
                        Pendientes
                    </Button>
                    <Button size="sm" variant={viewMode === 'COMPLETED' ? 'primary' : 'ghost'} icon={<FaCheckCircle />} onClick={() => setViewMode('COMPLETED')}>
                        Finalizadas
                    </Button>
                    <Button size="sm" variant={viewMode === 'LIST' ? 'primary' : 'ghost'} icon={<FaListUl />} onClick={() => setViewMode('LIST')}>
                        Todas
                    </Button>
                    <Button size="sm" variant="ghost" icon={<FaBell />} onClick={() => setShowNotifications(true)}>
                        Web {notificationCount > 0 ? `(${notificationCount})` : ''}
                    </Button>
                </div>
            </Card>

            {/* VIEW: SEARCH CLIENT OR SELECTED CLIENT */}
            {viewMode === 'SEARCH' && !selectedClient && (
                <>
                    <Card style={{ marginBottom: '1.25rem' }}>
                        <div style={{ position: 'relative', marginBottom: '0.9rem' }}>
                            <FaSearch style={{ position: 'absolute', left: '0.9rem', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
                            <Input
                                placeholder="Buscar cliente por nombre, cédula o contrato..."
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                                style={{ paddingLeft: '2.5rem' }}
                            />
                        </div>
                        <div style={{ display: 'flex', gap: '0.35rem', overflowX: 'auto', paddingBottom: '0.25rem' }}>
                            <Button size="sm" variant={letterFilter === '' ? 'primary' : 'ghost'} onClick={() => setLetterFilter('')}>TODOS</Button>
                            {'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(ch => (
                                <Button key={ch} size="sm" variant={letterFilter === ch ? 'primary' : 'ghost'} onClick={() => setLetterFilter(ch)} style={{ minWidth: '34px', padding: '0.3rem 0.45rem' }}>
                                    {ch}
                                </Button>
                            ))}
                        </div>
                    </Card>

                    {loading ? (
                        <SkeletonLoader variant="table" rows={5} />
                    ) : clients.length === 0 ? (
                        <Card><EmptyState title="No se encontraron clientes" description="Intenta con otro nombre o número de contrato." /></Card>
                    ) : (
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
                            {clients.map(c => (
                                <Card key={c.id} $interactive onClick={() => handleSelectClient(c)} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem' }}>
                                        <strong style={{ color: '#f8fafc', fontSize: '1rem' }}>{c.full_name}</strong>
                                        <Badge $variant={c.status === 'active' ? 'success' : 'danger'}>{c.status === 'active' ? 'Activo' : c.status}</Badge>
                                    </div>
                                    <Tabular style={{ color: '#60a5fa', fontSize: '0.82rem', fontWeight: 700 }}>Contrato: {c.contract_number || '—'}</Tabular>
                                    <div style={{ color: '#94a3b8', fontSize: '0.8rem' }}>{c.address_street || 'Sin dirección'}</div>
                                </Card>
                            ))}
                        </div>
                    )}
                </>
            )}

            {/* SELECTED CLIENT: ACTIONS + ORDERS */}
            {viewMode === 'SEARCH' && selectedClient && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    <Card style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <Button size="sm" variant="ghost" icon={<FaArrowLeft />} onClick={() => setSelectedClient(null)}>Volver</Button>
                            <div>
                                <h2 style={{ margin: 0, fontSize: '1.15rem', color: '#f8fafc' }}>{selectedClient.full_name}</h2>
                                <Tabular style={{ fontSize: '0.82rem', color: '#60a5fa' }}>Contrato #{selectedClient.contract_number}</Tabular>
                            </div>
                        </div>
                        <Button size="sm" variant="ghost" icon={<FaHistory />} onClick={() => setShowHistory(true)}>Historial</Button>
                    </Card>

                    {/* Action Tiles */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(195px, 1fr))', gap: '0.75rem' }}>
                        {ACTION_TILES.map(t => (
                            <Card
                                key={t.action}
                                $interactive
                                $border={selectedAction === t.action ? t.color : undefined}
                                onClick={() => { setSelectedAction(t.action); setFormValue(''); setFormReason(''); }}
                                style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}
                            >
                                <div style={{ color: t.color, fontSize: '1.35rem' }}>{t.icon}</div>
                                <strong style={{ color: '#f8fafc', fontSize: '0.92rem' }}>{t.label}</strong>
                                <span style={{ color: '#94a3b8', fontSize: '0.76rem' }}>{t.desc}</span>
                            </Card>
                        ))}
                    </div>

                    {/* Selected Action Form */}
                    {selectedAction && (
                        <Card>
                            <form onSubmit={handleSubmitMovement} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                                <h3 style={{ margin: 0, color: '#f8fafc', fontSize: '1rem' }}>
                                    {ACTION_TILES.find(t => t.action === selectedAction)?.label}
                                </h3>
                                {(selectedAction === 'CHANGE_NAME' || selectedAction === 'CHANGE_ADDRESS') && (
                                    <Input
                                        placeholder={selectedAction === 'CHANGE_NAME' ? 'Nuevo nombre completo...' : 'Nueva dirección...'}
                                        value={formValue}
                                        onChange={e => setFormValue(e.target.value)}
                                        required
                                    />
                                )}
                                <Input
                                    placeholder="Motivo o detalles técnicos del trámite..."
                                    value={formReason}
                                    onChange={e => setFormReason(e.target.value)}
                                    required
                                />
                                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.6rem' }}>
                                    <Button type="button" variant="ghost" onClick={() => setSelectedAction('')}>Cancelar</Button>
                                    <Button type="submit" variant="primary" loading={actionLoading} icon={<FaSave />}>Registrar Trámite</Button>
                                </div>
                            </form>
                        </Card>
                    )}

                    {/* Client Service Orders */}
                    <Card>
                        <h3 style={{ margin: '0 0 1rem', fontSize: '1rem', color: '#f8fafc' }}>Órdenes de Servicio del Cliente</h3>
                        {loadingOrders ? (
                            <SkeletonLoader variant="table" rows={3} />
                        ) : orders.length === 0 ? (
                            <EmptyState title="Sin órdenes registradas" />
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                                {orders.map(o => {
                                    const hasPending = !!pendingChanges[o.id];
                                    const st = STATUS_VARIANTS[o.status] || { label: o.status, variant: 'muted' };
                                    return (
                                        <Card key={o.id} $padding="1rem" $border={hasPending ? 'rgba(59,130,246,0.5)' : undefined}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                    <Badge $variant="primary">{o.type}</Badge>
                                                    <Badge $variant={st.variant}>{st.label}</Badge>
                                                    <Tabular style={{ fontSize: '0.78rem', color: '#94a3b8' }}>#{o.id}</Tabular>
                                                </div>
                                                <div style={{ display: 'flex', gap: '0.4rem' }}>
                                                    <Button size="sm" variant="ghost" icon={<FaBoxes />} onClick={() => { setSelectedOrderForMaterials(o); setShowMaterialsModal(true); }}>Materiales</Button>
                                                    <Button size="sm" variant="danger" icon={<FaTrash />} onClick={() => setConfirmDeleteOrder(o.id)} />
                                                </div>
                                            </div>
                                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.65rem' }}>
                                                <Select value={o.assigned_tech_id || ''} onChange={e => handleOrderFieldChange(o.id, 'assigned_tech_id', e.target.value)}>
                                                    <option value="">Sin técnico asignado</option>
                                                    {techs.map(t => <option key={t.id} value={t.id}>{t.full_name || t.username}</option>)}
                                                </Select>
                                                <Select value={o.status || 'PENDING'} onChange={e => handleOrderFieldChange(o.id, 'status', e.target.value)}>
                                                    <option value="PENDING">Pendiente</option>
                                                    <option value="IN_PROGRESS">En Proceso</option>
                                                    <option value="COMPLETED">Finalizada</option>
                                                    <option value="CANCELLED">Cancelada</option>
                                                </Select>
                                                <Input
                                                    placeholder="Notas técnicas..."
                                                    value={o.technician_notes || ''}
                                                    onChange={e => handleOrderFieldChange(o.id, 'technician_notes', e.target.value)}
                                                />
                                            </div>
                                            {hasPending && (
                                                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '0.75rem' }}>
                                                    <Button size="sm" variant="success" loading={savingOrderId === o.id} icon={<FaSave />} onClick={() => handleSaveOrder(o.id)}>
                                                        Guardar Cambios
                                                    </Button>
                                                </div>
                                            )}
                                        </Card>
                                    );
                                })}
                            </div>
                        )}
                    </Card>
                </div>
            )}

            {/* VIEW: DAILY ORDERS LIST */}
            {viewMode !== 'SEARCH' && (
                <>
                    <Card style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.25rem' }}>
                        <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', alignItems: 'center' }}>
                            <Input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} style={{ width: 'auto' }} />
                            <Input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} style={{ width: 'auto' }} />
                        </div>
                        <Button size="sm" variant="success" loading={exporting} icon={<FaFileExcel />} onClick={handleExportExcel}>
                            Exportar Excel
                        </Button>
                    </Card>

                    {loadingDaily ? (
                        <SkeletonLoader variant="table" rows={5} />
                    ) : (
                        <ResponsiveTable
                            columns={dailyColumns}
                            data={dailyOrders}
                            keyExtractor={(o, i) => `${o.id}-${i}`}
                            emptyTitle="No hay órdenes en este periodo."
                        />
                    )}
                </>
            )}

            {/* Modals */}
            {showHistory && selectedClient && <HistoryModal client={selectedClient} onClose={() => setShowHistory(false)} />}
            {showNotifications && <WebNotificationsModal onClose={() => setShowNotifications(false)} />}
            {showMaterialsModal && selectedOrderForMaterials && (
                <MaterialsModal order={selectedOrderForMaterials} onClose={() => { setShowMaterialsModal(false); setSelectedOrderForMaterials(null); }} />
            )}

            <Modal
                isOpen={!!confirmDeleteOrder}
                onClose={() => setConfirmDeleteOrder(null)}
                title="Eliminar Orden de Servicio"
                footer={
                    <>
                        <Button variant="ghost" onClick={() => setConfirmDeleteOrder(null)}>Cancelar</Button>
                        <Button variant="danger" loading={deletingOrder} icon={<FaTrash />} onClick={confirmDeleteAction}>Eliminar</Button>
                    </>
                }
            >
                <p style={{ margin: 0, color: '#cbd5e1' }}>
                    ¿Seguro que deseas eliminar la orden <strong>#{confirmDeleteOrder}</strong>? Esta acción no se puede deshacer.
                </p>
            </Modal>
        </div>
    );
};

export default ClientMovements;
