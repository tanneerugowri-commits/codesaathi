import React from 'react';
import { motion } from 'framer-motion';

const PointersViz = () => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 40, fontFamily: 'monospace' }}>
            <div style={{ fontSize: '1.2rem', padding: '16px 24px', background: 'rgba(0,0,0,0.05)', borderRadius: 12 }}>
                <div><span style={{ color: '#6fa8ff' }}>int</span> val = <span style={{ color: '#d19a66' }}>42</span>;</div>
                <div><span style={{ color: '#6fa8ff' }}>int</span> *ptr = &val;</div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 40, position: 'relative' }}>

                {/* Pointer Block */}
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    style={{ width: 140, height: 140, border: '2px solid var(--text-primary)', borderRadius: '12px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', position: 'relative' }}
                >
                    <div style={{ position: 'absolute', top: -14, background: 'var(--bg-surface)', padding: '0 8px', fontSize: '1.1rem', fontWeight: 'bold' }}>ptr</div>
                    <div style={{ position: 'absolute', bottom: -20, fontSize: '0.9rem', color: '#6fa8ff' }}>Addr: 0x2000</div>
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 1, type: 'spring' }}
                        style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)' }}
                    >
                        0x1000
                    </motion.div>
                </motion.div>

                {/* Arrow element simulating pointing */}
                <motion.div
                    initial={{ scaleX: 0, opacity: 0 }}
                    animate={{ scaleX: 1, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 1.5 }}
                    style={{ width: 100, height: 4, background: '#5a0f1c', position: 'relative', transformOrigin: 'left center' }}
                >
                    <div style={{ position: 'absolute', right: -4, top: -6, width: 0, height: 0, borderTop: '8px solid transparent', borderBottom: '8px solid transparent', borderLeft: '12px solid #5a0f1c' }} />
                </motion.div>

                {/* Value Block */}
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    style={{ width: 140, height: 140, background: 'var(--bg-secondary)', borderRadius: '12px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', position: 'relative', color: '#fff' }}
                >
                    <div style={{ position: 'absolute', top: -14, backgroundColor: 'var(--bg-surface)', color: 'var(--text-body)', padding: '0 8px', fontSize: '1.1rem', fontWeight: 'bold' }}>val</div>
                    <div style={{ position: 'absolute', bottom: -24, fontSize: '1.1rem', color: '#6fa8ff', background: 'var(--bg-surface)', padding: '2px 8px', borderRadius: '4px' }}>Addr: 0x1000</div>
                    <div style={{ fontSize: '3rem', fontWeight: 700, textShadow: '0 0 10px rgba(0,0,0,0.5)' }}>42</div>
                </motion.div>

            </div>

            <div style={{ marginTop: 20, opacity: 0.8, fontStyle: 'italic' }}>
                The pointer stored the <span style={{ fontWeight: 'bold' }}>memory address</span> of the variable, not its value.
            </div>
        </div>
    );
};

export default PointersViz;
