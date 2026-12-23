import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import styled, { keyframes, css } from 'styled-components';
import { FaSpinner, FaTimes, FaInbox } from 'react-icons/fa';
import { theme } from './theme';

const spin = keyframes`from { transform: rotate(0deg); } to { transform: rotate(360deg); }`;
const shimmer = keyframes`0% { background-position: -200% 0; } 100% { background-position: 200% 0; }`;
const modalIn = keyframes`from { opacity: 0; transform: translateY(14px) scale(0.98); } to { opacity: 1; transform: translateY(0) scale(1); }`;

export const Tabular = styled.span`
  font-variant-numeric: tabular-nums;
`;

export const Card = styled.div`
  background: ${theme.colors.surfaceGlass};
  backdrop-filter: blur(12px);
  border: 1px solid ${p => p.$border || theme.colors.border};
  border-radius: ${theme.radii.xl};
  padding: ${p => p.$padding || 'clamp(1rem, 2vw, 1.4rem)'};
  box-shadow: ${theme.shadows.sm};
  transition: border-color 0.2s ease, transform 0.2s ease;
  ${p => p.$interactive && css`
    cursor: pointer;
    &:hover {
      border-color: ${theme.colors.borderHover};
      transform: translateY(-2px);
    }
  `}
`;

const KpiWrap = styled(Card)`
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  min-width: 0;
`;

const KpiLabel = styled.div`
  font-size: 0.74rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: ${p => p.$color || theme.colors.textMuted};
  display: flex;
  align-items: center;
  gap: 0.45rem;
`;

const KpiValue = styled.div`
  font-size: clamp(1.35rem, 2.5vw, 1.85rem);
  font-weight: 800;
  color: ${p => p.$color || theme.colors.text};
  font-variant-numeric: tabular-nums;
  line-height: 1.15;
`;

export const KpiCard = ({ label, value, icon, color, valueColor, subtitle, border, action }) => (
    <KpiWrap $border={border}>
        <KpiLabel $color={color}>{icon}{label}</KpiLabel>
        <KpiValue $color={valueColor}>{value}</KpiValue>
        {subtitle && <div style={{ fontSize: '0.78rem', color: theme.colors.textMuted }}>{subtitle}</div>}
        {action && <div style={{ marginTop: '0.4rem' }}>{action}</div>}
    </KpiWrap>
);

const Spin = styled(FaSpinner)`
  animation: ${spin} 0.85s linear infinite;
`;

const StyledBtn = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  min-height: ${p => p.$size === 'sm' ? '34px' : '42px'};
  padding: ${p => p.$size === 'sm' ? '0.35rem 0.75rem' : '0.55rem 1.05rem'};
  border-radius: ${theme.radii.md};
  font-weight: 600;
  font-size: ${p => p.$size === 'sm' ? '0.8rem' : '0.86rem'};
  cursor: pointer;
  border: 1px solid transparent;
  transition: all 0.18s ease;
  white-space: nowrap;

  ${p => (!p.$variant || p.$variant === 'primary') && css`
    background: linear-gradient(135deg, ${theme.colors.primary}, ${theme.colors.primaryHover});
    color: #fff;
    box-shadow: 0 4px 12px rgba(59, 130, 246, 0.28);
  `}
  ${p => p.$variant === 'secondary' && css`
    background: rgba(148, 163, 184, 0.14);
    color: ${theme.colors.text};
    border-color: rgba(148, 163, 184, 0.28);
  `}
  ${p => p.$variant === 'success' && css`
    background: linear-gradient(135deg, ${theme.colors.success}, #059669);
    color: #fff;
    box-shadow: 0 4px 12px rgba(16, 185, 129, 0.28);
  `}
  ${p => p.$variant === 'danger' && css`
    background: rgba(239, 68, 68, 0.16);
    color: ${theme.colors.dangerLight};
    border-color: rgba(239, 68, 68, 0.35);
  `}
  ${p => p.$variant === 'ghost' && css`
    background: transparent;
    color: ${theme.colors.textSecondary};
    border-color: ${theme.colors.border};
    &:hover:not(:disabled) { background: rgba(255, 255, 255, 0.06); color: #fff; }
  `}

  &:hover:not(:disabled) { transform: translateY(-1px); filter: brightness(1.08); }
  &:disabled { opacity: 0.5; cursor: not-allowed; }
