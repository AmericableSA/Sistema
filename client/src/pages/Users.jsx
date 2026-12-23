import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { FaUserShield, FaPlus, FaSearch, FaEdit, FaTrash } from 'react-icons/fa';
import UserModal from '../components/UserModal';
import { Card, Button, Badge, Input, Modal, SkeletonLoader, ResponsiveTable, Tabular } from '../components/ui';
import { useToast } from '../components/ui/ToastContext';

const ROLE_VARIANTS = {
    admin: 'warning',
    cajero: 'success',
    collector: 'primary',
    technician: 'purple',
    office: 'primary',
    oficina: 'primary'
};

const Users = () => {
    const toast = useToast();
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [deleting, setDeleting] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [editingUser, setEditingUser] = useState(null);
    const [search, setSearch] = useState('');
    const [confirmDeleteUser, setConfirmDeleteUser] = useState(null);

    const fetchUsers = useCallback(async () => {
        setLoading(true);
        try {
            const token = localStorage.getItem('token');
            const apiUrl = import.meta.env.VITE_API_URL || '/api';
            const res = await fetch(`${apiUrl}/users`, {
                headers: token ? { Authorization: `Bearer ${token}` } : {}
            });
            if (!res.ok) throw new Error('Error cargando usuarios');
            const data = await res.json();
            setUsers(Array.isArray(data) ? data : []);
        } catch {
            toast.error('No se pudieron cargar los usuarios.');
            setUsers([]);
        } finally {
            setLoading(false);
        }
    }, [toast]);

    useEffect(() => {
        fetchUsers();
    }, [fetchUsers]);

    const filteredUsers = useMemo(() => {
        const q = search.trim().toLowerCase();
        if (!q) return users;
        return users.filter(u =>
            String(u.username || '').toLowerCase().includes(q) ||
            String(u.full_name || '').toLowerCase().includes(q) ||
            String(u.identity_document || '').toLowerCase().includes(q)
        );
    }, [users, search]);

    const handleConfirmDelete = async () => {
        if (!confirmDeleteUser || deleting) return;
        setDeleting(true);
        try {
            const token = localStorage.getItem('token');
            const apiUrl = import.meta.env.VITE_API_URL || '/api';
            const res = await fetch(`${apiUrl}/users/${confirmDeleteUser.id}`, {
                method: 'DELETE',
                headers: token ? { Authorization: `Bearer ${token}` } : {}
            });
            const data = await res.json().catch(() => ({}));
            if (res.ok) {
                toast.success(data.msg || 'Usuario eliminado correctamente.');
                setConfirmDeleteUser(null);
                fetchUsers();
            } else {
                toast.error(data.msg || 'No se pudo eliminar el usuario.');
            }
        } catch {
            toast.error('Error de conexión al eliminar usuario.');
        } finally {
            setDeleting(false);
        }
    };

    const columns = useMemo(() => [
        {
            key: 'full_name',
            label: 'Nombre',
            render: (u) => (
                <div>
                    <div style={{ fontWeight: 700, color: '#f8fafc' }}>{u.full_name || u.username}</div>
                    <div style={{ fontSize: '0.76rem', color: '#94a3b8' }}>@{u.username}</div>
                </div>
            )
        },
        {
            key: 'role',
            label: 'Rol',
            render: (u) => <Badge $variant={ROLE_VARIANTS[u.role] || 'muted'}>{String(u.role || 'usuario').toUpperCase()}</Badge>
        },
        {
            key: 'identity_document',
            label: 'Cédula / ID',
            render: (u) => <Tabular>{u.identity_document || '—'}</Tabular>
        },
        {
            key: 'is_active',
            label: 'Estado',
            render: (u) => <Badge $variant={u.is_active ? 'success' : 'muted'}>{u.is_active ? 'Operativo' : 'Inactivo'}</Badge>
        },
        {
            key: 'actions',
            label: 'Acciones',
            align: 'right',
            render: (u) => (
                <div style={{ display: 'inline-flex', gap: '0.4rem' }}>
                    <Button size="sm" variant="primary" icon={<FaEdit />} onClick={() => { setEditingUser(u); setShowModal(true); }}>
                        Editar
                    </Button>
                    <Button size="sm" variant="danger" icon={<FaTrash />} onClick={() => setConfirmDeleteUser(u)} />
                </div>
            )
        }
    ], []);

    return (
        <div className="page-container" style={{ padding: 'clamp(0.75rem, 2.2vw, 2rem)', paddingBottom: '5.5rem', maxWidth: '1400px', margin: '0 auto' }}>
            <Card style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
                <div>
                    <h1 style={{ fontSize: 'clamp(1.35rem, 3vw, 1.9rem)', margin: 0, color: '#f8fafc', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                        <FaUserShield color="#ec4899" /> Gestión de Usuarios
                    </h1>
                    <p style={{ margin: '0.2rem 0 0', color: '#94a3b8', fontSize: '0.86rem' }}>
                        Administración de operadores, roles y permisos ({users.length} registrados)
                    </p>
                </div>
                <Button size="sm" variant="primary" icon={<FaPlus />} onClick={() => { setEditingUser(null); setShowModal(true); }}>
                    Nuevo Usuario
                </Button>
            </Card>

            <Card style={{ marginBottom: '1.25rem' }}>
                <div style={{ position: 'relative', maxWidth: '420px' }}>
                    <FaSearch style={{ position: 'absolute', left: '0.9rem', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
                    <Input placeholder="Buscar por nombre, usuario o cédula..." value={search} onChange={e => setSearch(e.target.value)} style={{ paddingLeft: '2.5rem' }} />
                </div>
            </Card>

            {loading ? (
                <SkeletonLoader variant="table" rows={5} />
            ) : (
                <ResponsiveTable
                    columns={columns}
                    data={filteredUsers}
                    keyExtractor={(u) => u.id}
                    emptyTitle="No se encontraron usuarios."
                />
            )}

            {showModal && (
                <UserModal
                    user={editingUser}
                    onClose={() => setShowModal(false)}
                    onSave={() => { setShowModal(false); fetchUsers(); toast.success('Usuario guardado correctamente.'); }}
                />
            )}

            <Modal
                isOpen={!!confirmDeleteUser}
                onClose={() => setConfirmDeleteUser(null)}
                title="Eliminar Usuario"
                footer={
                    <>
                        <Button variant="ghost" onClick={() => setConfirmDeleteUser(null)}>Cancelar</Button>
                        <Button variant="danger" loading={deleting} icon={<FaTrash />} onClick={handleConfirmDelete}>Eliminar</Button>
                    </>
                }
            >
                <p style={{ margin: 0, color: '#cbd5e1', fontSize: '0.9rem' }}>
                    ¿Seguro que deseas eliminar a <strong>{confirmDeleteUser?.full_name || confirmDeleteUser?.username}</strong>? Su historial operativo se transferirá a un Administrador para preservar los datos.
                </p>
            </Modal>
        </div>
    );
};

export default Users;
