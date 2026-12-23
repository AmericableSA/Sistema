import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import styled from 'styled-components';
import {
    FaHome, FaCashRegister, FaUsers, FaClipboardList, FaBoxes,
    FaChartBar, FaUserShield, FaFileInvoiceDollar,
    FaSignOutAlt, FaChevronLeft, FaChevronRight, FaEllipsisH
} from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import AmericableLogo from './ui/AmericableLogo';
import { Badge } from './ui';

export const NAV_ITEMS = [
    { label: 'Menú Principal', short: 'Inicio', path: '/', icon: <FaHome />, roles: null },
    { label: 'Facturación / Caja', short: 'Caja', path: '/billing', icon: <FaCashRegister />, roles: ['admin', 'office', 'oficina', 'collector'] },
    { label: 'Clientes', short: 'Clientes', path: '/clients', icon: <FaUsers />, roles: ['admin', 'office', 'oficina', 'technician'] },
    { label: 'Trámites', short: 'Trámites', path: '/movements', icon: <FaClipboardList />, roles: ['admin', 'office', 'collector'] },
    { label: 'Facturas Prov.', short: 'Prov.', path: '/invoices', icon: <FaFileInvoiceDollar />, roles: ['admin', 'cajero'] },
    { label: 'Inventario', short: 'Bodega', path: '/inventory', icon: <FaBoxes />, roles: ['admin'] },
    { label: 'Reportes', short: 'Reportes', path: '/reports', icon: <FaChartBar />, roles: ['admin'] },
    { label: 'Usuarios', short: 'Usuarios', path: '/users', icon: <FaUserShield />, roles: ['admin'] }
];

const ROLE_LABELS = {
    admin: 'Administrador',
    cajero: 'Cajero',
    oficinista: 'Oficinista',
    oficina: 'Oficina',
    office: 'Oficina',
    bodeguero: 'Bodeguero',
    collector: 'Cobrador',
    technician: 'Técnico'
};

const MobileNavWrap = styled.nav`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 90;
  background: rgba(15, 23, 42, 0.96);
  backdrop-filter: blur(18px);
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  padding: 0.35rem 0.25rem calc(0.35rem + env(safe-area-inset-bottom, 0px));
  box-shadow: 0 -8px 24px rgba(0, 0, 0, 0.45);
  @media (min-width: 768px) {
    display: none;
  }
`;

const MobileTab = styled(Link)`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 46px;
  gap: 0.2rem;
  text-decoration: none;
  color: ${p => p.$active ? '#60a5fa' : '#64748b'};
  font-size: 0.68rem;
  font-weight: ${p => p.$active ? 700 : 600};
  svg { font-size: 1.1rem; }
`;

const MobileMoreBtn = styled.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 46px;
  gap: 0.2rem;
  background: none;
  border: none;
  cursor: pointer;
  color: #94a3b8;
  font-size: 0.68rem;
  font-weight: 600;
  svg { font-size: 1.1rem; }