`;

export const Button = ({ variant = 'primary', size = 'md', loading = false, icon, children, disabled, ...rest }) => (
    <StyledBtn $variant={variant} $size={size} disabled={disabled || loading} {...rest}>
        {loading ? <Spin /> : icon}
        {children}
    </StyledBtn>
);

const BADGE_MAP = {
    primary: { bg: 'rgba(59,130,246,0.15)', color: '#60a5fa', border: 'rgba(59,130,246,0.32)' },
    success: { bg: 'rgba(16,185,129,0.15)', color: '#34d399', border: 'rgba(16,185,129,0.32)' },
    warning: { bg: 'rgba(245,158,11,0.15)', color: '#fbbf24', border: 'rgba(245,158,11,0.32)' },
    danger: { bg: 'rgba(239,68,68,0.15)', color: '#f87171', border: 'rgba(239,68,68,0.32)' },
    purple: { bg: 'rgba(139,92,246,0.15)', color: '#c4b5fd', border: 'rgba(139,92,246,0.32)' },
    muted: { bg: 'rgba(148,163,184,0.12)', color: '#94a3b8', border: 'rgba(148,163,184,0.25)' }
};

export const Badge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.24rem 0.62rem;
  border-radius: ${theme.radii.pill};
  font-size: 0.72rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  background: ${p => (BADGE_MAP[p.$variant] || BADGE_MAP.primary).bg};
  color: ${p => (BADGE_MAP[p.$variant] || BADGE_MAP.primary).color};
  border: 1px solid ${p => (BADGE_MAP[p.$variant] || BADGE_MAP.primary).border};
`;

const fieldCss = css`
  width: 100%;
  min-height: 42px;
  background: ${theme.colors.surfaceDark};
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: ${theme.colors.text};
  padding: 0.55rem 0.85rem;
  border-radius: ${theme.radii.md};
  font-size: 0.88rem;
  font-family: inherit;
  outline: none;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
  &:focus {
    border-color: ${theme.colors.primary};
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.18);
  }
  &::placeholder { color: #64748b; }
`;

export const Input = styled.input`${fieldCss}`;
export const Select = styled.select`${fieldCss} option { background: #1e293b; color: #f8fafc; }`;

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(2, 6, 23, 0.78);
  backdrop-filter: blur(8px);
  z-index: 1200;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
`;

const Dialog = styled.div`
  width: 100%;
  max-width: ${p => p.$maxWidth || '560px'};
  max-height: 90vh;
  overflow-y: auto;
  background: #1e293b;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: ${theme.radii.xl};
  box-shadow: ${theme.shadows.lg};
  animation: ${modalIn} 0.22s ease-out;
  color: ${theme.colors.text};
`;

export const Modal = ({ isOpen, onClose, title, maxWidth, children, footer }) => {
    useEffect(() => {
        if (!isOpen) return;
        const onKey = (e) => { if (e.key === 'Escape' && onClose) onClose(); };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [isOpen, onClose]);

    if (!isOpen) return null;
    return createPortal(
        <Overlay onClick={(e) => e.target === e.currentTarget && onClose && onClose()}>
            <Dialog $maxWidth={maxWidth}>
                {title && (
                    <div style={{
                        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                        padding: '1rem 1.25rem', borderBottom: `1px solid ${theme.colors.border}`
                    }}>
                        <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700 }}>{title}</h3>
                        {onClose && (
                            <button onClick={onClose} style={{
                                background: 'rgba(255,255,255,0.06)', border: 'none', color: '#94a3b8',
                                width: 34, height: 34, borderRadius: '50%', cursor: 'pointer',
                                display: 'flex', alignItems: 'center', justifyContent: 'center'
                            }}>
                                <FaTimes />
                            </button>
                        )}
                    </div>
                )}
                <div style={{ padding: '1.25rem' }}>{children}</div>
                {footer && (
                    <div style={{
                        display: 'flex', justifyContent: 'flex-end', gap: '0.6rem',
                        padding: '0.9rem 1.25rem', borderTop: `1px solid ${theme.colors.border}`
                    }}>
                        {footer}
                    </div>
                )}
            </Dialog>
        </Overlay>,
        document.body
    );
};

export const EmptyState = ({ icon, title = 'Sin registros', description, action }) => (
    <div style={{
        textAlign: 'center', padding: '2.5rem 1rem', color: theme.colors.textMuted,
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.6rem'
    }}>
        <div style={{ fontSize: '2rem', color: '#475569' }}>{icon || <FaInbox />}</div>
        <div style={{ fontWeight: 700, color: theme.colors.textSecondary, fontSize: '0.98rem' }}>{title}</div>
        {description && <div style={{ fontSize: '0.84rem', maxWidth: 360 }}>{description}</div>}
        {action && <div style={{ marginTop: '0.5rem' }}>{action}</div>}
    </div>
);

const SkeletonBar = styled.div`
  height: ${p => p.$h || '16px'};
  width: ${p => p.$w || '100%'};
  border-radius: ${p => p.$r || '8px'};
  background: linear-gradient(90deg, rgba(30,41,59,0.7) 25%, rgba(51,65,85,0.75) 50%, rgba(30,41,59,0.7) 75%);
  background-size: 200% 100%;
  animation: ${shimmer} 1.3s infinite linear;
