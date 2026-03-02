import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAppContext } from '../context/AppContext';

const Login = () => {
    const navigate = useNavigate();
    const { login } = useAppContext();
    const [formData, setFormData] = useState({ usernameOrEmail: '', password: '' });
    const [error, setError] = useState('');

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch('http://localhost:5000/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            const data = await response.json();
            if (response.ok) {
                login(data.user, data.token);
                navigate('/dashboard');
            } else {
                setError(data.error);
            }
        } catch (err) {
            setError('Failed to connect to server');
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            style={{
                display: 'flex',
                minHeight: '100vh',
                width: '100%',
                position: 'relative',
                background: 'var(--bg-primary)',
                color: '#f0f0f0',
            }}
        >
            <div style={{ position: 'absolute', top: 32, right: 40, fontFamily: "'Cormorant', serif", color: '#5a0f1c', fontSize: '1.5rem', fontWeight: 600 }}>
                Code Saathi
            </div>

            <div style={{ position: 'absolute', top: 36, left: 40, fontFamily: "'Cormorant', serif", color: '#f0f0f0', fontSize: '2.5rem' }}>
                Log In
            </div>

            <div style={{ display: 'flex', flex: 1, alignItems: 'center', justifyContent: 'center', padding: '0 40px' }}>
                <div style={{ flex: 1, maxWidth: 400, marginRight: '10vw' }} className="fade-in">
                    <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                        {error && <div style={{ color: '#ff6b6b', fontSize: '0.9rem' }}>{error}</div>}
                        <div>
                            <input
                                type="text"
                                placeholder="Username or Email"
                                value={formData.usernameOrEmail}
                                onChange={e => setFormData({ ...formData, usernameOrEmail: e.target.value })}
                                required
                            />
                        </div>
                        <div>
                            <input
                                type="password"
                                placeholder="Password"
                                value={formData.password}
                                onChange={e => setFormData({ ...formData, password: e.target.value })}
                                required
                            />
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                            <span style={{ cursor: 'pointer', fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)', textDecoration: 'underline' }}>
                                Forgot Password?
                            </span>
                        </div>
                        <button type="submit" style={{ marginTop: 10, alignSelf: 'flex-start', padding: '12px 32px' }}>
                            Log In
                        </button>
                    </form>
                </div>

                <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' }} className="fade-in">
                    <button
                        onClick={() => navigate('/signup')}
                        style={{
                            background: 'transparent',
                            border: '2px solid #5a0f1c',
                            color: '#f0f0f0',
                            padding: '16px 40px',
                            fontSize: '1.2rem',
                            borderRadius: '24px',
                        }}
                    >
                        Create an Account
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

export default Login;