`;

export const MobileBottomBar = ({ onOpenMore }) => {
    const location = useLocation();
    const { user, hasRole } = useAuth();
    if (!user) return null;

    const visible = NAV_ITEMS.filter(i => !i.roles || hasRole(i.roles));
    const primary = visible.slice(0, 4);

    return (
        <MobileNavWrap>
            {primary.map(item => (
                <MobileTab key={item.path} to={item.path} $active={location.pathname === item.path}>
                    {item.icon}
                    <span>{item.short}</span>
                </MobileTab>
            ))}
            <MobileMoreBtn onClick={onOpenMore} aria-label="Abrir menú completo">
                <FaEllipsisH />
                <span>Más</span>
            </MobileMoreBtn>
        </MobileNavWrap>
    );
};

const Sidebar = ({ isOpen, onClose, collapsed = false, onToggleCollapse }) => {
    const location = useLocation();
    const { user, hasRole, logout } = useAuth();

    if (!user) return null;

    const visibleItems = NAV_ITEMS.filter(item => !item.roles || hasRole(item.roles));
    const roleLabel = ROLE_LABELS[user?.role] || user?.role || 'Usuario';
    const initials = (user?.full_name || user?.username || 'U')
        .split(' ')
        .map(w => w[0])
        .slice(0, 2)
        .join('')
        .toUpperCase();

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            {/* Branding + Collapse */}
            <div style={{
                padding: collapsed ? '1rem 0.5rem' : '1.05rem 1.1rem',
                borderBottom: '1px solid rgba(255,255,255,0.06)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: collapsed ? 'center' : 'space-between',
                gap: '0.5rem'
            }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: collapsed ? 'center' : 'flex-start', minWidth: 0 }}>
                    <AmericableLogo variant="dark" compact={collapsed} height={collapsed ? 34 : 32} />
                    {!collapsed && (
                        <span style={{ fontSize: '0.64rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.14em', fontWeight: 700, marginTop: '2px', paddingLeft: '4px' }}>
                            GESTIÓN POS
                        </span>
                    )}
                </div>
                {onToggleCollapse && (
                    <button
                        onClick={onToggleCollapse}
                        title={collapsed ? 'Expandir menú' : 'Colapsar menú'}
                        style={{
                            background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)', color: '#94a3b8',
                            width: 28, height: 28, borderRadius: 8, cursor: 'pointer', flexShrink: 0,
                            display: 'flex', alignItems: 'center', justifyContent: 'center'
                        }}
                    >
                        {collapsed ? <FaChevronRight size={11} /> : <FaChevronLeft size={11} />}
                    </button>
                )}
            </div>

            {/* Usuario activo */}
            {!collapsed && (
                <div style={{
                    padding: '0.8rem 0.9rem',
                    margin: '0.75rem',
                    borderRadius: 14,
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem'
                }}>
                    <div style={{ position: 'relative', flexShrink: 0 }}>
                        <div style={{
                            width: 38, height: 38, borderRadius: '50%',
                            background: 'linear-gradient(135deg, #3b82f6, #2563eb)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: '0.85rem', fontWeight: 800, color: 'white',
                            boxShadow: '0 4px 12px rgba(59, 130, 246, 0.35)'
                        }}>
                            {initials}
                        </div>
                        <span
                            title="En línea"
                            style={{
                                position: 'absolute', bottom: 0, right: 0,
                                width: 10, height: 10, borderRadius: '50%',
                                background: '#10b981', border: '2px solid #0f172a'
                            }}
                        />
                    </div>
                    <div style={{ minWidth: 0, flex: 1 }}>
                        <p style={{ margin: '0 0 0.25rem', fontSize: '0.88rem', fontWeight: 700, color: '#f8fafc', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                            {user.full_name || user.username}
                        </p>
                        <Badge $variant="success" style={{ fontSize: '0.64rem', padding: '0.15rem 0.5rem' }}>
                            {roleLabel}
                        </Badge>
                    </div>
                </div>
            )}

            {/* Navegación */}
            <nav style={{ flex: 1, overflowY: 'auto', padding: '0.35rem 0' }}>
                {visibleItems.map(item => {
                    const isActive = location.pathname === item.path;
                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            onClick={onClose}
                            title={collapsed ? item.label : undefined}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: collapsed ? 'center' : 'flex-start',
                                padding: collapsed ? '0.75rem' : '0.7rem 1rem',
                                margin: '0.2rem 0.65rem',
                                borderRadius: 12,
                                textDecoration: 'none',
                                gap: '0.8rem',
                                color: isActive ? '#f8fafc' : '#94a3b8',
                                backgroundColor: isActive ? 'rgba(59, 130, 246, 0.16)' : 'transparent',
                                borderLeft: isActive && !collapsed ? '3px solid #3b82f6' : '3px solid transparent',
                                transition: 'all 0.18s ease',
                                fontWeight: isActive ? 700 : 500,
                                fontSize: '0.88rem'
                            }}
                        >
                            <span style={{ fontSize: '1.05rem', display: 'flex', alignItems: 'center', color: isActive ? '#60a5fa' : 'inherit' }}>
                                {item.icon}
                            </span>
                            {!collapsed && <span>{item.label}</span>}
                        </Link>
                    );
                })}
            </nav>

            {/* Cerrar sesión */}
            <div style={{ padding: '0.75rem', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                <button
                    onClick={logout}
                    title="Cerrar sesión"
                    style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: collapsed ? 'center' : 'flex-start',
                        gap: '0.65rem',
                        padding: '0.65rem 0.9rem',
                        borderRadius: 10,
                        background: 'rgba(239, 68, 68, 0.12)',
                        border: '1px solid rgba(239, 68, 68, 0.25)',
                        color: '#f87171',
                        fontWeight: 700,
                        fontSize: '0.85rem',
                        cursor: 'pointer'
                    }}
                >
                    <FaSignOutAlt />
                    {!collapsed && <span>Cerrar Sesión</span>}
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