`;

export const SkeletonLoader = ({ variant = 'page', rows = 4 }) => {
    if (variant === 'table') {
        return (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', padding: '1rem' }}>
                {Array.from({ length: rows }).map((_, i) => <SkeletonBar key={i} $h="38px" $r="10px" />)}
            </div>
        );
    }
    return (
        <div style={{ padding: 'clamp(1rem, 2.5vw, 2rem)', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <SkeletonBar $h="52px" $w="42%" $r="14px" />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                {Array.from({ length: 4 }).map((_, i) => <SkeletonBar key={i} $h="96px" $r="16px" />)}
            </div>
            <SkeletonBar $h="260px" $r="18px" />
        </div>
    );
};

const DesktopTableWrap = styled.div`
  display: none;
  @media (min-width: 768px) {
    display: block;
    width: 100%;
    overflow-x: auto;
    border-radius: ${theme.radii.md};
    border: 1px solid ${theme.colors.border};
  }
  table {
    width: 100%;
    border-collapse: collapse;
    th, td {
      padding: 0.72rem 0.9rem;
      text-align: left;
      font-size: 0.84rem;
      color: ${theme.colors.textSecondary};
      border-bottom: 1px solid rgba(255, 255, 255, 0.05);
      font-variant-numeric: tabular-nums;
    }
    th {
      background: rgba(15, 23, 42, 0.85);
      color: ${theme.colors.textMuted};
      font-size: 0.72rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      font-weight: 700;
    }
    tbody tr:hover td { background: rgba(255, 255, 255, 0.03); }
  }
`;

const MobileCardsWrap = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  @media (min-width: 768px) { display: none; }
`;

export const ResponsiveTable = ({ columns = [], data = [], keyExtractor, emptyTitle = 'Sin datos' }) => {
    if (!data || data.length === 0) return <EmptyState title={emptyTitle} />;
    return (
        <>
            <DesktopTableWrap>
                <table>
                    <thead>
                        <tr>
                            {columns.map(col => (
                                <th key={col.key} style={{ textAlign: col.align || 'left' }}>{col.label}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((row, idx) => (
                            <tr key={keyExtractor ? keyExtractor(row, idx) : idx}>
                                {columns.map(col => (
                                    <td key={col.key} style={{ textAlign: col.align || 'left' }}>
                                        {col.render ? col.render(row) : row[col.key]}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </DesktopTableWrap>
            <MobileCardsWrap>
                {data.map((row, idx) => (
                    <Card key={keyExtractor ? keyExtractor(row, idx) : idx} $padding="0.9rem">
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                            {columns.map(col => (
                                <div key={col.key} style={{ display: 'flex', justifyContent: 'space-between', gap: '0.75rem', fontSize: '0.84rem' }}>
                                    <span style={{ color: theme.colors.textMuted, fontWeight: 600 }}>{col.label}</span>
                                    <span style={{ color: theme.colors.text, textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>
                                        {col.render ? col.render(row) : row[col.key]}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </Card>
                ))}
            </MobileCardsWrap>
        </>
    );
};
