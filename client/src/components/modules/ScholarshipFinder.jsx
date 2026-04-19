import React from 'react';
import { motion } from 'framer-motion';

const ScholarshipFinder = () => {
    const scholarships = [
        { name: 'Chevening Scholarship', country: 'UK', amount: 'Full Tuition + Stipend', match: 92, deadine: 'Nov 2025' },
        { name: 'DAAD Excellence', country: 'Germany', amount: '€1,200/mo', match: 88, deadine: 'Dec 2025' },
        { name: 'Fulbright-Nehru', country: 'USA', amount: 'Variable (Up to $50k)', match: 74, deadine: 'Aug 2025' },
        { name: 'Tata Trust Study Grant', country: 'Global', amount: '₹10 Lakhs', match: 95, deadine: 'Oct 2025' },
    ];

    return (
        <div className="pt-24 px-10 max-w-7xl mx-auto space-y-12 pb-20">
            <div className="flex justify-between items-end border-b border-slate-200 pb-8">
                <div>
                    <h2 className="text-4xl font-black text-heading leading-tight mb-2 tracking-tight uppercase">Scholarship Intelligence</h2>
                    <p className="text-body max-w-lg font-medium">AI-driven matching across 5,000+ global merit and need-based grants.</p>
                </div>
                <div className="flex gap-4">
                    <button className="btn-secondary">FILTER BY INCOME</button>
                    <button className="btn-primary shadow-lg shadow-indigo-100">MATCH ME →</button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {scholarships.map((s, i) => (
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                        key={s.name} 
                        className="card p-6 bg-white border-slate-200 hover:border-indigo-400 group transition-all"
                    >
                        <div className="flex justify-between items-start mb-6">
                            <div className="text-[10px] font-black text-indigo-600 bg-indigo-50 px-2 py-1 rounded border border-indigo-100 uppercase tracking-widest">{s.country}</div>
                            <div className="text-2xl font-mono font-black text-indigo-700">{s.match}%</div>
                        </div>
                        
                        <h3 className="text-lg font-black text-heading mb-2 leading-tight group-hover:text-indigo-600 transition-colors">{s.name}</h3>
                        <p className="text-xs text-muted font-bold uppercase tracking-wider mb-6">{s.amount}</p>
                        
                        <div className="pt-6 border-t border-slate-100 flex justify-between items-center">
                            <div className="text-[10px] font-black text-muted uppercase">Deadline</div>
                            <div className="text-[11px] font-mono font-black text-rose-500">{s.deadine}</div>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="card p-10 bg-indigo-600 border-none text-white relative overflow-hidden">
                <div className="absolute right-[-5%] top-[-10%] text-[12rem] opacity-10 font-black pointer-events-none">AI</div>
                <div className="relative z-10 max-w-2xl">
                    <h3 className="text-3xl font-black mb-4">Want a Personalized Scholarship Roadmap?</h3>
                    <p className="opacity-90 mb-8 font-medium leading-relaxed">Our Agentic AI can analyze your SOP and academic history to find hidden grants that other students miss.</p>
                    <button className="bg-white text-indigo-700 px-8 py-4 rounded-xl font-black shadow-2xl shadow-indigo-900/20 hover:bg-slate-50 transition-colors">
                        GENERATE MY ROADMAP
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ScholarshipFinder;
