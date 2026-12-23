import React, { Suspense, lazy } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { FaBan, FaExclamationTriangle } from 'react-icons/fa';
// @ts-ignore
import { useAuth } from './context/AuthContext';
// @ts-ignore
import Sidebar, { MobileBottomBar } from './components/Sidebar';
// @ts-ignore
import Header from './components/Header';
// @ts-ignore
import Login from './pages/Login';
// @ts-ignore
import { SkeletonLoader } from './components/ui';
// @ts-ignore
import { ToastProvider } from './components/ui/ToastContext';
import './index.css';

// Code-splitting por ruta para carga inicial rápida y transiciones fluidas
// @ts-ignore
const MainMenu = lazy(() => import('./pages/MainMenu'));
// @ts-ignore
const Inventory = lazy(() => import('./pages/Inventory'));
// @ts-ignore
const InventoryHistory = lazy(() => import('./pages/InventoryHistory'));
// @ts-ignore
const Users = lazy(() => import('./pages/Users'));
// @ts-ignore
const Clients = lazy(() => import('./pages/Clients'));
// @ts-ignore
const Billing = lazy(() => import('./pages/Billing'));
// @ts-ignore
const Reports = lazy(() => import('./pages/Reports'));
// @ts-ignore
const Invoices = lazy(() => import('./pages/Invoices'));
// @ts-ignore
const ClientMovements = lazy(() => import('./pages/ClientMovements'));

const ProtectedRoute = ({ children, roles }: { children: JSX.Element; roles?: string[] }) => {
  const { user, loading } = useAuth();
  if (loading) return <SkeletonLoader variant="page" />;
  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role)) {
    return (
      <div style={{ padding: '3rem', textAlign: 'center', color: 'white', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
        <FaBan size={42} color="#f87171" />
        <h2 style={{ color: '#f87171', margin: 0 }}>Acceso Restringido</h2>
        <p style={{ color: '#94a3b8', margin: 0 }}>No tienes permisos para ver esta sección.</p>
      </div>
    );
  }
  return children;
};

class ErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean }> {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() { return { hasError: true }; }
  componentDidCatch(error: any, errorInfo: any) { console.error('Global Error Boundary:', error, errorInfo); }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '4rem', textAlign: 'center', color: 'white', background: '#0f172a', height: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '1rem' }}>
          <FaExclamationTriangle size={48} color="#fbbf24" />
          <h2 style={{ margin: 0 }}>Algo salió mal en la aplicación.</h2>
          <p style={{ color: '#94a3b8', maxWidth: '480px', margin: 0 }}>Se detectó un error inesperado. Puedes recargar para continuar operando con normalidad.</p>
          <button onClick={() => (window.location.href = '/')} className="btn-primary-glow" style={{ marginTop: '1rem', padding: '0.85rem 1.75rem' }}>
            Reiniciar Aplicación
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = React.useState(false);
  const location = useLocation();
  const { user } = useAuth();

  // Auto-Update Sentinel
  React.useEffect(() => {
    let currentBootTime: string | null = null;
    let isChecking = false;

    const checkServerVersion = async () => {
      if (isChecking) return;
      isChecking = true;
      try {
        const res = await fetch('/api/version', { cache: 'no-store' });
        if (res.ok) {
          const data = await res.json();
          if (data.bootTime) {
            if (currentBootTime && currentBootTime !== data.bootTime) {
              if ('caches' in window) {
                try {
                  const keys = await caches.keys();
                  await Promise.all(keys.map(k => caches.delete(k)));
                } catch {}
              }
              window.location.reload();
              return;
            }
            currentBootTime = data.bootTime;
          }
        }
      } catch {
        // Red no disponible temporalmente
      } finally {
        isChecking = false;
      }
    };

    checkServerVersion();
    const interval = setInterval(checkServerVersion, 45000);
    const onFocusOrVisible = () => { if (document.visibilityState === 'visible') checkServerVersion(); };
    window.addEventListener('focus', onFocusOrVisible);
    document.addEventListener('visibilitychange', onFocusOrVisible);

    return () => {
      clearInterval(interval);
      window.removeEventListener('focus', onFocusOrVisible);
      document.removeEventListener('visibilitychange', onFocusOrVisible);
    };
  }, []);

  if (location.pathname === '/login') {
    return (
      <ToastProvider>
        <Routes><Route path="/login" element={<Login />} /></Routes>
      </ToastProvider>
    );
  }

  if (!user) {
    return (
      <ToastProvider>
        <Routes><Route path="*" element={<Login />} /></Routes>
      </ToastProvider>
    );
  }

  return (
    <ErrorBoundary>
      <ToastProvider>
        <div className="app-container">
          <div
            className={`sidebar-overlay ${isSidebarOpen ? 'active' : ''}`}
            onClick={() => setIsSidebarOpen(false)}
          />

          <div className={`app-sidebar ${isSidebarOpen ? 'open' : ''} ${isSidebarCollapsed ? 'collapsed' : ''}`}>
            <Sidebar
              isOpen={isSidebarOpen}
              onClose={() => setIsSidebarOpen(false)}
              collapsed={isSidebarCollapsed}
              onToggleCollapse={() => setIsSidebarCollapsed(c => !c)}
            />
          </div>

          <div className={`app-main ${isSidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
            <Header onMenuClick={() => setIsSidebarOpen(true)} />

            <main key={location.pathname} className="animate-page" style={{ flex: 1, position: 'relative' }}>
              <Suspense fallback={<SkeletonLoader variant="page" />}>
                <Routes>
                  <Route path="/" element={<ProtectedRoute><MainMenu /></ProtectedRoute>} />
                  <Route path="/billing" element={<ProtectedRoute><Billing /></ProtectedRoute>} />
                  <Route path="/clients" element={<ProtectedRoute><Clients /></ProtectedRoute>} />
                  <Route path="/inventory" element={<ProtectedRoute><Inventory /></ProtectedRoute>} />
                  <Route path="/inventory/history" element={<ProtectedRoute><InventoryHistory /></ProtectedRoute>} />
                  <Route path="/reports" element={<ProtectedRoute roles={['admin']}><Reports /></ProtectedRoute>} />
                  <Route path="/users" element={<ProtectedRoute roles={['admin']}><Users /></ProtectedRoute>} />
                  <Route path="/invoices" element={<ProtectedRoute roles={['admin', 'cajero']}><Invoices /></ProtectedRoute>} />
                  <Route path="/movements" element={<ProtectedRoute><ClientMovements /></ProtectedRoute>} />
                </Routes>
              </Suspense>
            </main>
          </div>

          <MobileBottomBar onOpenMore={() => setIsSidebarOpen(true)} />
        </div>
      </ToastProvider>
    </ErrorBoundary>
  );
}

export default App;
