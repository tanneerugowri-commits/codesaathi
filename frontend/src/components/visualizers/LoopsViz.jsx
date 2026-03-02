import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const LoopsViz = () => {
    const [iteration, setIteration] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIteration(prev => prev >= 3 ? 0 : prev + 1);
        }, 1500);
        return () => clearInterval(interval);
    }, []);

    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 30 }}>
            {/* Code Snippet */}
            <div style={{ fontFamily: 'monospace', fontSize: '1.2rem', padding: 16, background: 'rgba(0,0,0,0.05)', borderRadius: 12 }}>
                <div><span style={{ color: '#c678dd' }}>for</span> (<span style={{ color: '#6fa8ff' }}>int</span> i = 0; i &lt; 4; i++) {'{'}</div>
                <div style={{ marginLeft: 24, padding: '4px 8px', borderRadius: 4, background: 'rgba(90, 15, 28, 0.1)', fontWeight: 700 }}>
                    printf(<span style={{ color: '#98c379' }}>"Iter %d"</span>, i);
                </div>
                <div>{'}'}</div>
            </div>

            {/* Animation */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
                {/* Circle path */}
                <div style={{ position: 'relative', width: 120, height: 120, borderTop: '4px solid var(--text-primary)', borderRight: '4px solid var(--text-primary)', borderBottom: '4px solid transparent', borderLeft: '4px solid var(--text-primary)', borderRadius: '50%', transform: `rotate(${iteration * 90}deg)`, transition: 'transform 0.5s ease-in-out' }}>
                    <div style={{ position: 'absolute', top: -10, left: '50%', transform: 'translateX(-50%)', width: 0, height: 0, borderLeft: '10px solid transparent', borderRight: '10px solid transparent', borderBottom: '16px solid var(--text-primary)' }} />
                </div>

                {/* Counter */}
                <motion.div
                    key={iteration}
                    initial={{ y: -10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    style={{ width: 80, height: 80, borderRadius: '50%', background: '#6fa8ff', color: '#1a1a1a', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}
                >
                    <span style={{ fontSize: '0.8rem', opacity: 0.8 }}>i =</span>
                    <span style={{ fontSize: '2rem' }}>{iteration}</span>
                </motion.div>
            </div>

            <div style={{ opacity: 0.7, fontStyle: 'italic', fontSize: '0.9rem' }}>
                Notice how the body repeatedly executes until <span style={{ fontFamily: 'monospace' }}>i &lt; 4</span> is false.
            </div>
        </div>
    );
};

export default LoopsViz;
