import React from 'react';
import { motion } from 'framer-motion';

const UniversityCompare = () => {
    const unis = [
        { name: 'MIT', location: 'USA', fee: '$58k', ranking: '#1 QS', aid: 'High' },
        { name: 'Oxford', location: 'UK', fee: '£35k', ranking: '#3 QS', aid: 'Medium' },
    ];

    return (
        <div className="pt-24 px-10 max-w-7xl mx-auto space-y-12 pb-20 text-heading">
            <div className="flex justify-between items-end border-b border-slate-200 pb-8">
                <div>
                    <h2 className="text-4xl font-black leading-tight mb-2 uppercase tracking-tight font-sans">University Benchmarking</h2>
                    <p className="text-body max-w-lg font-medium">Technical comparison of cost, ranking, and ROI targets across global institutions.</p>
                </div>
                <button className="btn-primary shadow-lg shadow-indigo-100">ADD UNIVERSITY +</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {unis.map((uni, i) => (
                    <motion.div 
                        initial={{ opacity: 0, x: i === 0 ? -20 : 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        key={uni.name} 
                        className="card p-10 bg-white border-slate-200 shadow-xl shadow-slate-100"
                    >
                        <div className="flex justify-between items-start mb-10">
                            <div>
                                <div className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.2em] mb-2">{uni.location}</div>
                                <h3 className="text-4xl font-black">{uni.name}</h3>
                            </div>
                            <div className="text-right">
                                <div className="text-xs font-mono font-black text-teal">{uni.ranking}</div>
                                <div className="text-[9px] font-black text-muted uppercase mt-1">World Rank</div>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div className="flex justify-between items-center py-4 border-b border-slate-100">
                                <span className="text-xs font-black text-muted uppercase tracking-widest">Annual Tuition</span>
                                <span className="text-xl font-mono font-black text-indigo-600">{uni.fee}</span>
                            </div>
                            <div className="flex justify-between items-center py-4 border-b border-slate-100">
                                <span className="text-xs font-black text-muted uppercase tracking-widest">Financial Aid</span>
                                <span className="text-sm font-black text-teal">{uni.aid} Readiness</span>
                            </div>
                            <div className="flex justify-between items-center py-4">
                                <span className="text-xs font-black text-muted uppercase tracking-widest">Alumni Network</span>
                                <div className="flex -space-x-2">
                                    {[1, 2, 3, 4].map(n => (
                                        <div key={n} className="w-8 h-8 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[10px] font-bold">U{n}</div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <button className="w-full mt-10 py-4 bg-slate-50 border border-slate-200 rounded-xl font-black text-xs text-heading hover:bg-white hover:border-indigo-400 transition-all uppercase tracking-widest">
                            View Module Catalog
                        </button>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default UniversityCompare;
