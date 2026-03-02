import React, { useState } from 'react';
import Editor from '@monaco-editor/react';
import { Play } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const CodeLab = ({ onBack }) => {
    const { language, theme } = useAppContext();
    const [code, setCode] = useState('');
    const [output, setOutput] = useState('');
    const [isRunning, setIsRunning] = useState(false);
    const [hasError, setHasError] = useState(false);

    const handleRun = async () => {
        if (!code.trim()) return;
        setIsRunning(true);
        setOutput('Running...');
        setHasError(false);

        try {
            const res = await fetch('http://localhost:5000/api/run', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ code, language }),
            });
            const data = await res.json();

            setHasError(data.error);
            setOutput(data.output || (data.error ? 'Unknown Error' : 'Program finished with no output.'));
        } catch (err) {
            setHasError(true);
            setOutput('Failed to connect to execution server.');
        } finally {
            setIsRunning(false);
        }
    };

    const monacoTheme = theme === 'dark' ? 'vs-dark' : 'light';

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 20 }}>
            {/* Editor Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 style={{ fontSize: '1.8rem' }}>Code# Lab</h2>
                <div style={{ display: 'flex', gap: 12 }}>
                    <button onClick={onBack} style={{ background: 'transparent', color: 'var(--text-body)', border: '1px solid var(--text-body)' }}>
                        Back
                    </button>
                    <button onClick={handleRun} disabled={isRunning} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <Play size={16} fill="currentColor" /> {isRunning ? 'Running...' : 'Run'}
                    </button>
                </div>
            </div>

            <div style={{ display: 'flex', gap: 20, flex: 1, height: '60vh' }}>
                {/* Editor Container */}
                <div style={{ flex: 2, position: 'relative', borderRadius: '12px', overflow: 'hidden', border: '1px solid rgba(0,0,0,0.1)' }}>
                    {!code && (
                        <div style={{ position: 'absolute', top: 20, left: 60, color: 'rgba(150,150,150,0.6)', pointerEvents: 'none', zIndex: 10, fontFamily: 'monospace' }}>
                            Write your code here...
                        </div>
                    )}
                    <Editor
                        height="100%"
                        language={language}
                        theme={monacoTheme}
                        value={code}
                        onChange={val => setCode(val || '')}
                        options={{
                            minimap: { enabled: false },
                            fontSize: 14,
                            padding: { top: 20 },
                            roundedSelection: true,
                            scrollBeyondLastLine: false,
                        }}
                    />
                </div>

                {/* Output Panel */}
                <div style={{
                    flex: 1,
                    background: 'var(--bg-surface)',
                    borderRadius: '12px',
                    padding: 20,
                    border: '1px solid rgba(0,0,0,0.1)',
                    display: 'flex',
                    flexDirection: 'column'
                }}>
                    <h3 style={{ fontSize: '1.2rem', marginBottom: 12, borderBottom: '1px solid rgba(0,0,0,0.1)', paddingBottom: 8 }}>Output</h3>
                    <pre style={{
                        fontFamily: 'monospace',
                        fontSize: '0.9rem',
                        color: hasError ? '#ff6b6b' : 'var(--text-body)',
                        whiteSpace: 'pre-wrap',
                        overflowY: 'auto',
                        flex: 1
                    }}>
                        {output}
                    </pre>
                </div>
            </div>
        </div>
    );
};

export default CodeLab;
