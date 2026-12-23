import React, { useState, useEffect } from 'react';
import {
    FaCog, FaSearch, FaMapMarkerAlt, FaCalendarAlt, FaCashRegister,
    FaTools, FaChevronLeft, FaChevronRight, FaUsers
} from 'react-icons/fa';
// @ts-ignore
import CashRegister from '../components/CashRegister';
// @ts-ignore
import BillingModal from '../components/BillingModal';
import ReceiptSettingsModal from '../components/ReceiptSettingsModal';
import eventBus from '../utils/eventBus';
import { Card, Button, Badge, Input, Modal, EmptyState, SkeletonLoader } from '../components/ui';
import { useToast } from '../components/ui/ToastContext';

const Billing = () => {
    const toast = useToast();
    const [clients, setClients] = useState([]);
    const [loading, setLoading] = useState(false);

    const [search, setSearch] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState('');
    const [letterFilter, setLetterFilter] = useState('');

    const [selectedClient, setSelectedClient] = useState(null);
    const [showBilling, setShowBilling] = useState(false);
    const [showTicketConfig, setShowTicketConfig] = useState(false);

    const [refreshTrigger, setRefreshTrigger] = useState(0);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const limit = 12;

    const [isSessionOpen, setIsSessionOpen] = useState(false);
    const [activeSessionType, setActiveSessionType] = useState('OFICINA');
    const [viewMode, setViewMode] = useState('SEARCH');

    const [visitModal, setVisitModal] = useState({ show: false, client: null, reason: '' });
    const [submittingVisit, setSubmittingVisit] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(search);
            setPage(1);
        }, 400);
        return () => clearTimeout(timer);
    }, [search]);

    useEffect(() => {
        const unsubscribe = eventBus.subscribe('GLOBAL_REFRESH', () => {
            setRefreshTrigger(prev => prev + 1);
        });
        return () => unsubscribe();
    }, []);

    useEffect(() => {
        if (!isSessionOpen || viewMode !== 'SEARCH') return;

        const fetchClients = async () => {
            setLoading(true);
            try {
                const token = localStorage.getItem('token');
                const params = new URLSearchParams({
                    page: String(page),
                    limit: String(limit),
                    search: debouncedSearch,
                    start_letter: letterFilter,
                    status: 'all'
                });

                const res = await fetch(`/api/clients?${params.toString()}`, {
                    cache: 'no-store',
                    headers: token ? { Authorization: `Bearer ${token}` } : {}
                });
                const data = await res.json();

                if (data.clients) {
                    setClients(data.clients);
                    setTotalPages(data.totalPages || 1);
                } else {
                    setClients([]);
                }
            } catch (err) {
                console.error(err);
                toast.error('No se pudieron cargar los clientes.');
                setClients([]);
            } finally {
                setLoading(false);
            }
        };

        fetchClients();
    }, [debouncedSearch, letterFilter, page, isSessionOpen, viewMode, refreshTrigger]);

    const openVisitModal = (client) => {
        setVisitModal({ show: true, client, reason: '' });
    };

    const confirmVisit = async () => {
        if (!visitModal.reason.trim() || submittingVisit) return;
        const client = visitModal.client;
        setSubmittingVisit(true);

        try {
            const token = localStorage.getItem('token');
            const res = await fetch(`/api/clients/${client.id}/manual-order`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    ...(token ? { Authorization: `Bearer ${token}` } : {})
                },
                body: JSON.stringify({ type: 'REPAIR', description: visitModal.reason.trim() })
            });
            const data = await res.json();
            if (res.ok) {
                toast.success('Orden de servicio creada exitosamente.');
                setVisitModal({ show: false, client: null, reason: '' });
            } else {
                toast.error(data.msg || 'Error al crear orden de servicio.');
            }
        } catch (err) {
            console.error(err);
            toast.error('Fallo de conexión al crear orden.');
        } finally {
            setSubmittingVisit(false);
        }
    };

    return (
        <div className="page-container" style={{ padding: 'clamp(0.75rem, 2.2vw, 2rem)', paddingBottom: '5.5rem', maxWidth: '1400px', margin: '0 auto' }}>
            {/* Header */}
            <Card style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '1rem',
                marginBottom: '1.5rem'
            }}>
                <div>
                    <h1 style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)', color: '#f8fafc', margin: 0, fontWeight: 800 }}>
                        Facturación y Caja
                    </h1>
                    <p style={{ color: '#94a3b8', margin: '0.25rem 0 0', fontSize: '0.88rem' }}>
                        Centro de Operaciones y Control de Turnos
                    </p>
                </div>
                <Button variant="ghost" icon={<FaCog />} onClick={() => setShowTicketConfig(true)}>
                    Impresora
                </Button>
            </Card>

            {/* 1. Cash Register Dashboard */}
            <div style={{ marginBottom: '1.75rem' }}>
                <CashRegister
                    onSessionChange={(isOpen) => setIsSessionOpen(isOpen)}
                    onTypeChange={(type) => setActiveSessionType(type)}
                    viewMode={viewMode}
                    setViewMode={setViewMode}
                />
            </div>

            {/* 2. Search Client to Bill */}
            {isSessionOpen && viewMode === 'SEARCH' && (
                <div>
                    <Card style={{ marginBottom: '1.5rem' }}>
                        <div style={{ position: 'relative', marginBottom: '1.15rem' }}>
                            <FaSearch style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
                            <Input
                                type="text"
                                placeholder="Buscar por Nombre, Cédula o Contrato..."
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                                style={{ paddingLeft: '2.65rem', minHeight: '48px', fontSize: '0.98rem' }}
                            />
                        </div>

                        <div style={{ display: 'flex', gap: '0.45rem', overflowX: 'auto', paddingBottom: '0.35rem' }}>
                            <Button
                                size="sm"
                                variant={letterFilter === '' ? 'primary' : 'ghost'}
                                onClick={() => { setLetterFilter(''); setPage(1); }}
                            >
                                TODOS
                            </Button>
                            {'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(char => (
                                <Button
                                    key={char}
                                    size="sm"
                                    variant={letterFilter === char ? 'primary' : 'ghost'}
                                    onClick={() => { setLetterFilter(char); setPage(1); }}
                                    style={{ minWidth: '36px', padding: '0.35rem 0.5rem' }}
                                >
                                    {char}
                                </Button>
                            ))}
                        </div>
                    </Card>

                    {loading ? (
                        <SkeletonLoader variant="table" rows={4} />
                    ) : clients.length === 0 ? (
                        <Card>
                            <EmptyState
                                icon={<FaUsers />}
                                title="Sin clientes encontrados"
                                description="Ajusta el nombre, contrato o filtro alfabético para localizar al cliente."
                            />
                        </Card>
                    ) : (
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: '1rem' }}>
                            {clients.map(c => {
                                const isActive = c.status === 'active';
                                return (
                                    <Card
                                        key={c.id}
                                        $border={isActive ? 'rgba(16, 185, 129, 0.25)' : 'rgba(239, 68, 68, 0.25)'}
                                        style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1rem' }}
                                    >
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.75rem' }}>
                                            <div style={{ minWidth: 0 }}>
                                                <h3 style={{ margin: 0, color: '#f8fafc', fontSize: '1.05rem', fontWeight: 800, overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                    {c.full_name}
                                                </h3>
                                                <div className="tabular-nums" style={{ color: '#60a5fa', fontSize: '0.8rem', fontWeight: 700, marginTop: '0.2rem' }}>
                                                    Contrato: {c.contract_number}
                                                </div>
                                            </div>
                                            <Badge $variant={isActive ? 'success' : 'danger'}>
                                                {isActive ? 'Al Día' : 'Moroso'}
                                            </Badge>
                                        </div>

                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', background: 'rgba(15, 23, 42, 0.55)', padding: '0.75rem', borderRadius: '12px', fontSize: '0.84rem' }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
                                                <span style={{ color: '#94a3b8', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                                                    <FaMapMarkerAlt color="#60a5fa" /> Zona
                                                </span>
                                                <strong style={{ color: '#e2e8f0' }}>{c.zone_name || 'Sin Zona'}</strong>
                                            </div>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
                                                <span style={{ color: '#94a3b8', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                                                    <FaCalendarAlt color="#34d399" /> Último Pago
                                                </span>
                                                <strong className="tabular-nums" style={{ color: '#e2e8f0' }}>
                                                    {c.last_paid_month ? new Date(c.last_paid_month).toLocaleDateString('es-NI', { timeZone: 'America/Managua' }) : 'Nunca'}
                                                </strong>
                                            </div>
                                        </div>

                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.65rem' }}>
                                            <Button
                                                variant="primary"
                                                icon={<FaCashRegister />}
                                                onClick={() => { setSelectedClient(c); setShowBilling(true); }}
                                            >
                                                Cobrar
                                            </Button>
                                            <Button
                                                variant="ghost"
                                                icon={<FaTools />}
                                                onClick={() => openVisitModal(c)}
                                            >
                                                Trámite
                                            </Button>
                                        </div>
                                    </Card>
                                );
                            })}
                        </div>
                    )}

                    {/* Pagination */}
                    {!loading && totalPages > 1 && (
                        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.75rem', marginTop: '1.75rem' }}>
                            <Button
                                variant="ghost"
                                size="sm"
                                icon={<FaChevronLeft />}
                                disabled={page <= 1}
                                onClick={() => setPage(p => Math.max(1, p - 1))}
                            >
                                Anterior
                            </Button>
                            <span className="tabular-nums" style={{ fontSize: '0.86rem', color: '#94a3b8', fontWeight: 700 }}>
                                Página {page} de {totalPages}
                            </span>
                            <Button
                                variant="ghost"
                                size="sm"
                                disabled={page >= totalPages}
                                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                            >
                                Siguiente <FaChevronRight />
                            </Button>
                        </div>
                    )}
                </div>
            )}

            {/* Billing Modal */}
            {showBilling && selectedClient && (
                <BillingModal
                    client={selectedClient}
                    sessionType={activeSessionType}
                    onClose={() => { setShowBilling(false); setSelectedClient(null); }}
                    onSuccess={() => {
                        setShowBilling(false);
                        setSelectedClient(null);
                        toast.success('Cobro registrado correctamente.');
                        setRefreshTrigger(r => r + 1);
                        eventBus.dispatch('GLOBAL_REFRESH');
                    }}
                />
            )}

            {/* Visit / Service Order Modal */}
            <Modal
                isOpen={visitModal.show}
                onClose={() => setVisitModal({ show: false, client: null, reason: '' })}
                title={`Solicitar Trámite / Visita — ${visitModal.client?.full_name || ''}`}
                footer={
                    <>
                        <Button variant="ghost" onClick={() => setVisitModal({ show: false, client: null, reason: '' })}>
                            Cancelar
                        </Button>
                        <Button
                            variant="primary"
                            loading={submittingVisit}
                            disabled={!visitModal.reason.trim()}
                            onClick={confirmVisit}
                        >
                            Crear Orden
                        </Button>
                    </>
                }
            >
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.85rem', color: '#94a3b8', fontWeight: 600 }}>
                    Motivo de la visita o trámite
                </label>
                <Input
                    as="textarea"
                    rows={3}
                    value={visitModal.reason}
                    onChange={e => setVisitModal(prev => ({ ...prev, reason: e.target.value }))}
                    placeholder="Describa el motivo técnico o solicitud del cliente..."
                    style={{ minHeight: '90px', resize: 'vertical' }}
                />
            </Modal>

            {showTicketConfig && <ReceiptSettingsModal onClose={() => setShowTicketConfig(false)} />}
        </div>
    );
};

export default Billing;
