import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search } from 'lucide-react';
import getVisualizer from './visualizers';

const LearnIt = ({ onBack }) => {
    const [query, setQuery] = useState('');
    const [topic, setTopic] = useState('variables');

    const handleSearch = (e) => {
        e.preventDefault();
        if (!query.trim()) return;
        setTopic(query.trim().toLowerCase());
    };

    const getExplanation = (currentTopic) => {
        if (currentTopic.includes('loop')) return "Loops help you repeat a set of statements until a specific condition is met. Think of it like running laps around a track until the coach says stop.";
        if (currentTopic.includes('pointer')) return "A pointer stores the memory address of another variable. Instead of holding a value directly, it 'points' to where the value is stored in memory.";
        if (currentTopic.includes('array')) return "An array is a collection of items stored at contiguous memory locations. It's like a tightly packed row of lockers, each numbered sequentially.";
        if (currentTopic.includes('recursion')) return "Recursion is when a function calls itself to solve smaller instances of the same problem. Think of nested Russian dolls, opening one inside the other until you reach the smallest doll (the base case).";
        if (currentTopic.includes('memory')) return "Memory allocation sets aside space in RAM for your variables. Dynamic memory allocation happens at runtime.";
        return "Variables are containers for storing data values. In programming, they act like labeled boxes where you can keep your data and change it later.";
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 20 }}>
            {/* Header element */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 style={{ fontSize: '1.8rem' }}>Learn It</h2>
                <button onClick={onBack} style={{ background: 'transparent', color: 'var(--text-body)', border: '1px solid var(--text-body)' }}>
                    Back
                </button>
            </div>

            <div style={{ display: 'flex', gap: 20, flex: 1, height: '60vh' }}>

                {/* Search Panel */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 20 }}>
                    <form onSubmit={handleSearch} style={{ display: 'flex', gap: 10 }}>
                        <input
                            type="text"
                            placeholder="Search concepts (e.g. pointer, loop, array)"
                            value={query}
                            onChange={e => setQuery(e.target.value)}
                            style={{ flex: 1, padding: '12px 16px', borderRadius: '24px' }}
                        />
                        <button type="submit" style={{ borderRadius: '24px', padding: '12px 24px', display: 'flex', alignItems: 'center', gap: 6 }}>
                            <Search size={16} /> Search
                        </button>
                    </form>

                    <div style={{
                        background: 'var(--bg-surface)',
                        borderRadius: '12px',
                        padding: 24,
                        boxShadow: 'var(--shadow-subtle)',
                        border: '1px solid rgba(0,0,0,0.1)',
                        flex: 1
                    }}>
                        <h3 style={{ fontSize: '1.4rem', marginBottom: 16, textTransform: 'capitalize' }}>
                            Concept: {topic || 'Variables'}
                        </h3>
                        <p style={{ lineHeight: 1.8, fontSize: '1.1rem', opacity: 0.9 }}>
                            {getExplanation(topic)}
                        </p>
                    </div>
                </div>

                {/* Visualizer Panel */}
                <div style={{
                    flex: 2,
                    background: 'var(--bg-surface)',
                    borderRadius: '12px',
                    padding: 24,
                    boxShadow: 'var(--shadow-glow)',
                    border: '1px solid rgba(111, 168, 255, 0.4)',
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden'
                }}>
                    <h4 style={{ position: 'absolute', top: 20, left: 24, opacity: 0.6, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: 1 }}>
                        Visual Mentor Mode
                    </h4>

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={topic}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.3 }}
                            style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                        >
                            {getVisualizer(topic)}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default LearnIt;
