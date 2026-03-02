import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const RecursionViz = () => {
    const [frames, setFrames] = useState([`main()`]);
    const [direction, setDirection] = useState('grow');

    useEffect(() => {
        let timeoutId;

        if (direction === 'grow' && frames.length < 5) {
            timeoutId = setTimeout(() => {
                setFrames([...frames, `factorial(${5 - frames.length})`]);
            }, 1000);
        } else if (direction === 'unwind' && frames.length > 1) {
            timeoutId = setTimeout(() => {
                setFrames(frames.slice(0, -1));
            }, 1000);
        } else {
            timeoutId = setTimeout(() => {
                setDirection(direction === 'grow' ? 'unwind' : 'grow');
            }, 1500);
        }

        return () => clearTimeout(timeoutId);
    }, [frames, direction]);

    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
            {/* Code Snippet */}
            <div style={{ fontFamily: 'monospace', padding: '16px 24px', background: 'rgba(0,0,0,0.05)', borderRadius: 12 }}>
                <div><span style={{ color: '#c678dd' }}>int</span> factorial(<span style={{ color: '#6fa8ff' }}>int</span> n) {'{'}</div>
                <div style={{ marginLeft: 16 }}>
                    <span style={{ color: '#c678dd' }}>if</span> (n == <span style={{ color: '#d19a66' }}>1</span>) <span style={{ color: '#c678dd' }}>return</span> <span style={{ color: '#d19a66' }}>1</span>;
                </div>
                <div style={{ marginLeft: 16, borderBottom: '2px solid rgba(111,168,255,0.4)', paddingBottom: 2 }}>
                    <span style={{ color: '#c678dd' }}>return</span> n * factorial(n - <span style={{ color: '#d19a66' }}>1</span>);
                </div>
                <div>{'}'}</div>
            </div>

            <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>Call Stack</div>

            <div style={{ height: 260, width: 220, borderTop: 'none', borderRight: '4px solid var(--text-primary)', borderLeft: '4px solid var(--text-primary)', borderBottom: '4px solid var(--text-primary)', borderRadius: '0 0 12px 12px', display: 'flex', flexDirection: 'column-reverse', padding: 8, background: 'rgba(0,0,0,0.02)', gap: 4 }}>
                <AnimatePresence>
                    {frames.map((frame, i) => (
                        <motion.div
                            key={frame + i}
                            initial={{ opacity: 0, y: -20, scale: 0.9 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, x: 20, scale: 0.9 }}
                            transition={{ duration: 0.3 }}
                            style={{
                                background: i === frames.length - 1 ? 'var(--text-primary)' : 'var(--bg-secondary)',
                                color: '#fff',
                                padding: '12px',
                                borderRadius: '8px',
                                textAlign: 'center',
                                fontFamily: 'monospace',
                                fontSize: i === frames.length - 1 ? '1.1rem' : '1rem',
                                fontWeight: i === frames.length - 1 ? 700 : 400,
                                boxShadow: i === frames.length - 1 ? '0 0 15px rgba(255,255,255,0.2)' : 'none',
                            }}
                        >
                            {frame}
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            <div style={{ opacity: 0.8, fontStyle: 'italic', maxWidth: 350, textAlign: 'center' }}>
                {direction === 'grow'
                    ? "Adding frames to stack until base case..."
                    : "Base case reached! Unwinding the stack..."}
            </div>
        </div>
    );
};

export default RecursionViz;
