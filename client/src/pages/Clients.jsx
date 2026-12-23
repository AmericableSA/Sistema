import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
    FaFileExcel, FaCity, FaUpload, FaMapMarkedAlt, FaHistory, FaPlus,
    FaSearch, FaEdit, FaTrash, FaFileInvoiceDollar, FaChevronLeft,
    FaChevronRight, FaUsers
} from 'react-icons/fa';
import ClientModal from '../components/ClientModal';
import HistoryModal from '../components/HistoryModal';
import ZoneModal from '../components/ZoneModal';
import BulkUploadModal from '../components/BulkUploadModal';
import CityManagerModal from '../components/CityManagerModal';
import eventBus from '../utils/eventBus';
import { useAuth } from '../context/AuthContext';
import {
    Card, Button, Badge, Input, Select, Modal, SkeletonLoader, ResponsiveTable, Tabular
} from '../components/ui';
import { useToast } from '../components/ui/ToastContext';

const STATUS_META = {
    active: { label: 'Activo', variant: 'success' },
    suspended: { label: 'Cortado', variant: 'danger' },
    disconnected_by_request: { label: 'Desc. Solicitud', variant: 'purple' },
    promotions: { label: 'Promoción', variant: 'purple' },
    courtesy: { label: 'Cortesía', variant: 'primary' },
    provider: { label: 'Proveedor', variant: 'warning' },
    office: { label: 'Oficina', variant: 'primary' }
};

