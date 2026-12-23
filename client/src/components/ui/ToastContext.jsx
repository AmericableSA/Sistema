import React, { createContext, useContext, useState, useCallback } from 'react';
import styled, { keyframes } from 'styled-components';
import { FaCheckCircle, FaExclamationCircle, FaExclamationTriangle, FaInfoCircle, FaTimes } from 'react-icons/fa';

const ToastContext = createContext(null);

const slideIn = keyframes`from { opacity: 0; transform: translateX(24px); } to { opacity: 1; transform: translateX(0); }`;

const Stack = styled.div`
  position: fixed;
  top: 1rem;
  right: 1rem;
  z-index: 2000;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  max-width: min(360px, calc(100vw - 2rem));
`;

const COLORS = {
    success: { bg: 'rgba(16, 185, 129, 0.92)', icon: <FaCheckCircle /> },
    error: { bg: 'rgba(239, 68, 68, 0.94)', icon: <FaExclamationCircle /> },
    warning: { bg: 'rgba(245, 158, 11, 0.94)', icon: <FaExclamationTriangle /> },
    info: { bg: 'rgba(59, 130, 246, 0.94)', icon: <FaInfoCircle /> }
};

const ToastItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0.75rem 1rem;
  border-radius: 12px;
  color: #fff;
  font-size: 0.86rem;
  font-weight: 600;
  background: ${p => (COLORS[p.$type] || COLORS.info).bg};
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.35);
  animation: ${slideIn} 0.2s ease-out;
`;

export const ToastProvider = ({ children }) => {
    const [toasts, setToasts] = useState([]);

    const removeToast = useCallback((id) => {
        setToasts(prev => prev.filter(t => t.id !== id));
    }, []);

    const push = useCallback((type, message, duration = 3800) => {
        const id = Date.now() + Math.random();
        setToasts(prev => [...prev.slice(-3), { id, type, message }]);
        if (duration > 0) {
            setTimeout(() => removeToast(id), duration);
        }
    }, [removeToast]);

    const toast = {
        success: (msg, ms) => push('success', msg, ms),
        error: (msg, ms) => push('error', msg, ms),
        warning: (msg, ms) => push('warning', msg, ms),
        info: (msg, ms) => push('info', msg, ms)
    };

    return (
        <ToastContext.Provider value={toast}>
            {children}
            <Stack>
                {toasts.map(t => (
                    <ToastItem key={t.id} $type={t.type}>
                        {(COLORS[t.type] || COLORS.info).icon}
                        <span style={{ flex: 1 }}>{t.message}</span>
                        <button
                            onClick={() => removeToast(t.id)}
                            style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', padding: 2 }}
                        >
                            <FaTimes />
                        </button>
                    </ToastItem>
                ))}
            </Stack>
        </ToastContext.Provider>
    );
};

export const useToast = () => {
    const ctx = useContext(ToastContext);
    if (!ctx) {
        return {
            success: (m) => console.log(m),
            error: (m) => console.error(m),
            warning: (m) => console.warn(m),
            info: (m) => console.info(m)
        };
    }
    return ctx;
};
