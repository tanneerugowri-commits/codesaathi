import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const ArraysViz = () => {
    const [activeIdx, setActiveIdx] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIdx(prev => prev >= 4 ? 0 : prev + 1);
        }, 1200);
        return () => clearInterval(interval);
    }, []);

    const arr = [12, 45, 7, 89, 23];

    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 40 }}>
            <div style={{ fontFamily: 'monospace', fontSize: '1.2rem', padding: '16px 24px', background: 'rgba(0,0,0,0.05)', borderRadius: 12 }}>
                <div><span style={{ color: '#6fa8ff' }}>int</span> arr[<span style={{ color: '#d19a66' }}>5</span>] = {'{'}12, 45, 7, 89, 23{'}'};</div>
                <div style={{ marginTop: 8 }}>
                    <span style={{ color: '#c678dd' }}>int</span> val = arr[<span style={{ color: '#d19a66', fontWeight: 700 }}>{activeIdx}</span>];
                </div>
            </div>

            <div style={{ display: 'flex', border: '3px solid var(--text-primary)', borderRadius: '12px', overflow: 'hidden', boxShadow: 'var(--shadow-subtle)' }}>
                {arr.map((val, i) => (
                    <motion.div
                        key={i}
                        animate={{
                            backgroundColor: activeIdx === i ? 'var(--text-primary)' : 'var(--bg-surface)',
                            color: activeIdx === i ? '#fff' : 'var(--text-body)',
                            scale: activeIdx === i ? 1.05 : 1
                        }}
                        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            padding: '20px 24px',
                            borderRight: i < 4 ? '1px solid rgba(0,0,0,0.1)' : 'none',
                            minWidth: 80
                        }}
                    >
                        <div style={{ fontSize: '0.8rem', opacity: 0.6, marginBottom: 8, fontWeight: 700 }}>Idx {i}</div>
                        <div style={{ fontSize: '2rem', fontWeight: 700 }}>{val}</div>
                    </motion.div>
                ))}
            </div>

            <div style={{ fontSize: '0.9rem', fontStyle: 'italic', opacity: 0.8, maxWidth: 300, textAlign: 'center' }}>
                Array elements are stored sequentially in memory, meaning you can access them instantly via their index.
            </div>
        </div>
    );
};

export default ArraysViz;