const Clients = () => {
    const toast = useToast();
    const { user } = useAuth();

    const [clients, setClients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [exporting, setExporting] = useState(false);
    const [deleting, setDeleting] = useState(false);

    const [showModal, setShowModal] = useState(false);
    const [showHistory, setShowHistory] = useState(false);
    const [initialHistoryTab, setInitialHistoryTab] = useState('logs');
    const [showZoneModal, setShowZoneModal] = useState(false);
    const [showUploadModal, setShowUploadModal] = useState(false);
    const [showCityModal, setShowCityModal] = useState(false);
    const [selectedClient, setSelectedClient] = useState(null);
    const [confirmDelete, setConfirmDelete] = useState({ show: false, client: null });

    const [search, setSearch] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState('');
    const [letterFilter, setLetterFilter] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [collectorFilter, setCollectorFilter] = useState('');
    const [collectors, setCollectors] = useState([]);

    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage] = useState(30);
    const [totalPages, setTotalPages] = useState(1);
    const [totalClients, setTotalClients] = useState(0);

    const authHeaders = useCallback(() => {
        const token = localStorage.getItem('token');
        return token ? { Authorization: `Bearer ${token}` } : {};
    }, []);

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(search);
            setCurrentPage(1);
        }, 400);
        return () => clearTimeout(timer);
    }, [search]);

    useEffect(() => {
        fetch('/api/users', { headers: authHeaders() })
            .then(res => (res.ok ? res.json() : []))
            .then(data => setCollectors(Array.isArray(data) ? data : []))
            .catch(() => setCollectors([]));
    }, [authHeaders]);

    const fetchClients = useCallback(async (page = 1) => {
        setLoading(true);
        try {
            const params = new URLSearchParams({
                page: String(page),
                limit: String(itemsPerPage),
                search: debouncedSearch,
                start_letter: letterFilter,
                status: statusFilter,
                collector_id: collectorFilter
            });

            const res = await fetch(`/api/clients?${params.toString()}`, {
                cache: 'no-store',
                headers: authHeaders()
            });
            if (!res.ok) throw new Error('Error en el servidor');
            const data = await res.json();

            if (data.clients) {
                setClients(data.clients);
                setTotalPages(data.totalPages || 1);
                setTotalClients(data.total || 0);
            } else {
                setClients(Array.isArray(data) ? data : []);
            }
        } catch (err) {
            console.error(err);
            toast.error('No se pudieron cargar los clientes.');
            setClients([]);
        } finally {
            setLoading(false);
        }
    }, [itemsPerPage, debouncedSearch, letterFilter, statusFilter, collectorFilter, authHeaders, toast]);

    useEffect(() => {
        fetchClients(currentPage);
    }, [currentPage, fetchClients]);

    useEffect(() => {
        const unsubscribe = eventBus.subscribe('GLOBAL_REFRESH', () => {
            fetchClients(currentPage);
        });
        return () => unsubscribe();
    }, [currentPage, fetchClients]);

    const handleExport = async () => {
        if (exporting) return;
        setExporting(true);
        try {
            const params = new URLSearchParams({
                search: debouncedSearch,
                start_letter: letterFilter,
                status: statusFilter,
                collector_id: collectorFilter
            });
            const res = await fetch(`${import.meta.env.VITE_API_URL || '/api'}/clients/export-xls?${params.toString()}`, {
                headers: authHeaders()
            });
            if (!res.ok) throw new Error('Error al generar reporte');

            const blob = await res.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'Reporte_Clientes.xlsx';
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
            toast.success('Reporte de clientes descargado.');
        } catch (error) {
            console.error(error);
            toast.error('No se pudo exportar el archivo Excel.');
        } finally {
            setExporting(false);
        }
    };

    const confirmDeleteAction = async () => {
        if (!confirmDelete.client || deleting) return;
        setDeleting(true);
        try {
            const res = await fetch(`/api/clients/${confirmDelete.client.id}`, {
                method: 'DELETE',
                headers: authHeaders()
            });
            if (!res.ok) throw new Error('Error eliminando cliente');
            toast.success('Cliente eliminado correctamente.');
            setConfirmDelete({ show: false, client: null });
            fetchClients(currentPage);
        } catch (err) {
            toast.error('No se pudo eliminar el cliente.');
        } finally {
            setDeleting(false);
        }
    };

    const columns = useMemo(() => [
        {
            key: 'full_name',
            label: 'Cliente',
            render: (c) => (
                <div>
                    <div style={{ fontWeight: 700, color: '#f8fafc' }}>{c.full_name}</div>
                    <div style={{ fontSize: '0.76rem', color: '#94a3b8' }}>{c.address_street || 'Sin dirección'}</div>
                </div>
            )
        },
        {
            key: 'contract_number',
            label: 'Contrato',
            render: (c) => <Tabular style={{ color: '#60a5fa', fontWeight: 700 }}>{c.contract_number || '—'}</Tabular>
        },
        {
            key: 'zone_name',
            label: 'Zona / Tel.',
            render: (c) => (
                <div>
                    <div>{c.zone_name || 'General'}</div>
                    <div className="tabular-nums" style={{ fontSize: '0.76rem', color: '#94a3b8' }}>{c.phone_primary || '—'}</div>
                </div>
            )
        },
        {
            key: 'last_paid_month',
            label: 'Vencimiento',
            render: (c) => (
                <Tabular>
                    {c.last_paid_month ? c.last_paid_month.split('T')[0].split('-').reverse().join('/') : '—'}
                </Tabular>
            )
        },
        {
            key: 'status',
            label: 'Estado',
            render: (c) => {
                const meta = STATUS_META[c.status] || { label: c.status || 'Otro', variant: 'muted' };
                return <Badge $variant={meta.variant}>{meta.label}</Badge>;
            }
        },
        {
            key: 'actions',
            label: 'Acciones',
            align: 'right',
            render: (c) => (
                <div style={{ display: 'inline-flex', gap: '0.35rem', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                    <Button
                        size="sm"
                        variant="ghost"
                        icon={<FaHistory />}
                        title="Historial"
                        onClick={() => { setSelectedClient(c); setInitialHistoryTab('logs'); setShowHistory(true); }}
                    />
                    <Button
                        size="sm"
                        variant="ghost"
                        icon={<FaFileInvoiceDollar />}
                        title="Facturas"
                        onClick={() => { setSelectedClient(c); setInitialHistoryTab('invoices'); setShowHistory(true); }}
                    />
                    <Button
                        size="sm"
                        variant="primary"
                        icon={<FaEdit />}
                        onClick={() => { setSelectedClient(c); setShowModal(true); }}
                    >
                        Editar
                    </Button>
                    <Button
                        size="sm"
                        variant="danger"
                        icon={<FaTrash />}
                        title="Eliminar"
                        onClick={() => setConfirmDelete({ show: true, client: c })}
                    />
                </div>
            )
        }
    ], []);

    const isViewActive = showModal || showHistory || showZoneModal || showUploadModal;

    return (
        <div className="page-container" style={{ padding: 'clamp(0.75rem, 2.2vw, 2rem)', paddingBottom: '5.5rem', maxWidth: '1440px', margin: '0 auto' }}>
            {/* Header */}
            <Card style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '1rem',
                marginBottom: '1.25rem'
            }}>
                <div>
                    <h1 style={{ fontSize: 'clamp(1.35rem, 3vw, 1.9rem)', margin: 0, color: '#f8fafc', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                        <FaUsers color="#3b82f6" /> Gestión de Clientes
                    </h1>
                    <p style={{ margin: '0.2rem 0 0', color: '#94a3b8', fontSize: '0.86rem' }}>
                        Base de datos de servicio ({totalClients} registros)
                    </p>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <Button size="sm" variant="success" loading={exporting} icon={<FaFileExcel />} onClick={handleExport}>
                        Excel
                    </Button>
                    <Button size="sm" variant="ghost" icon={<FaCity />} onClick={() => setShowCityModal(true)}>
                        Ciudades
                    </Button>
                    <Button size="sm" variant="ghost" icon={<FaMapMarkedAlt />} onClick={() => setShowZoneModal(true)}>
                        Zonas
                    </Button>
                    {user?.role === 'admin' && (
                        <Button size="sm" variant="ghost" icon={<FaUpload />} onClick={() => setShowUploadModal(true)}>
                            Carga Masiva
                        </Button>
                    )}
                    <Button size="sm" variant="ghost" icon={<FaHistory />} onClick={() => { setSelectedClient(null); setShowHistory(true); }}>
                        Historial
                    </Button>
                    <Button size="sm" variant="primary" icon={<FaPlus />} onClick={() => { setSelectedClient(null); setShowModal(true); }}>
                        Nuevo Cliente
                    </Button>
                </div>
            </Card>

            {/* Sub-Modals */}
            {showCityModal && <CityManagerModal onClose={() => setShowCityModal(false)} />}
            {showZoneModal && <ZoneModal onClose={() => setShowZoneModal(false)} />}
            {showModal && (
                <ClientModal
                    client={selectedClient}
                    onClose={() => setShowModal(false)}
                    onSave={() => {
                        setShowModal(false);
                        fetchClients(currentPage);
                        toast.success('Información del cliente guardada.');
                    }}
                />
            )}
            {showHistory && (
                <HistoryModal
                    client={selectedClient}
                    global={!selectedClient}
                    onClose={() => { setShowHistory(false); setInitialHistoryTab('logs'); }}
                    initialTab={initialHistoryTab}
                />
            )}
            {showUploadModal && (
                <BulkUploadModal
                    onClose={() => setShowUploadModal(false)}
                    onUpload={() => {
                        setShowUploadModal(false);
                        fetchClients(1);
                        toast.success('Clientes importados exitosamente.');
                    }}
                />
            )}

            <Modal
                isOpen={confirmDelete.show}
                onClose={() => setConfirmDelete({ show: false, client: null })}
                title="Confirmar Eliminación"
                footer={
                    <>
                        <Button variant="ghost" onClick={() => setConfirmDelete({ show: false, client: null })}>Cancelar</Button>
                        <Button variant="danger" loading={deleting} icon={<FaTrash />} onClick={confirmDeleteAction}>
                            Eliminar Cliente
                        </Button>
                    </>
                }
            >
                <p style={{ margin: 0, color: '#cbd5e1', fontSize: '0.92rem' }}>
                    ¿Seguro que deseas eliminar a <strong>{confirmDelete.client?.full_name}</strong>? Esta acción no se puede deshacer.
                </p>
            </Modal>

            {!isViewActive && (
                <>
                    {/* Search & Filters */}
                    <Card style={{ marginBottom: '1.25rem' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '0.75rem', marginBottom: '0.9rem' }}>
                            <div style={{ position: 'relative' }}>
                                <FaSearch style={{ position: 'absolute', left: '0.9rem', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
                                <Input
                                    type="text"
                                    placeholder="Buscar por nombre, cédula o contrato..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    style={{ paddingLeft: '2.5rem' }}
                                />
                            </div>
                            <Select value={collectorFilter} onChange={(e) => { setCollectorFilter(e.target.value); setCurrentPage(1); }}>
                                <option value="">Todos los colectores</option>
                                {collectors.map(c => <option key={c.id} value={c.id}>{c.full_name || c.username} (@{c.username})</option>)}
                            </Select>
                            <Select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}>
                                <option value="all">Todos los estados</option>
                                <option value="up_to_date">Al Día</option>
                                <option value="in_arrears">En Mora</option>
                                <option value="active">Activos (Todos)</option>
                                <option value="suspended">Cortado por mora</option>
                                <option value="disconnected_by_request">Desconexión a solicitud</option>
                                <option value="promotions">Promociones</option>
                                <option value="courtesy">Cortesía</option>
                                <option value="provider">Proveedor</option>
                            </Select>
                        </div>

                        <div style={{ display: 'flex', gap: '0.35rem', overflowX: 'auto', paddingBottom: '0.25rem' }}>
                            <Button size="sm" variant={letterFilter === '' ? 'primary' : 'ghost'} onClick={() => { setLetterFilter(''); setCurrentPage(1); }}>
                                TODOS
                            </Button>
                            {'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(char => (
                                <Button
                                    key={char}
                                    size="sm"
                                    variant={letterFilter === char ? 'primary' : 'ghost'}
                                    onClick={() => { setLetterFilter(char); setCurrentPage(1); }}
                                    style={{ minWidth: '34px', padding: '0.3rem 0.45rem' }}
                                >
                                    {char}
                                </Button>
                            ))}
                        </div>
                    </Card>

                    {/* Responsive Table (Web) / Cards (Mobile) */}
                    {loading ? (
                        <SkeletonLoader variant="table" rows={6} />
                    ) : (
                        <ResponsiveTable
                            columns={columns}
                            data={clients}
                            keyExtractor={(c) => c.id}
                            emptyTitle="No se encontraron clientes con estos filtros."
                        />
                    )}

                    {/* Pagination */}
                    {!loading && totalPages > 1 && (
                        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.85rem', marginTop: '1.5rem' }}>
                            <Button size="sm" variant="ghost" icon={<FaChevronLeft />} disabled={currentPage <= 1} onClick={() => setCurrentPage(p => Math.max(1, p - 1))}>
                                Anterior
                            </Button>
                            <Tabular style={{ color: '#cbd5e1', fontSize: '0.86rem', fontWeight: 700 }}>
                                Página {currentPage} de {totalPages} ({totalClients})
                            </Tabular>
                            <Button size="sm" variant="ghost" disabled={currentPage >= totalPages} onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}>
                                Siguiente <FaChevronRight />
                            </Button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

export default Clients;
