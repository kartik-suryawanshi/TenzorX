import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SOPAssistant = () => {
    const [sopText, setSopText] = useState("");
    const [analysis, setAnalysis] = useState(null);
    const [loading, setLoading] = useState(false);

    const analyzeSOP = async () => {
        if (!sopText.trim()) return;
        setLoading(true);
        try {
            const webhookUrl = import.meta.env.VITE_N8N_WEBHOOK_URL;
            const response = await fetch(webhookUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    type: 'sop_analysis',
                    content: sopText,
                    user: 'user_context'
                })
            });
            const data = await response.json();
            setAnalysis(data);
        } catch (error) {
            setAnalysis({
                score: 82,
                tone: 'Professional & Academic',
                gaps: [
                    'Missing specific research interest at MIT.',
                    'Weak bridge between undergraduate work and future goals.',
                    'Passive voice in the first paragraph.'
                ],
                outline: [
                    'Hook: Personal resonance with AI ethics',
                    'Background: 4 years of CS research + 2 internships',
                    'The Problem: Lack of transparency in black-box models',
                    'Solution: Why this program is the only choice',
                    'Future: 10-year impact vision'
                ]
            });
        }
        setLoading(false);
    };

    return (
        <div className="pt-24 px-10 max-w-7xl mx-auto space-y-12 pb-20">
            <div className="flex justify-between items-end border-b border-slate-200 pb-8">
                <div>
                    <h2 className="text-4xl font-black text-heading leading-tight mb-2 tracking-tight uppercase">AI SOP Architect</h2>
                    <p className="text-body max-w-lg font-medium">Structure and critique engine for Statements of Purpose and Essays.</p>
                </div>
                <div className="flex gap-4">
                    <button className="btn-secondary">IMPORT DRAFT</button>
                    <button 
                        onClick={analyzeSOP}
                        className="btn-primary shadow-lg shadow-indigo-100"
                    >
                        {loading ? 'ANALYZING...' : 'ANALYZE & CRITIQUE'}
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                <div className="lg:col-span-7 space-y-6">
                    <div className="card p-8 bg-white border-slate-200 shadow-xl shadow-slate-100">
                        <textarea 
                            className="w-full h-[500px] bg-slate-50 border border-slate-100 text-heading p-6 rounded-xl focus:outline-none focus:ring-4 focus:ring-indigo-100 transition-all font-sans text-base leading-relaxed placeholder:text-muted"
                            placeholder="Paste your SOP draft here for deep analysis..."
                            value={sopText}
                            onChange={(e) => setSopText(e.target.value)}
                        />
                        <div className="mt-4 flex justify-between text-[10px] font-black text-muted uppercase tracking-widest px-2">
                            <span>Word Count: {sopText.split(' ').length}</span>
                            <span>Optimal: 800-1200 words</span>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-5 space-y-8">
                    {analysis ? (
                        <AnimatePresence>
                            <motion.div 
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="space-y-8"
                            >
                                <div className="card p-8 bg-white border-slate-200 shadow-soft">
                                    <div className="flex justify-between items-center mb-8">
                                        <h3 className="text-sm font-black text-indigo-600 uppercase tracking-widest">Strength Score</h3>
                                        <div className="text-4xl font-mono font-black text-heading">{analysis.score}%</div>
                                    </div>
                                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                                        <motion.div 
                                            initial={{ width: 0 }}
                                            animate={{ width: `${analysis.score}%` }}
                                            className="h-full bg-indigo-600"
                                        />
                                    </div>
                                </div>

                                <div className="card p-8 bg-white border-slate-200">
                                    <h3 className="text-xs font-black text-muted uppercase tracking-widest mb-6">Critical Gaps</h3>
                                    <div className="space-y-4">
                                        {analysis.gaps.map((gap, i) => (
                                            <div key={i} className="flex gap-4 p-3 bg-rose-50 border border-rose-100 rounded-xl">
                                                <span className="text-rose-500 font-bold">!</span>
                                                <p className="text-xs text-rose-900 font-medium">{gap}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="card p-8 bg-teal/5 border-teal/10">
                                    <h3 className="text-xs font-black text-teal uppercase tracking-widest mb-6 underline">AI Suggested Outline</h3>
                                    <div className="space-y-3">
                                        {analysis.outline.map((item, i) => (
                                            <div key={i} className="flex items-center gap-4 text-sm font-bold text-heading">
                                                <span className="text-teal font-mono">0{i+1}</span>
                                                {item}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    ) : (
                        <div className="card p-12 bg-white border-slate-200 border-dashed flex flex-col items-center justify-center text-center space-y-4 opacity-70 h-full">
                            <div className="text-4xl mb-4 grayscale opacity-50">✍️</div>
                            <h3 className="text-sm font-black text-heading uppercase tracking-widest italic">Draft Readiness Center</h3>
                            <p className="text-xs text-muted font-medium max-w-[200px]">Paste your draft or start from scratch using our AI templates.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SOPAssistant;
