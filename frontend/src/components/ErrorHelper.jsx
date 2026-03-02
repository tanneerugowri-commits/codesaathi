import React, { useState } from 'react';
import Editor from '@monaco-editor/react';
import { Play, Lightbulb } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const ErrorHelper = ({ onBack }) => {
    const { language, theme } = useAppContext();
    const [code, setCode] = useState('');

    // Hint State
    const [hintLevel, setHintLevel] = useState(0);
    const [hintText, setHintText] = useState("");
    const [correctedCode, setCorrectedCode] = useState("");
    const [isHintLoading, setIsHintLoading] = useState(false);

    // Execution State
    const [executionResult, setExecutionResult] = useState('');
    const [isChecking, setIsChecking] = useState(false);

    const handleHint = async () => {
        if (hintLevel >= 3 || !code.trim()) return;

        const nextLevel = hintLevel + 1;
        setHintLevel(nextLevel);
        setIsHintLoading(true);

        try {
            const res = await fetch('http://localhost:5000/api/error-helper/hint', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ code, language, hintLevel: nextLevel })
            });
            const data = await res.json();
            setHintText(data.hint || "");
            setCorrectedCode(data.correctedCode || "");
        } catch (err) {
            setHintText("Oops, I couldn't connect right now.");
        } finally {
            setIsHintLoading(false);
        }
    };

    const handleCheck = async () => {
        if (!code.trim()) return;
        setIsChecking(true);
        setExecutionResult('');

        try {
            const res = await fetch('http://localhost:5000/api/error-helper/run', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ code, language })
            });
            const data = await res.json();
            setExecutionResult(data.result);
        } catch (err) {
            setExecutionResult('NO');
        } finally {
            setIsChecking(false);
        }
    };

    const getButtonLabel = () => {
        if (hintLevel === 0) return "Get Hint";
        if (hintLevel === 1) return "Next Hint";
        if (hintLevel === 2) return "Reveal Answer";
        return "No More Hints";
    };

    const monacoTheme = theme === 'dark' ? 'vs-dark' : 'light';

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 20 }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 style={{ fontSize: '1.8rem' }}>Error Helper</h2>
                <div style={{ display: 'flex', gap: 12 }}>
                    <button onClick={onBack} style={{ background: 'transparent', color: 'var(--text-body)', border: '1px solid var(--text-body)' }}>
                        Back
                    </button>

                    <button onClick={handleHint} disabled={hintLevel >= 3 || isHintLoading} style={{ display: 'flex', alignItems: 'center', gap: 6, background: '#6fa8ff', color: '#1a1a1a' }}>
                        <Lightbulb size={16} /> {getButtonLabel()}
                    </button>

                    <button onClick={handleCheck} disabled={isChecking} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <Play size={16} fill="currentColor" /> {isChecking ? 'Checking...' : 'Check'}
                    </button>
                </div>
            </div>

            <div style={{ display: 'flex', gap: 20, flex: 1, height: '60vh' }}>
                {/* Editor */}
                <div style={{ flex: 2, position: 'relative', borderRadius: '12px', overflow: 'hidden', border: '1px solid rgba(0,0,0,0.1)' }}>
                    <Editor
                        height="100%"
                        language={language}
                        theme={monacoTheme}
                        value={code}
                        onChange={val => {
                            setCode(val || '');
                            // Reset hints on code change
                            setHintLevel(0);
                            setHintText('');
                            setCorrectedCode('');
                            setExecutionResult('');
                        }}
                        options={{ minimap: { enabled: false }, fontSize: 14, padding: { top: 20 } }}
                    />
                </div>

                {/* Panel with Hint and Output Status */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 20 }}>

                    <div style={{
                        background: 'var(--bg-surface)',
                        borderRadius: '12px',
                        padding: 20,
                        border: '1px solid rgba(0,0,0,0.1)',
                        flex: 1
                    }}>
                        <h3 style={{ fontSize: '1.2rem', marginBottom: 16 }}>Saathi's Hint</h3>
                        <div style={{ lineHeight: 1.6, opacity: 0.9 }}>
                            {isHintLoading ? (
                                <div className="fade-in" style={{ opacity: 0.6 }}>Saathi is thinking...</div>
                            ) : hintText ? (
                                <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                                    <div>{hintText}</div>
                                    {correctedCode && (
                                        <pre style={{
                                            background: 'rgba(0,0,0,0.05)',
                                            padding: 12,
                                            borderRadius: 8,
                                            fontFamily: 'monospace',
                                            fontSize: '0.9rem',
                                            overflowX: 'auto',
                                            border: '1px solid rgba(0,0,0,0.1)'
                                        }}>
                                            {correctedCode}
                                        </pre>
                                    )}
                                </div>
                            ) : (
                                <div style={{ opacity: 0.5, fontStyle: 'italic' }}>Submit your code and click the hint button.</div>
                            )}
                        </div>
                    </div>

                    <div style={{
                        background: 'var(--bg-surface)',
                        borderRadius: '12px',
                        padding: 20,
                        border: '1px solid rgba(0,0,0,0.1)',
                        flex: 1
                    }}>
                        <h3 style={{ fontSize: '1.2rem', marginBottom: 16 }}>Execution Result</h3>
                        <div style={{
                            fontSize: '4rem',
                            fontFamily: 'monospace',
                            fontWeight: 700,
                            color: executionResult === 'YES' ? '#4caf50' : executionResult === 'NO' ? '#ff6b6b' : 'var(--text-body)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            height: '100%'
                        }}>
                            {executionResult || '--'}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default ErrorHelper;
