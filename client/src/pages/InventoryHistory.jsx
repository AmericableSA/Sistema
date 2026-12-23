import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaHistory, FaSearch } from 'react-icons/fa';
import { Card, Button, Badge, Input, SkeletonLoader, ResponsiveTable, Tabular } from '../components/ui';
import { useToast } from '../components/ui/ToastContext';

const InventoryHistory = () => {
    const navigate = useNavigate();
    const toast = useToast();
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');

    const fetchTransactions = useCallback(async () => {
        setLoading(true);
        try {
            const token = localStorage.getItem('token');
            const response = await fetch('/api/transactions', {
                headers: token ? { Authorization: `Bearer ${token}` } : {}
            });
            const data = await response.json();
            setTransactions(Array.isArray(data) ? data : []);
        } catch {
            toast.error('No se pudo cargar el historial de inventario.');
            setTransactions([]);
        } finally {
            setLoading(false);
        }
    }, [toast]);

    useEffect(() => {
        fetchTransactions();
    }, [fetchTransactions]);

    const filtered = useMemo(() => {
        const q = search.trim().toLowerCase();
        if (!q) return transactions;
        return transactions.filter(t =>
            String(t.product_name || '').toLowerCase().includes(q) ||
            String(t.reason || '').toLowerCase().includes(q)
        );
    }, [transactions, search]);

    const columns = useMemo(() => [
        {
            key: 'created_at',
            label: 'Fecha (NI)',
            render: (t) => <Tabular>{t.created_at ? new Date(t.created_at).toLocaleString('es-NI', { timeZone: 'America/Managua', hour12: true }) : '—'}</Tabular>
        },
        {
            key: 'product_name',
            label: 'Producto',
            render: (t) => <strong style={{ color: '#f8fafc' }}>{t.product_name}</strong>
        },
        {
            key: 'transaction_type',
            label: 'Tipo',
            render: (t) => (
                <Badge $variant={t.transaction_type === 'IN' ? 'success' : t.transaction_type === 'OUT' ? 'danger' : 'primary'}>
                    {t.transaction_type === 'IN' ? 'Entrada' : t.transaction_type === 'OUT' ? 'Salida' : 'Edición'}
                </Badge>
            )
        },
        {
            key: 'quantity',
            label: 'Cantidad',
            align: 'right',
            render: (t) => (
                <Tabular style={{ fontWeight: 800, color: t.transaction_type === 'IN' ? '#34d399' : '#f87171' }}>
                    {t.transaction_type === 'IN' ? '+' : '-'}{t.quantity}
                </Tabular>
            )
        },
        {
            key: 'reason',
            label: 'Razón / Detalle',
            render: (t) => <span style={{ color: '#94a3b8' }}>{t.reason || '—'}</span>
        }
    ], []);

    return (
        <div className="page-container" style={{ padding: 'clamp(0.75rem, 2.2vw, 2rem)', paddingBottom: '5.5rem', maxWidth: '1400px', margin: '0 auto' }}>
            <Card style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <Button size="sm" variant="ghost" icon={<FaArrowLeft />} onClick={() => navigate('/inventory')}>Volver</Button>
                    <h1 style={{ fontSize: 'clamp(1.25rem, 2.8vw, 1.75rem)', margin: 0, color: '#f8fafc', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <FaHistory color="#3b82f6" /> Historial de Inventario
                    </h1>
                </div>
                <div style={{ position: 'relative', minWidth: '240px' }}>
                    <FaSearch style={{ position: 'absolute', left: '0.9rem', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
                    <Input placeholder="Buscar producto o detalle..." value={search} onChange={e => setSearch(e.target.value)} style={{ paddingLeft: '2.5rem' }} />
                </div>
            </Card>

            {loading ? (
                <SkeletonLoader variant="table" rows={6} />
            ) : (
                <ResponsiveTable
                    columns={columns}
                    data={filtered}
                    keyExtractor={(t) => t.id}
                    emptyTitle="No hay movimientos registrados."
                />
            )}
        </div>
    );
};

export default InventoryHistory;
