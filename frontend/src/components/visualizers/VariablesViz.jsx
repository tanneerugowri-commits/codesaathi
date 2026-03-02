import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const VariablesViz = () => {
    const [val, setVal] = useState(10);

    useEffect(() => {
        const interval = setInterval(() => {
            setVal(prev => prev >= 30 ? 10 : prev + 10);
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24 }}>
            <div style={{ fontSize: '1.2rem', fontFamily: 'monospace' }}>
                <span style={{ color: '#6fa8ff' }}>int</span> codeScore = {val};
            </div>

            <motion.div
                key={val}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 12 }}
                style={{
                    width: 150,
                    height: 150,
                    background: 'var(--text-primary)',
                    borderRadius: '24px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: 'var(--shadow-glow)',
                    color: '#fff'
                }}
            >
                <span style={{ fontSize: '1rem', opacity: 0.8, marginBottom: 8 }}>codeScore</span>
                <span style={{ fontSize: '3rem', fontWeight: 700 }}>{val}</span>
            </motion.div>
            <div style={{ opacity: 0.7, fontStyle: 'italic', fontSize: '0.9rem' }}>Watch the variable box re-label its contents.</div>
        </div>
    );
};

export default VariablesViz;
