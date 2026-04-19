import React from 'react';
import { motion } from 'framer-motion';

const TimelineGenerator = () => {
    const milestones = [
        { t: '-18mo', label: 'Entrance Prep', status: 'done', detail: 'GRE / GMAT foundation courses.' },
        { t: '-14mo', label: 'University Mapping', status: 'done', detail: 'Shortlisting 15-20 target schools.' },
        { id: 'exam', t: '-12mo', label: 'Standardized Exams', status: 'current', detail: 'Attempt 1 of GRE/TOEFL.' },
        { t: '-9mo', label: 'SOP & Documentation', status: 'future', detail: 'LOR collection & SOP finalization.' },
        { t: '-6mo', label: 'Application Cycle', status: 'future', detail: 'Early Action/Round 1 submissions.' },
        { id: 'visa', t: '-3mo', label: 'Visa & Funding', status: 'future', detail: 'Loan sanction & I-20 / CAS filing.' },
        { t: 'T-0', label: 'Pre-Departure', status: 'future', detail: 'Flights, Housing & Orientations.' },
    ];

    return (
        <div className="pt-24 px-10 max-w-7xl mx-auto space-y-12 pb-20 text-heading">
            <div className="flex justify-between items-end border-b border-slate-200 pb-8">
                <div>
                    <h2 className="text-4xl font-black leading-tight mb-2 uppercase tracking-tight font-sans">Strategic Roadmap</h2>
                    <p className="text-body max-w-lg font-medium">A dynamic 18-month roadmap mapped to your target intake date.</p>
                </div>
                <div className="text-right">
                    <div className="text-[10px] font-black text-indigo-600 uppercase tracking-widest mb-1">Target Intake</div>
                    <div className="text-2xl font-mono font-black text-heading">SEP 2026</div>
                </div>
            </div>

            <div className="card p-12 bg-white border-slate-200 overflow-x-auto shadow-xl shadow-slate-100">
                <div className="min-w-[900px] relative pt-12">
                    {/* Connecting Line */}
                    <div className="absolute left-0 right-0 top-[110px] h-[2px] bg-slate-100 z-0"></div>
                    <div className="absolute left-0 w-[35%] top-[110px] h-[2px] bg-indigo-500 z-0"></div>

                    <div className="flex justify-between relative z-10 px-4">
                        {milestones.map((m, i) => (
                            <div key={i} className="flex flex-col items-center w-32 group">
                                <span className="text-[10px] font-mono font-black text-muted mb-4 uppercase tracking-tighter">{m.t}</span>
                                
                                <div className={`w-9 h-9 rounded-xl border-2 flex items-center justify-center transition-all ${
                                    m.status === 'done' ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-100' : 
                                    m.status === 'current' ? 'bg-gold border-gold text-dark ring-4 ring-gold/20 animate-pulse-slow font-black' : 
                                    'bg-white border-slate-200 text-muted group-hover:border-indigo-400'
                                }`}>
                                    {m.status === 'done' ? '✓' : ''}
                                </div>

                                <div className="mt-6 text-center">
                                    <h4 className={`text-xs font-black uppercase tracking-widest mb-2 ${m.status === 'pending' ? 'text-muted' : 'text-heading'}`}>
                                        {m.label}
                                    </h4>
                                    <p className="text-[9px] text-body leading-tight font-medium opacity-70 px-2 line-clamp-2">{m.detail}</p>
                                </div>

                                {m.id === 'visa' && (
                                    <div className="mt-4 px-3 py-1 bg-indigo-50 border border-indigo-200 rounded-full text-[8px] font-black text-indigo-600 animate-bounce">
                                        LOAN TRIGGER ⚡
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="card p-8 bg-white border-slate-200 flex items-center gap-5">
                    <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-2xl border border-indigo-100">📅</div>
                    <div>
                        <div className="text-[9px] font-black text-muted uppercase tracking-widest mb-1">Next Major Task</div>
                        <div className="text-sm font-black text-heading">Book GRE Slot - Jul 15</div>
                    </div>
                </div>
                <div className="card p-8 bg-white border-l-4 border-l-gold border-slate-200 flex items-center gap-5">
                    <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center text-2xl border border-gold/10">🔥</div>
                    <div>
                        <div className="text-[9px] font-black text-rose-500 uppercase tracking-widest mb-1">Urgent Action</div>
                        <div className="text-sm font-black text-heading">Finish SOP v1 Draft</div>
                    </div>
                </div>
                <div className="card p-8 bg-white border-slate-200 flex items-center gap-5">
                    <div className="w-12 h-12 bg-teal/5 rounded-xl flex items-center justify-center text-2xl border border-teal/10">🎯</div>
                    <div>
                        <div className="text-[9px] font-black text-muted uppercase tracking-widest mb-1">Milestone Progress</div>
                        <div className="text-sm font-black text-heading">32% Completed</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TimelineGenerator;
