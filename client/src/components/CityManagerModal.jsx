import React, { useState, useEffect, useCallback } from 'react';
import { FaPlus, FaSave, FaEdit, FaTrash, FaCity } from 'react-icons/fa';
import { Modal, Input, Button, EmptyState, SkeletonLoader } from './ui';
import { useToast } from './ui/ToastContext';

const CityManagerModal = ({ onClose }) => {
    const toast = useToast();
    const [cities, setCities] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [name, setName] = useState('');
    const [editingId, setEditingId] = useState(null);
    const [confirmDelete, setConfirmDelete] = useState(null);

    const authHeaders = useCallback(() => {
        const token = localStorage.getItem('token');
        return token ? { Authorization: `Bearer ${token}` } : {};
    }, []);

    const fetchCities = useCallback(async () => {
        setLoading(true);
        try {
            const res = await fetch('/api/cities', { headers: authHeaders() });
            const data = await res.json();
            setCities(Array.isArray(data) ? data : []);
        } catch {
            toast.error('Error cargando ciudades.');
        } finally {
            setLoading(false);
        }
    }, [authHeaders, toast]);

    useEffect(() => {
        fetchCities();
    }, [fetchCities]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!name.trim() || submitting) return;
        setSubmitting(true);
        try {
            const method = editingId ? 'PUT' : 'POST';
            const url = editingId ? `/api/cities/${editingId}` : '/api/cities';
            const res = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json', ...authHeaders() },
                body: JSON.stringify({ name: name.trim() })
            });
            if (!res.ok) throw new Error('Error guardando ciudad');
            toast.success(editingId ? 'Ciudad actualizada.' : 'Ciudad agregada.');
            setName('');
            setEditingId(null);
            fetchCities();
        } catch {
            toast.error('No se pudo guardar la ciudad.');
        } finally {
            setSubmitting(false);
        }
    };

    const handleDeleteConfirm = async () => {
        if (!confirmDelete || submitting) return;
        setSubmitting(true);
        try {
            const res = await fetch(`/api/cities/${confirmDelete.id}`, {
                method: 'DELETE',
                headers: authHeaders()
            });
            const data = await res.json().catch(() => ({}));
            if (!res.ok) {
                toast.error(data.message || 'No se pudo eliminar la ciudad.');
                return;
            }
            toast.success('Ciudad eliminada.');
            setConfirmDelete(null);
            fetchCities();
        } catch {
            toast.error('Error de conexión.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <>
            <Modal isOpen={true} onClose={onClose} title="Gestionar Ciudades" maxWidth="600px">
                <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '0.6rem', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
                    <Input
                        type="text"
                        placeholder="Nombre de la ciudad..."
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        autoFocus
                        style={{ flex: '1 1 220px' }}
                    />
                    <Button type="submit" variant="primary" loading={submitting} icon={editingId ? <FaSave /> : <FaPlus />}>
                        {editingId ? 'Actualizar' : 'Agregar'}
                    </Button>
                    {editingId && (
                        <Button type="button" variant="ghost" onClick={() => { setName(''); setEditingId(null); }}>
                            Cancelar
                        </Button>
                    )}
                </form>

                <div style={{ maxHeight: '380px', overflowY: 'auto', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)' }}>
                    {loading ? (
                        <SkeletonLoader variant="table" rows={4} />
                    ) : cities.length === 0 ? (
                        <EmptyState icon={<FaCity />} title="No hay ciudades registradas" />
                    ) : (
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr style={{ background: 'rgba(15,23,42,0.85)', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                                    <th style={{ textAlign: 'left', padding: '0.75rem 1rem', fontSize: '0.78rem', color: '#94a3b8', textTransform: 'uppercase' }}>Nombre</th>
                                    <th style={{ textAlign: 'right', padding: '0.75rem 1rem', fontSize: '0.78rem', color: '#94a3b8', textTransform: 'uppercase' }}>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {cities.map(city => (
                                    <tr key={city.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                        <td style={{ padding: '0.8rem 1rem', fontSize: '0.93rem', fontWeight: 600, color: '#f8fafc' }}>{city.name}</td>
                                        <td style={{ textAlign: 'right', padding: '0.6rem 1rem' }}>
                                            <div style={{ display: 'inline-flex', gap: '0.4rem' }}>
                                                <Button size="sm" variant="ghost" icon={<FaEdit color="#60a5fa" />} onClick={() => { setName(city.name); setEditingId(city.id); }} />
                                                <Button size="sm" variant="danger" icon={<FaTrash />} onClick={() => setConfirmDelete(city)} />
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </Modal>

            <Modal
                isOpen={!!confirmDelete}
                onClose={() => setConfirmDelete(null)}
                title="Eliminar Ciudad"
                maxWidth="420px"
                footer={
                    <>
                        <Button variant="ghost" onClick={() => setConfirmDelete(null)}>Cancelar</Button>
                        <Button variant="danger" loading={submitting} icon={<FaTrash />} onClick={handleDeleteConfirm}>Eliminar</Button>
                    </>
                }
            >
                <p style={{ margin: 0, color: '#cbd5e1' }}>
                    ¿Seguro que deseas eliminar la ciudad <strong>{confirmDelete?.name}</strong>?
                </p>
            </Modal>
        </>
    );
};

export default CityManagerModal;
