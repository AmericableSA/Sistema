import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaUser, FaLock, FaEye, FaEyeSlash, FaSignInAlt, FaBroadcastTower } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { Card, Input, Button } from '../components/ui';
import { useToast } from '../components/ui/ToastContext';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();
    const toast = useToast();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (submitting) return;
        setSubmitting(true);
        try {
            const res = await login(username.trim(), password);
            if (res.success) {
                toast.success('Sesión iniciada correctamente.');
                navigate('/');
            } else {
                toast.error(res.error || 'Credenciales incorrectas.');
            }
        } catch {
            toast.error('Error de conexión con el servidor.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div style={{
            minHeight: '100vh',
            width: '100%',
            padding: '1.25rem',
            background: 'radial-gradient(circle at top right, #1e293b 0%, #0f172a 65%, #020617 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            overflow: 'hidden'
        }}>
            <div style={{ position: 'absolute', top: '-12%', right: '-12%', width: '42vw', height: '42vw', borderRadius: '50%', background: '#3b82f6', filter: 'blur(110px)', opacity: 0.16, pointerEvents: 'none' }} />
            <div style={{ position: 'absolute', bottom: '-12%', left: '-12%', width: '36vw', height: '36vw', borderRadius: '50%', background: '#8b5cf6', filter: 'blur(110px)', opacity: 0.16, pointerEvents: 'none' }} />

            <Card
                $padding="clamp(1.5rem, 4vw, 2.5rem)"
                style={{ width: '100%', maxWidth: '410px', zIndex: 10, borderColor: 'rgba(255,255,255,0.1)' }}
            >
                <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
                    <div style={{
                        width: 84, height: 84, margin: '0 auto 1rem', borderRadius: '20px',
                        background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '10px'
                    }}>
                        <img
                            src="/logo.png"
                            alt="Americable"
                            style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                            onError={(e) => { e.currentTarget.style.display = 'none'; }}
                        />
                    </div>
                    <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#f8fafc', margin: '0 0 0.3rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                        <FaBroadcastTower color="#3b82f6" size={20} /> Ameri-Cable
                    </h1>
                    <p style={{ color: '#94a3b8', fontSize: '0.88rem', margin: 0 }}>Sistema de Gestión POS y Facturación</p>
                </div>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
                    <div>
                        <label style={{ display: 'block', color: '#cbd5e1', marginBottom: '0.4rem', fontSize: '0.82rem', fontWeight: 700, textTransform: 'uppercase' }}>
                            Usuario
                        </label>
                        <div style={{ position: 'relative' }}>
                            <FaUser style={{ position: 'absolute', left: '0.9rem', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
                            <Input
                                type="text"
                                value={username}
                                onChange={e => setUsername(e.target.value)}
                                placeholder="Ingrese su usuario"
                                autoComplete="username"
                                required
                                style={{ paddingLeft: '2.5rem' }}
                            />
                        </div>
                    </div>

                    <div>
                        <label style={{ display: 'block', color: '#cbd5e1', marginBottom: '0.4rem', fontSize: '0.82rem', fontWeight: 700, textTransform: 'uppercase' }}>
                            Contraseña
                        </label>
                        <div style={{ position: 'relative' }}>
                            <FaLock style={{ position: 'absolute', left: '0.9rem', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
                            <Input
                                type={showPassword ? 'text' : 'password'}
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                placeholder="Ingrese su contraseña"
                                autoComplete="current-password"
                                required
                                style={{ paddingLeft: '2.5rem', paddingRight: '2.75rem' }}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(s => !s)}
                                aria-label="Mostrar u ocultar contraseña"
                                style={{
                                    position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)',
                                    background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', padding: 4
                                }}
                            >
                                {showPassword ? <FaEyeSlash /> : <FaEye />}
                            </button>
                        </div>
                    </div>

                    <Button
                        type="submit"
                        variant="primary"
                        loading={submitting}
                        icon={<FaSignInAlt />}
                        style={{ width: '100%', minHeight: '46px', marginTop: '0.35rem', fontSize: '0.95rem' }}
                    >
                        {submitting ? 'Ingresando...' : 'Iniciar Sesión'}
                    </Button>
                </form>

                <p style={{ textAlign: 'center', margin: '1.5rem 0 0', color: '#64748b', fontSize: '0.78rem' }}>
                    Ameri-Cable © 2026
                </p>
            </Card>
        </div>
    );
};

export default Login;
