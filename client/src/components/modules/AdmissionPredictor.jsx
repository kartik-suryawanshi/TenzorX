import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const AdmissionPredictor = () => {
    const [inputs, setInputs] = useState({
        cgpa: 8.5,
        gre: 315,
        toefl: 105,
        research_papers: 1,
        work_exp: 2,
        lor_strength: 'Strong'
    });

    const [scores, setScores] = useState(null);
    const [loading, setLoading] = useState(false);

    const predict = async () => {
        setLoading(true);
        // Simulating Agentic Scoping
        setTimeout(() => {
            setScores({
                overall: 78,
                reach: 42,
                match: 78,
                safe: 95,
                benchmarks: [
                    { label: 'Stanford (Reach)', avg: 330, user: inputs.gre },
                    { label: 'GaTech (Match)', avg: 318, user: inputs.gre },
                    { label: 'SJSU (Safe)', avg: 305, user: inputs.gre }
                ],
                weaknesses: [
                    { area: 'Research', tip: 'Target 1 more publication in an IEEE-indexed journal to boost Tier-1 chances.' },
                    { area: 'Test Scores', tip: 'A 5-point increase in GRE Quant will move NUS from Reach to Match-High.' }
                ]
            });
            setLoading(false);
        }, 1500);
    };

    useEffect(() => {
        predict();
    }, []);

    const ProgressRing = ({ percentage, label, color }) => (
        <div className="card p-6 flex flex-col items-center justify-center bg-white border-slate-200 shadow-soft">
            <div className="relative w-28 h-28 flex items-center justify-center mb-4">
                <svg className="w-full h-full -rotate-90">
                    <circle cx="56" cy="56" r="50" fill="none" stroke="#f1f5f9" strokeWidth="6" />
                    <motion.circle 
                        cx="56" cy="56" r="50" fill="none" stroke={color} strokeWidth="6" 
                        strokeDasharray="314.16"
                        initial={{ strokeDashoffset: 314.16 }}
                        animate={{ strokeDashoffset: 314.16 * (1 - percentage / 100) }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        strokeLinecap="round"
                    />
                </svg>
                <div className="absolute flex flex-col items-center">
                    <span className="text-2xl font-mono font-black text-heading">{percentage}%</span>
                </div>
            </div>
            <span className="text-[10px] font-black uppercase tracking-widest text-muted">{label}</span>
        </div>
    );

    return (
        <div className="pt-24 px-10 max-w-7xl mx-auto space-y-12 pb-20">
            <div className="flex justify-between items-end border-b border-border pb-8">
                <div>
                    <h2 className="text-4xl font-black text-heading leading-tight mb-2 tracking-tight">Admission Intelligence</h2>
                    <p className="text-body max-w-lg font-medium">Rule-based scoring & LLM interpretation of your profile against global benchmarks.</p>
                </div>
                <button 
                  onClick={predict}
                  className="btn-primary px-8"
                >
                    {loading ? 'CALCULATING...' : 'REFRESH CALCULATION'}
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                {/* Inputs */}
                <div className="lg:col-span-4 space-y-6">
                    <div className="card p-8 bg-white border-slate-200 shadow-xl shadow-slate-100 space-y-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-muted uppercase tracking-widest">GPA / CGPA (out of 10)</label>
                            <input className="input w-full font-mono text-indigo-600 font-bold" type="number" step="0.1" value={inputs.cgpa} onChange={e => setInputs({...inputs, cgpa: parseFloat(e.target.value)})} />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-muted uppercase tracking-widest">GRE Score</label>
                            <input className="input w-full font-mono text-indigo-600 font-bold" type="number" value={inputs.gre} onChange={e => setInputs({...inputs, gre: parseInt(e.target.value)})} />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-muted uppercase tracking-widest">Research</label>
                                <input className="input w-full font-mono font-bold" type="number" value={inputs.research_papers} onChange={e => setInputs({...inputs, research_papers: parseInt(e.target.value)})} />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-muted uppercase tracking-widest">Exp (Years)</label>
                                <input className="input w-full font-mono font-bold" type="number" value={inputs.work_exp} onChange={e => setInputs({...inputs, work_exp: parseInt(e.target.value)})} />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-muted uppercase tracking-widest">LOR Strength</label>
                            <select className="input w-full font-bold focus:ring-indigo-100" value={inputs.lor_strength} onChange={e => setInputs({...inputs, lor_strength: e.target.value})}>
                                <option value="Average">Average</option>
                                <option value="Strong">Strong</option>
                                <option value="Exceptional">Exceptional (Deans/CXOs)</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Analysis */}
                <div className="lg:col-span-8 space-y-8">
                    {scores && (
                        <>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                                <ProgressRing percentage={scores.reach} label="Tier 1 (Reach)" color="#F59E0B" />
                                <ProgressRing percentage={scores.match} label="Tier 2 (Match)" color="#4F46E5" />
                                <ProgressRing percentage={scores.safe} label="Tier 3 (Safe)" color="#06B6D4" />
                            </div>

                            <div className="card p-8 bg-white border-slate-200 shadow-soft">
                                <h3 className="text-xs font-black text-muted uppercase tracking-[0.2em] mb-6">Profile Benchmarking</h3>
                                <div className="space-y-6">
                                    {scores.benchmarks.map((b, i) => (
                                        <div key={i} className="space-y-2">
                                            <div className="flex justify-between items-end">
                                                <span className="text-sm font-bold text-heading">{b.label}</span>
                                                <span className="text-[10px] font-mono font-black text-muted">TARGET: {b.avg} | YOU: {b.user}</span>
                                            </div>
                                            <div className="h-2 bg-slate-50 rounded-full overflow-hidden flex border border-slate-100">
                                                <div className="h-full bg-indigo-500/40" style={{ width: `${(b.user / 340) * 100}%` }}></div>
                                                <div className="h-full w-1 bg-gold" style={{ marginLeft: '-2px' }}></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {scores.weaknesses.map((w, i) => (
                                    <div key={i} className="card p-6 bg-indigo-50 border-indigo-100 shadow-none">
                                        <div className="flex items-center gap-3 mb-3">
                                            <div className="w-6 h-6 rounded-full bg-indigo-500/20 flex items-center justify-center text-[10px]">⚠️</div>
                                            <h4 className="text-xs font-black uppercase text-indigo-600 tracking-widest">{w.area}</h4>
                                        </div>
                                        <p className="text-sm text-heading opacity-80 leading-relaxed italic font-medium">"{w.tip}"</p>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdmissionPredictor;
