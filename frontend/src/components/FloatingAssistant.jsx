import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const FloatingAssistant = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { id: 1, text: "Hi! I'm Saathi, your Mini Code Mentor. Ask me about loops, variables, pointers, or paste an error!", sender: 'saathi' }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);

    const panelRef = useRef(null);
    const messagesEndRef = useRef(null);

    // Close on Outside Click
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (panelRef.current && !panelRef.current.contains(e.target) && isOpen) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isOpen]);

    // Close on ESC
    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === 'Escape' && isOpen) setIsOpen(false);
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [isOpen]);

    // Auto-scroll
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isTyping]);

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMsg = { id: Date.now(), text: input, sender: 'user' };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsTyping(true);

        try {
            const res = await fetch('http://localhost:5000/api/saathi/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: userMsg.text })
            });
            const data = await res.json();

            setMessages(prev => [...prev, { id: Date.now(), text: data.reply, sender: 'saathi' }]);
        } catch (err) {
            setMessages(prev => [...prev, { id: Date.now(), text: "I'm having trouble connecting to my brain right now.", sender: 'saathi' }]);
        } finally {
            setIsTyping(false);
        }
    };

    return (
        <div style={{ position: 'fixed', bottom: 30, right: 30, zIndex: 1000, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 16 }}>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        ref={panelRef}
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        transition={{ duration: 0.2 }}
                        style={{
                            width: 350,
                            height: 500,
                            background: 'var(--bg-surface)',
                            borderRadius: 'var(--border-radius)',
                            boxShadow: 'var(--shadow-glow)',
                            display: 'flex',
                            flexDirection: 'column',
                            overflow: 'hidden'
                        }}
                    >
                        {/* Header */}
                        <div style={{ padding: '16px', background: 'var(--bg-primary)', color: 'var(--text-inverse)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ fontFamily: "'Cormorant', serif", fontWeight: 700, fontSize: '1.2rem' }}>Saathi</div>
                            <button
                                onClick={() => setIsOpen(false)}
                                style={{ padding: 4, background: 'transparent' }}
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Messages */}
                        <div style={{ flex: 1, padding: 16, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 12 }}>
                            {messages.map(m => (
                                <motion.div
                                    key={m.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    style={{
                                        alignSelf: m.sender === 'user' ? 'flex-end' : 'flex-start',
                                        background: m.sender === 'user' ? 'var(--text-primary)' : 'rgba(0,0,0,0.05)',
                                        color: m.sender === 'user' ? '#fff' : 'var(--text-body)',
                                        padding: '10px 14px',
                                        borderRadius: m.sender === 'user' ? '12px 12px 0 12px' : '12px 12px 12px 0',
                                        maxWidth: '85%',
                                        lineHeight: 1.4,
                                        fontSize: '0.95rem'
                                    }}
                                >
                                    {m.text}
                                </motion.div>
                            ))}
                            {isTyping && (
                                <div style={{ alignSelf: 'flex-start', fontSize: '0.85rem', opacity: 0.6, paddingLeft: 10 }}>
                                    Saathi is thinking...
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input area */}
                        <div style={{ padding: 16, borderTop: '1px solid rgba(0,0,0,0.1)', display: 'flex', gap: 10 }}>
                            <input
                                type="text"
                                value={input}
                                onChange={e => setInput(e.target.value)}
                                onKeyDown={e => e.key === 'Enter' && handleSend()}
                                placeholder="Ask me anything..."
                                style={{ flex: 1, borderRadius: 20, padding: '10px 16px', border: '1px solid rgba(0,0,0,0.1)' }}
                            />
                            <button onClick={handleSend} style={{ width: 44, height: 44, borderRadius: '50%', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <Send size={18} />
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.button
                onClick={() => setIsOpen(!isOpen)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{
                    width: 60,
                    height: 60,
                    borderRadius: '50%',
                    background: 'var(--bg-primary)',
                    color: '#fff',
                    boxShadow: 'var(--shadow-glow)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: "'Cormorant', serif",
                    fontSize: '1rem',
                    fontWeight: 700,
                    padding: 0
                }}
            >
                Saathi
            </motion.button>
        </div>
    );
};

export default FloatingAssistant;
