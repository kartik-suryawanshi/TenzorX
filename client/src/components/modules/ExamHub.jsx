import React from 'react';
import { motion } from 'framer-motion';

const ExamHub = () => {
    const exams = [
        { name: 'GRE General', status: 'Booked', date: 'Oct 24, 2025', fees: '₹18,500', icon: '📝' },
        { name: 'TOEFL iBT', status: 'Pending', date: 'Nov 02, 2025', fees: '₹14,200', icon: '🎧' },
        { name: 'GMAT Focus', status: 'Explorer', date: 'TBD', fees: '₹22,000', icon: '📊' },
    ];

    const cutoffs = [
        { uni: 'MIT', gre: '328+', toefl: '105+' },
        { uni: 'Stanford', gre: '332+', toefl: '110+' },
        { uni: 'GaTech', gre: '320+', toefl: '95+' },
        { uni: 'NUS', gre: '325+', ielts: '7.5' },
    ];

    return (
        <div className="pt-24 px-10 max-w-7xl mx-auto space-y-12 pb-20 text-heading">
            <div className="flex justify-between items-end border-b border-slate-200 pb-8">
                <div>
                    <h2 className="text-4xl font-black leading-tight mb-2 uppercase tracking-tight font-sans">Entrance Exam Hub</h2>
                    <p className="text-body max-w-lg font-medium">Logistics manager for standardized tests and global university cutoffs.</p>
                </div>
                <button className="btn-primary shadow-lg shadow-indigo-100">BOOK NEW SLOT</button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                <div className="lg:col-span-12 grid grid-cols-1 md:grid-cols-3 gap-8">
                    {exams.map((exam, i) => (
                        <motion.div 
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            key={exam.name} 
                            className="card p-8 bg-white border-slate-200 shadow-xl shadow-slate-100 relative overflow-hidden"
                        >
                            <div className="flex justify-between items-start mb-8">
                                <div className="text-4xl">{exam.icon}</div>
                                <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                                    exam.status === 'Booked' ? 'bg-teal/10 text-teal border-teal/20' : 'bg-gold/10 text-gold border-gold/20'
                                }`}>
                                    {exam.status}
                                </span>
                            </div>
                            
                            <h3 className="text-2xl font-black text-heading mb-1">{exam.name}</h3>
                            <div className="text-sm font-mono font-bold text-indigo-600 mb-6">{exam.date}</div>
                            
                            <div className="pt-6 border-t border-slate-100 flex justify-between items-center mt-auto">
                                <div className="text-[10px] font-black text-muted uppercase">Exam Fees</div>
                                <div className="text-sm font-black text-heading">{exam.fees}</div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="lg:col-span-12 card bg-white border-slate-200 overflow-hidden shadow-soft">
                    <div className="p-8 border-b border-slate-200 bg-slate-50">
                        <h3 className="text-sm font-black uppercase tracking-widest text-muted">Global University Average Cutoffs</h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-white text-[10px] font-black uppercase text-muted tracking-widest border-b border-slate-100">
                                <tr>
                                    <th className="p-6">University</th>
                                    <th className="p-6">GRE Avg</th>
                                    <th className="p-6">TOEFL/IELTS</th>
                                    <th className="p-6">Next Intake</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {cutoffs.map((c) => (
                                    <tr key={c.uni} className="hover:bg-slate-50 transition-colors">
                                        <td className="p-6 font-bold text-heading">{c.uni}</td>
                                        <td className="p-6 font-mono font-bold text-indigo-600">{c.gre}</td>
                                        <td className="p-6 font-mono text-muted">{c.toefl || c.ielts}</td>
                                        <td className="p-6 text-sm font-bold text-teal">FALL 2026</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ExamHub;
