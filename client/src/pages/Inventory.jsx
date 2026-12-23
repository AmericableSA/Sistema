import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
    FaPlus, FaFileExcel, FaHistory, FaLayerGroup, FaSearch,
    FaEdit, FaTrash, FaArrowDown, FaArrowUp, FaCoins, FaCheckCircle,
    FaBan, FaTools, FaBoxOpen, FaBoxes
} from 'react-icons/fa';
import ProductModal from '../components/ProductModal';
import StockAdjustmentModal from '../components/StockAdjustmentModal';
import ComboManagerModal from '../components/ComboManagerModal';
import InventoryHistoryModal from '../components/InventoryHistoryModal';
import {
    Card, KpiCard, Button, Badge, Input, Select, Modal, SkeletonLoader, ResponsiveTable, Tabular
} from '../components/ui';
import { useToast } from '../components/ui/ToastContext';

const Inventory = () => {
    const toast = useToast();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [exporting, setExporting] = useState(false);
    const [deleting, setDeleting] = useState(false);

    const [showModal, setShowModal] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [showStockModal, setShowStockModal] = useState(false);
    const [stockProduct, setStockProduct] = useState(null);
    const [showComboManager, setShowComboManager] = useState(false);
    const [showHistoryModal, setShowHistoryModal] = useState(false);
    const [confirmDeleteProd, setConfirmDeleteProd] = useState(null);

    const [quickPriceProduct, setQuickPriceProduct] = useState(null);
    const [quickPriceValue, setQuickPriceValue] = useState('');
    const [quickPriceSaving, setQuickPriceSaving] = useState(false);

    const [searchTerm, setSearchTerm] = useState('');
    const [typeFilter, setTypeFilter] = useState('all');

    const authHeaders = useCallback(() => {
        const token = localStorage.getItem('token');
        return token ? { Authorization: `Bearer ${token}` } : {};
    }, []);

    const fmt = useCallback(
        (v) => new Intl.NumberFormat('es-NI', { style: 'currency', currency: 'NIO' }).format(Number(v) || 0),
        []
    );

    const fetchProducts = useCallback(async () => {
        setLoading(true);
        try {
            const response = await fetch('/api/products', { headers: authHeaders() });
            const data = await response.json();
            setProducts(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error('Error al obtener productos:', error);
            toast.error('No se pudo cargar el inventario.');
        } finally {
            setLoading(false);
        }
    }, [authHeaders, toast]);

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);

    const filteredProducts = useMemo(() => {
        const q = searchTerm.trim().toLowerCase();
        return products.filter(p => {
            if (typeFilter !== 'all' && (p.type || 'product') !== typeFilter) return false;
            if (!q) return true;
            return (
                (p.name || '').toLowerCase().includes(q) ||
                (p.sku || '').toLowerCase().includes(q)
            );
        });
    }, [products, searchTerm, typeFilter]);

    const stats = useMemo(() => {
        let lowStock = 0;
        let totalValue = 0;
        products.forEach(p => {
            if (p.type !== 'bundle' && p.type !== 'service') {
                if (Number(p.current_stock || 0) <= Number(p.min_stock_alert || 0)) lowStock += 1;
                totalValue += Number(p.current_stock || 0) * Number(p.selling_price || 0);
            }
        });
        return { total: products.length, lowStock, totalValue };
    }, [products]);

    const handleQuickPriceSave = async (e) => {
        e.preventDefault();
        if (!quickPriceProduct || quickPriceSaving) return;
        const parsed = parseFloat(quickPriceValue);
        if (isNaN(parsed) || parsed < 0) {
            return toast.warning('Ingrese un precio válido mayor o igual a 0.');
        }
        setQuickPriceSaving(true);
        try {
            const res = await fetch(`/api/products/${quickPriceProduct.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json', ...authHeaders() },
                body: JSON.stringify({ ...quickPriceProduct, selling_price: parsed, reason: 'Actualización rápida de precio desde Inventario' })
            });
            if (res.ok) {
                toast.success(`Precio actualizado: ${quickPriceProduct.name} (${fmt(parsed)})`);
                setQuickPriceProduct(null);
                fetchProducts();
            } else {
                const err = await res.json().catch(() => ({}));
                toast.error(err.msg || 'No se pudo actualizar el precio.');
            }
        } catch {
            toast.error('Error de conexión al actualizar precio.');
        } finally {
            setQuickPriceSaving(false);
        }
    };

    const handleToggleSale = async (product) => {
        try {
            const res = await fetch(`/api/products/${product.id}/toggle-sale`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json', ...authHeaders() }
            });
            if (res.ok) {
                const data = await res.json();
                setProducts(prev => prev.map(p => (p.id === product.id ? { ...p, is_for_sale: data.is_for_sale } : p)));
                toast.info(data.is_for_sale === 1 ? `"${product.name}" activado para venta.` : `"${product.name}" ocultado de venta.`);
            } else {
                const err = await res.json().catch(() => ({}));
                toast.error(err.msg || 'No se pudo cambiar el estado.');
            }
        } catch {
            toast.error('Error de conexión.');
        }
    };

    const confirmDeleteAction = async () => {
        if (!confirmDeleteProd || deleting) return;
        setDeleting(true);
        try {
            const res = await fetch(`/api/products/${confirmDeleteProd.id}`, {
                method: 'DELETE',
                headers: authHeaders()
            });
            if (res.ok) {
                toast.success('Producto eliminado correctamente.');
                setConfirmDeleteProd(null);
                fetchProducts();
            } else {
                const err = await res.json().catch(() => ({}));
                toast.error(err.msg || 'No se pudo eliminar el producto.');
            }
        } catch {
            toast.error('Error de conexión.');
        } finally {
            setDeleting(false);
        }
    };

    const handleExport = async () => {
        if (exporting) return;
        setExporting(true);
        try {
            const params = new URLSearchParams({ search: searchTerm });
            const res = await fetch(`/api/products/export-xls?${params.toString()}`, { headers: authHeaders() });
            if (!res.ok) throw new Error('Error generando reporte');
            const blob = await res.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'Reporte_Inventario.xlsx';
            document.body.appendChild(a);
            a.click();
            a.remove();
            window.URL.revokeObjectURL(url);
            toast.success('Inventario exportado a Excel.');
        } catch {
            toast.error('No se pudo exportar el inventario.');
        } finally {
            setExporting(false);
        }
    };

    const columns = useMemo(() => [
        {
            key: 'name',
            label: 'Producto / Servicio',
            render: (p) => (
                <div>
                    <div style={{ fontWeight: 700, color: '#f8fafc' }}>{p.name}</div>
                    <Tabular style={{ fontSize: '0.75rem', color: '#94a3b8' }}>SKU: {p.sku || '—'}</Tabular>
                </div>
            )
        },
        {
            key: 'type',
            label: 'Tipo',
            render: (p) => (
                p.type === 'bundle' ? <Badge $variant="purple"><FaLayerGroup size={10} /> Combo</Badge> :
                p.type === 'service' ? <Badge $variant="primary"><FaTools size={10} /> Servicio</Badge> :
                <Badge $variant="success"><FaBoxOpen size={10} /> Producto</Badge>
            )
        },
        {
            key: 'selling_price',
            label: 'Precio',
            align: 'right',
            render: (p) => <Tabular style={{ fontWeight: 800, color: '#fbbf24' }}>{fmt(p.selling_price)}</Tabular>
        },
        {
            key: 'current_stock',
            label: 'Stock',
            align: 'right',
            render: (p) => {
                if (p.type === 'bundle' || p.type === 'service') return <span style={{ color: '#64748b' }}>N/A</span>;
                const low = Number(p.current_stock || 0) <= Number(p.min_stock_alert || 0);
                return (
                    <Tabular style={{ fontWeight: 800, color: low ? '#f87171' : '#34d399' }}>
                        {p.current_stock} <small style={{ color: '#94a3b8' }}>{p.unit_of_measure || 'Und'}</small>
                    </Tabular>
                );
            }
        },
        {
            key: 'is_for_sale',
            label: 'Venta',
            render: (p) => {
                const active = p.is_for_sale !== 0;
                return (
                    <Button size="sm" variant={active ? 'success' : 'danger'} icon={active ? <FaCheckCircle /> : <FaBan />} onClick={() => handleToggleSale(p)}>
                        {active ? 'Activo' : 'Oculto'}
                    </Button>
                );
            }
        },
        {
            key: 'actions',
            label: 'Acciones',
            align: 'right',
            render: (p) => (
                <div style={{ display: 'inline-flex', gap: '0.35rem', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                    {p.type !== 'bundle' && p.type !== 'service' && (
                        <>
                            <Button size="sm" variant="ghost" icon={<FaArrowDown color="#34d399" />} title="Entrada Stock" onClick={() => { setStockProduct({ ...p, _defaultType: 'IN' }); setShowStockModal(true); }} />
                            <Button size="sm" variant="ghost" icon={<FaArrowUp color="#f87171" />} title="Salida Stock" onClick={() => { setStockProduct({ ...p, _defaultType: 'OUT' }); setShowStockModal(true); }} />
                        </>
                    )}
                    <Button size="sm" variant="ghost" icon={<FaCoins color="#fbbf24" />} title="Precio rápido" onClick={() => { setQuickPriceProduct(p); setQuickPriceValue(String(p.selling_price || 0)); }} />
                    <Button size="sm" variant="primary" icon={<FaEdit />} onClick={() => { setEditingProduct(p); setShowModal(true); }} />
                    <Button size="sm" variant="danger" icon={<FaTrash />} onClick={() => setConfirmDeleteProd(p)} />
                </div>
            )
        }
    ], [fmt]);

    return (
        <div className="page-container" style={{ padding: 'clamp(0.75rem, 2.2vw, 2rem)', paddingBottom: '5.5rem', maxWidth: '1440px', margin: '0 auto' }}>
            <Card style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
                <div>
                    <h1 style={{ fontSize: 'clamp(1.35rem, 3vw, 1.9rem)', margin: 0, color: '#f8fafc', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                        <FaBoxes color="#3b82f6" /> Inventario General
                    </h1>
                    <p style={{ margin: '0.2rem 0 0', color: '#94a3b8', fontSize: '0.86rem' }}>
                        Control de existencias, precios y productos de venta
                    </p>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <Button size="sm" variant="success" loading={exporting} icon={<FaFileExcel />} onClick={handleExport}>Excel</Button>
                    <Button size="sm" variant="ghost" icon={<FaHistory />} onClick={() => setShowHistoryModal(true)}>Kardex</Button>
                    <Button size="sm" variant="ghost" icon={<FaLayerGroup />} onClick={() => setShowComboManager(true)}>Combos</Button>
                    <Button size="sm" variant="primary" icon={<FaPlus />} onClick={() => { setEditingProduct({ type: 'product', is_for_sale: 1 }); setShowModal(true); }}>
                        Nuevo Producto
                    </Button>
                </div>
            </Card>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '1rem', marginBottom: '1.25rem' }}>
                <KpiCard label="Total Artículos" value={stats.total} icon={<FaBoxes />} color="#60a5fa" />
                <KpiCard label="Stock Crítico" value={stats.lowStock} icon={<FaBan />} color="#f87171" valueColor={stats.lowStock > 0 ? '#f87171' : '#34d399'} />
                <KpiCard label="Valor en Inventario" value={fmt(stats.totalValue)} icon={<FaCoins />} color="#fbbf24" valueColor="#fbbf24" />
            </div>

            <Card style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.75rem', marginBottom: '1.25rem' }}>
                <div style={{ position: 'relative' }}>
                    <FaSearch style={{ position: 'absolute', left: '0.9rem', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
                    <Input placeholder="Buscar por nombre o SKU..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} style={{ paddingLeft: '2.5rem' }} />
                </div>
                <Select value={typeFilter} onChange={e => setTypeFilter(e.target.value)}>
                    <option value="all">Todos los tipos</option>
                    <option value="product">Productos</option>
                    <option value="service">Servicios</option>
                    <option value="bundle">Combos</option>
                </Select>
            </Card>

            {loading ? (
                <SkeletonLoader variant="table" rows={6} />
            ) : (
                <ResponsiveTable
                    columns={columns}
                    data={filteredProducts}
                    keyExtractor={(p) => p.id}
                    emptyTitle="No se encontraron productos."
                />
            )}

            {/* Quick Price Modal */}
            <Modal isOpen={!!quickPriceProduct} onClose={() => setQuickPriceProduct(null)} title={`Actualizar Precio — ${quickPriceProduct?.name || ''}`}>
                <form onSubmit={handleQuickPriceSave} style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                    <Input type="number" step="0.01" min="0" autoFocus required value={quickPriceValue} onChange={e => setQuickPriceValue(e.target.value)} placeholder="Nuevo precio (C$)" />
                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.6rem' }}>
                        <Button type="button" variant="ghost" onClick={() => setQuickPriceProduct(null)}>Cancelar</Button>
                        <Button type="submit" variant="primary" loading={quickPriceSaving}>Guardar Precio</Button>
                    </div>
                </form>
            </Modal>

            {/* Delete Modal */}
            <Modal
                isOpen={!!confirmDeleteProd}
                onClose={() => setConfirmDeleteProd(null)}
                title="Eliminar Producto"
                footer={
                    <>
                        <Button variant="ghost" onClick={() => setConfirmDeleteProd(null)}>Cancelar</Button>
                        <Button variant="danger" loading={deleting} icon={<FaTrash />} onClick={confirmDeleteAction}>Eliminar</Button>
                    </>
                }
            >
                <p style={{ margin: 0, color: '#cbd5e1' }}>
                    ¿Seguro que deseas eliminar <strong>{confirmDeleteProd?.name}</strong>?
                </p>
            </Modal>

            {showModal && (
                <ProductModal
                    product={editingProduct}
                    onClose={() => setShowModal(false)}
                    onSave={() => { setShowModal(false); fetchProducts(); toast.success('Producto guardado.'); }}
                />
            )}
            {showStockModal && stockProduct && (
                <StockAdjustmentModal
                    product={stockProduct}
                    onClose={() => setShowStockModal(false)}
                    onSave={() => { setShowStockModal(false); fetchProducts(); toast.success('Stock actualizado.'); }}
                />
            )}
            {showComboManager && <ComboManagerModal onClose={() => setShowComboManager(false)} onSave={() => fetchProducts()} />}
            {showHistoryModal && <InventoryHistoryModal onClose={() => setShowHistoryModal(false)} />}
        </div>
    );
};

export default Inventory;
