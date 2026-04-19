import React, { useState } from 'react';
import { motion } from 'framer-motion';

const VisaEstimator = () => {
    const [score, setScore] = useState(85);
    const [country, setCountry] = useState('USA (F1)');

    const rules = [
        { id: 1, label: 'Financial Solvency', status: 'pass', detail: 'Bank statements show 1.5x tuition coverage.' },
        { id: 2, label: 'Academic Intent', status: 'pass', detail: 'SOP clearly aligns with graduate goals.' },
        { id: 3, label: 'Ties to Home Country', status: 'warning', detail: 'Lack of property or job offer documentation.' },
        { id: 4, label: 'Interview Readiness', status: 'pending', detail: 'Mock interview score: 7/10.' },
    ];

    return (
        <div className="pt-24 px-10 max-w-7xl mx-auto space-y-12 pb-20 text-heading">
            <div className="flex justify-between items-end border-b border-slate-200 pb-8">
                <div>
                    <h2 className="text-4xl font-black leading-tight mb-2 uppercase tracking-tight font-sans">Visa Success Estimator</h2>
                    <p className="text-body max-w-lg font-medium">Compliance-driven scoring model for student visa approvals based on global embassy rules.</p>
                </div>
                <div className="flex gap-4">
                    <select 
                        className="input bg-white font-bold"
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                    >
                        <option>USA (F1)</option>
                        <option>UK (Student Route)</option>
                        <option>Germany (National)</option>
                        <option>Canada (SDS)</option>
                    </select>
                    <button className="btn-primary shadow-lg shadow-indigo-100 px-8">AUDIT PROFILE</button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                <div className="lg:col-span-4">
                    <div className="card p-10 bg-white border-slate-200 flex flex-col items-center text-center shadow-xl shadow-slate-100">
                        <div className="relative w-48 h-48 flex items-center justify-center mb-8">
                            <svg className="w-full h-full -rotate-90">
                                <circle cx="96" cy="96" r="80" fill="none" stroke="#f1f5f9" strokeWidth="12" />
                                <motion.circle 
                                    cx="96" cy="96" r="80" fill="none" stroke="#4F46E5" strokeWidth="12" 
                                    strokeDasharray="502.65"
                                    initial={{ strokeDashoffset: 502.65 }}
                                    animate={{ strokeDashoffset: 502.65 * (1 - score / 100) }}
                                    transition={{ duration: 2, ease: "easeOut" }}
                                    strokeLinecap="round"
                                />
                            </svg>
                            <div className="absolute flex flex-col items-center">
                                <span className="text-5xl font-mono font-black text-indigo-600">{score}%</span>
                                <span className="text-[10px] font-black text-muted uppercase tracking-widest mt-1">Approval Probability</span>
                            </div>
                        </div>
                        <div className="p-4 bg-teal/10 rounded-xl border border-teal/20 w-full">
                            <div className="text-xs font-black text-teal uppercase tracking-widest leading-none">Status: HIGH PROBABILITY</div>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-8 space-y-6">
                    <h3 className="text-xs font-black text-muted uppercase tracking-widest mb-2">Compliance Checklist Items</h3>
                    <div className="grid grid-cols-1 gap-4">
                        {rules.map((rule) => (
                            <div key={rule.id} className="card p-6 bg-white border-slate-200 flex justify-between items-center group hover:border-indigo-400 transition-all">
                                <div className="flex gap-6 items-center">
                                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${
                                        rule.status === 'pass' ? 'bg-teal/10 text-teal' : 
                                        rule.status === 'warning' ? 'bg-gold/10 text-gold' : 
                                        'bg-slate-50 text-muted'
                                    }`}>
                                        {rule.status === 'pass' ? '✓' : rule.status === 'warning' ? '!' : '…'}
                                    </div>
                                    <div>
                                        <h4 className="font-black text-heading uppercase tracking-widest text-xs mb-1">{rule.label}</h4>
                                        <p className="text-xs text-muted font-medium">{rule.detail}</p>
                                    </div>
                                </div>
                                <button className="text-[10px] font-black text-indigo-600 uppercase tracking-widest hover:underline">Correct Gap</button>
                            </div>
                        ))}
                    </div>
                    
                    <div className="card p-8 bg-indigo-600 border-none text-white shadow-xl shadow-indigo-100 flex justify-between items-center">
                        <div>
                            <h4 className="text-xl font-bold mb-1">Book a Mock Interview</h4>
                            <p className="text-sm opacity-80 font-medium">92% of students who take 2 mocks get their visa on the first try.</p>
                        </div>
                        <button className="bg-white text-indigo-600 px-6 py-3 rounded-lg font-black text-xs uppercase tracking-widest hover:bg-slate-50 transition-all">
                            Check Slots
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VisaEstimator;
