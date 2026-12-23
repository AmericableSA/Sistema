import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import {
    FaBoxOpen, FaUsers, FaCashRegister, FaChartBar, FaUserShield,
    FaClipboardList, FaFileInvoiceDollar, FaArrowRight
} from 'react-icons/fa';
// @ts-ignore
import { useAuth } from '../context/AuthContext';
// @ts-ignore
import { Card, Badge } from '../components/ui';

const MenuGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.9rem;

  @media (min-width: 600px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.15rem;
  }
  @media (min-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
    gap: 1.35rem;
  }
`;

const ModuleLink = styled(Link)`
  text-decoration: none;
  display: block;
`;

const ModuleCard = styled(Card)`
  height: 100%;
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.15rem 1.25rem;
  min-height: 92px;

  @media (min-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    justify-content: space-between;
    min-height: 175px;
    padding: 1.5rem;
  }

  &:hover {
    transform: translateY(-3px);
    border-color: rgba(255, 255, 255, 0.2);
  }
`;

const IconBox = styled.div<{ $bg: string }>`
  width: 52px;
  height: 52px;
  border-radius: 14px;
  background: ${p => p.$bg};
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 1.4rem;
  flex-shrink: 0;
  box-shadow: 0 8px 18px rgba(0, 0, 0, 0.28);
`;

const MainMenu = () => {
    const { user, hasRole } = useAuth();

    const allModules = [
        {
            title: 'Caja & Facturación',
            desc: 'Cobros, arqueo y control de turnos',
            path: '/billing',
            color: 'linear-gradient(135deg, #f59e0b, #d97706)',
            icon: <FaCashRegister />,
            roles: ['admin', 'cajero', 'oficinista', 'office', 'oficina', 'collector']
        },
        {
            title: 'Clientes',
            desc: 'Contratos, estados y servicios',
            path: '/clients',
            color: 'linear-gradient(135deg, #10b981, #059669)',
            icon: <FaUsers />,
            roles: ['admin', 'cajero', 'oficinista', 'office', 'oficina', 'technician']
        },
        {
            title: 'Trámites y Órdenes',
            desc: 'Instalaciones, traslados y averías',
            path: '/movements',
            color: 'linear-gradient(135deg, #06b6d4, #0891b2)',
            icon: <FaClipboardList />,
            roles: ['admin', 'office', 'oficina', 'collector']
        },
        {
            title: 'Reportes y Cierre',
            desc: 'Cuadre diario, KPIs y bitácora',
            path: '/reports',
            color: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
            icon: <FaChartBar />,
            roles: ['admin']
        },
        {
            title: 'Facturas Proveedores',
            desc: 'Cuentas por pagar y egresos',
            path: '/invoices',
            color: 'linear-gradient(135deg, #ef4444, #dc2626)',
            icon: <FaFileInvoiceDollar />,
            roles: ['admin', 'cajero']
        },
        {
            title: 'Inventario',
            desc: 'Materiales, equipos y kardex',
            path: '/inventory',
            color: 'linear-gradient(135deg, #3b82f6, #2563eb)',
            icon: <FaBoxOpen />,
            roles: ['admin', 'bodeguero']
        },
        {
            title: 'Usuarios',
            desc: 'Gestión de accesos y roles',
            path: '/users',
            color: 'linear-gradient(135deg, #ec4899, #db2777)',
            icon: <FaUserShield />,
            roles: ['admin']
        }
    ];

    const visibleModules = allModules.filter(m => {
        const role = user?.role;
        const officeRoles = ['oficina', 'oficinista', 'office'];
        if (officeRoles.includes(role)) {
            return ['/clients', '/billing', '/movements'].includes(m.path);
        }
        return hasRole(m.roles);
    });

    const firstName = (user?.full_name || user?.username || 'Usuario').split(' ')[0];

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: 'clamp(1rem, 2.5vw, 2rem)', paddingBottom: '6rem' }}>
            <div style={{ marginBottom: '1.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '0.75rem' }}>
                <div>
                    <h1 style={{ fontSize: 'clamp(1.5rem, 3.2vw, 2.2rem)', fontWeight: 800, margin: 0, color: '#f8fafc' }}>
                        Panel Principal
                    </h1>
                    <p style={{ color: '#94a3b8', fontSize: '0.95rem', margin: '0.3rem 0 0' }}>
                        Bienvenido, <strong style={{ color: '#60a5fa' }}>{firstName}</strong>. Selecciona un módulo para comenzar.
                    </p>
                </div>
                <Badge $variant="primary">{visibleModules.length} módulos disponibles</Badge>
            </div>

            <MenuGrid>
                {visibleModules.map(mod => (
                    <ModuleLink to={mod.path} key={mod.path}>
                        <ModuleCard $interactive>
                            <IconBox $bg={mod.color}>{mod.icon}</IconBox>
                            <div style={{ flex: 1, minWidth: 0 }}>
                                <h3 style={{ margin: '0 0 0.25rem', fontSize: '1.08rem', color: '#f8fafc', fontWeight: 800 }}>
                                    {mod.title}
                                </h3>
                                <p style={{ margin: 0, color: '#94a3b8', fontSize: '0.84rem', lineHeight: 1.4 }}>
                                    {mod.desc}
                                </p>
                            </div>
                            <div style={{ color: '#60a5fa', fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '0.35rem', fontWeight: 700 }}>
                                <FaArrowRight />
                            </div>
                        </ModuleCard>
                    </ModuleLink>
                ))}
            </MenuGrid>
        </div>
    );
};

export default MainMenu;
