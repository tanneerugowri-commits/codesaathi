import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from '../context/AppContext';
import { Code2, BookOpen, AlertTriangle, Settings2 } from 'lucide-react';

import CodeLab from '../components/CodeLab';
import LearnIt from '../components/LearnIt';
import ErrorHelper from '../components/ErrorHelper';

const Dashboard = () => {
    const { language, changeLanguage } = useAppContext();
    const [activeTab, setActiveTab] = useState('home');

    const cards = [
        { id: 'lang', title: 'Language', icon: <Settings2 size={24} />, action: null },
        { id: 'code', title: 'Code#', icon: <Code2 size={24} />, action: () => setActiveTab('code') },
        { id: 'learn', title: 'Learn It', icon: <BookOpen size={24} />, action: () => setActiveTab('learn') },
        { id: 'error', title: 'Error Helper', icon: <AlertTriangle size={24} />, action: () => setActiveTab('error') },
    ];

    return (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', width: '100%', maxWidth: '1200px', margin: '0 auto', padding: '0 40px', paddingBottom: '100px' }}>

            {/* Feature Menu */}
            <div style={{ display: 'flex', gap: 20, marginTop: 40, overflowX: 'auto', paddingBottom: 20 }}>
                {cards.map(card => {
                    const isLangCard = card.id === 'lang';
                    return (
                        <motion.div
                            key={card.id}
                            onClick={card.action}
                            whileHover={{ y: -5, boxShadow: 'var(--shadow-glow)' }}
                            style={{
                                flex: 1,
                                minWidth: 200,
                                background: activeTab === card.id ? 'var(--bg-secondary)' : 'var(--bg-surface)',
                                color: activeTab === card.id ? '#f0f0f0' : 'var(--text-body)',
                                borderRadius: 'var(--border-radius)',
                                padding: '24px',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                gap: 12,
                                cursor: card.action ? 'pointer' : 'default',
                                boxShadow: 'var(--shadow-subtle)',
                                transition: 'background 0.3s ease, color 0.3s ease',
                            }}
                        >
                            <div style={{ color: 'var(--text-primary)' }}>
                                {card.icon}
                            </div>
                            <div style={{ fontWeight: 600, fontSize: '1.1rem' }}>{card.title}</div>
                            {isLangCard && (
                                <select
                                    value={language}
                                    onChange={(e) => changeLanguage(e.target.value)}
                                    style={{
                                        padding: '8px 12px',
                                        borderRadius: '8px',
                                        border: '1px solid var(--text-primary)',
                                        background: 'transparent',
                                        color: 'inherit',
                                        outline: 'none',
                                        fontFamily: "'Inter', sans-serif"
                                    }}
                                >
                                    <option value="c">C</option>
                                    <option value="python">Python</option>
                                </select>
                            )}
                        </motion.div>
                    );
                })}
            </div>

            <div style={{ flex: 1, marginTop: 40, display: 'flex', flexDirection: 'column' }}>
                <AnimatePresence mode="wait">
                    {activeTab === 'home' && (
                        <motion.div
                            key="home"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}
                        >
                            <h1 style={{ fontSize: '4rem', marginBottom: 20 }}>Hello!</h1>
                            <p style={{ fontSize: '1.2rem', lineHeight: '1.8', maxWidth: 600, opacity: 0.9 }}>
                                Your Code Cries, We Translate.<br />
                                Because Semicolons Deserve Respect.
                            </p>

                            <div style={{ marginTop: 60, maxWidth: 600 }}>
                                <h3 style={{ fontSize: '2rem', marginBottom: 16 }}>About</h3>
                                <p style={{ opacity: 0.8, lineHeight: 1.6 }}>
                                    Paste your code, and Mini Code Mentor will find errors, explain them simply,
                                    and help you fix them—no confusing compiler messages, no stress.
                                    Just clear guidance like a friendly senior sitting next to you.
                                </p>
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'code' && (
                        <motion.div key="code" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ flex: 1 }}>
                            <CodeLab onBack={() => setActiveTab('home')} />
                        </motion.div>
                    )}

                    {activeTab === 'learn' && (
                        <motion.div key="learn" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ flex: 1 }}>
                            <LearnIt onBack={() => setActiveTab('home')} />
                        </motion.div>
                    )}

                    {activeTab === 'error' && (
                        <motion.div key="error" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ flex: 1 }}>
                            <ErrorHelper onBack={() => setActiveTab('home')} />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default Dashboard;
