import React from 'react';
import VariablesViz from './VariablesViz';
import LoopsViz from './LoopsViz';
import PointersViz from './PointersViz';
import RecursionViz from './RecursionViz';
import ArraysViz from './ArraysViz';

export default function getVisualizer(topic) {
    const t = topic.toLowerCase();

    if (t.includes("pointer") || t.includes("memory")) return <PointersViz />;
    if (t.includes("loop") || t.includes("for") || t.includes("while")) return <LoopsViz />;
    if (t.includes("array") || t.includes("list")) return <ArraysViz />;
    if (t.includes("recursion")) return <RecursionViz />;
    return <VariablesViz />;
}
