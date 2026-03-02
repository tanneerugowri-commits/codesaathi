import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAppContext } from '../context/AppContext';

const Signup = () => {
    const navigate = useNavigate();
    const { login } = useAppContext();
    const [formData, setFormData] = useState({ username: '', email: '', password: '', confirm: '' });
    const [error, setError] = useState('');

    const handleSignup = async (e) => {
        e.preventDefault();
        if (formData.password !== formData.confirm) {
            return setError('Passwords do not match');
        }

        try {
            const response = await fetch('http://localhost:5000/api/auth/signup', {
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
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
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
                Sign Up
            </div>

            <div style={{ display: 'flex', flex: 1, alignItems: 'center', justifyContent: 'center', padding: '0 40px' }}>
                <div style={{ flex: 1, maxWidth: 400, marginRight: '10vw' }} className="fade-in">
                    <form onSubmit={handleSignup} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                        {error && <div style={{ color: '#ff6b6b', fontSize: '0.9rem' }}>{error}</div>}
                        <div>
                            <input
                                type="text"
                                placeholder="Username"
                                value={formData.username}
                                onChange={e => setFormData({ ...formData, username: e.target.value })}
                                required
                            />
                        </div>
                        <div>
                            <input
                                type="email"
                                placeholder="Email"
                                value={formData.email}
                                onChange={e => setFormData({ ...formData, email: e.target.value })}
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
                        <div>
                            <input
                                type="password"
                                placeholder="Confirm Password"
                                value={formData.confirm}
                                onChange={e => setFormData({ ...formData, confirm: e.target.value })}
                                required
                            />
                        </div>

                        <button type="submit" style={{ marginTop: 10, alignSelf: 'flex-start', padding: '12px 32px' }}>
                            Create Account
                        </button>
                    </form>
                </div>

                <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' }} className="fade-in">
                    <button
                        onClick={() => navigate('/login')}
                        style={{
                            background: 'transparent',
                            border: '2px solid #5a0f1c',
                            color: '#f0f0f0',
                            padding: '16px 40px',
                            fontSize: '1.2rem',
                            borderRadius: '24px',
                        }}
                    >
                        Log In
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

export default Signup;
