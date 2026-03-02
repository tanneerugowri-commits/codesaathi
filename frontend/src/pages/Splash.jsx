import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const Splash = () => {
    const navigate = useNavigate();
    const audioRef = useRef(null);

    useEffect(() => {
        // Create soft click sound synthetically
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (AudioContext) {
            const ctx = new AudioContext();
            audioRef.current = () => {
                const osc = ctx.createOscillator();
                const gainNode = ctx.createGain();
                osc.connect(gainNode);
                gainNode.connect(ctx.destination);
                osc.type = 'sine';
                osc.frequency.setValueAtTime(400, ctx.currentTime);
                osc.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.1);
                gainNode.gain.setValueAtTime(1, ctx.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
                osc.start(ctx.currentTime);
                osc.stop(ctx.currentTime + 0.1);
            };
        }
    }, []);

    const handleClick = () => {
        if (audioRef.current) audioRef.current();
        navigate('/login');
    };

    return (
        <motion.div
            onClick={handleClick}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
            style={{
                width: '100%',
                minHeight: '100vh',
                backgroundColor: '#4c602a',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
            }}
        >
            <motion.h1
                className="aura-glow"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1, ease: 'easeOut' }}
                style={{
                    fontFamily: "'Cormorant', serif",
                    color: '#5a0f1c',
                    fontSize: '5rem',
                    letterSpacing: '4px',
                    userSelect: 'none',
                }}
            >
                Code Saathi
            </motion.h1>
        </motion.div>
    );
};

export default Splash;
