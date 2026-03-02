import React, { useState } from 'react';
import { Moon, Sun, User } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const Navbar = () => {
    const { theme, toggleTheme, user, logout } = useAppContext();
    const [dropdownOpen, setDropdownOpen] = useState(false);

    return (
        <nav style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '20px 40px',
            background: 'var(--bg-primary)',
            color: 'var(--text-primary)'
        }}>
            <div style={{ fontFamily: "'Cormorant', serif", fontSize: '1.5rem', fontWeight: 700, letterSpacing: '2px' }}>
                CODE SAATHI
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 24, position: 'relative' }}>
                <button
                    onClick={toggleTheme}
                    style={{ background: 'transparent', padding: 8, color: 'var(--text-body)' }}
                    title="Toggle Dark Mode"
                >
                    {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                </button>

                <div style={{ position: 'relative' }}>
                    <button
                        onClick={() => setDropdownOpen(!dropdownOpen)}
                        style={{
                            background: 'rgba(255,255,255,0.1)',
                            borderRadius: '50%',
                            padding: 8,
                            display: 'flex',
                            color: 'var(--text-body)'
                        }}
                    >
                        <User size={20} />
                    </button>

                    {dropdownOpen && (
                        <div style={{
                            position: 'absolute',
                            top: '100%',
                            right: 0,
                            marginTop: '10px',
                            padding: '16px',
                            background: 'var(--bg-surface)',
                            borderRadius: 'var(--border-radius)',
                            boxShadow: 'var(--shadow-subtle)',
                            minWidth: 200,
                            zIndex: 50
                        }}>
                            {user ? (
                                <>
                                    <div style={{ fontWeight: 600, marginBottom: 4 }}>{user.username}</div>
                                    <div style={{ fontSize: '0.85rem', opacity: 0.8, marginBottom: 16 }}>{user.email}</div>
                                    <button onClick={logout} style={{ width: '100%' }}>Logout</button>
                                </>
                            ) : (
                                <div style={{ fontSize: '0.9rem' }}>Not logged in</div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
