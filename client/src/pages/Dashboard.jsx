import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import useUserStore from '../store/userStore';

const Dashboard = () => {
    const { profile } = useUserStore();
    const navigate = useNavigate();

    const nodes = [
        { id: 1, label: 'Profile', status: 'done' },
        { id: 2, label: 'Explore', status: 'done' },
        { id: 3, label: 'Apply', status: 'current' },
        { id: 4, label: 'Loan', status: 'pending' },
        { id: 5, label: 'Visa', status: 'pending' },
        { id: 6, label: 'Enroll', status: 'pending' },
    ];

    const badges = [
        { emoji: '🔍', label: 'Explorer', earned: true },
        { emoji: '🎓', label: 'Match Master', earned: true },
        { emoji: '💰', label: 'ROI Analyst', earned: true },
        { emoji: '📑', label: 'Doc Ready', earned: false },
        { emoji: '🏦', label: 'Pre-Approved', earned: false },
        { emoji: '✈️', label: 'Global Citizen', earned: false },
    ];

    const nudges = [
        { title: 'MIT Early Apps Open', detail: 'Deadline in 47 days for your shortlisted batch.', xp: '+50 XP', priority: 'gold', path: '/timeline' },
        { title: 'GRE Registration Nudge', detail: 'Last date for Sep intake is in 14 days.', xp: '+30 XP', priority: 'indigo', path: '/exam-hub' },
        { title: 'Loan Pre-approval Ready', detail: 'You qualify for up to ₹40L collateral-free.', xp: '+100 XP', priority: 'teal', path: '/loan' },
    ];

    return (
        <div className="pt-24 px-10 max-w-7xl mx-auto space-y-8 pb-20">
            {/* Horizontal Journey Map */}
            <div className="card p-10 bg-white overflow-hidden relative border-slate-200">
                <div className="flex justify-between items-center max-w-5xl mx-auto relative z-10">
                    <div className="absolute left-0 right-0 top-5 h-[2px] bg-slate-100 z-0"></div>
                    <div className="absolute left-0 w-[40%] top-5 h-[2px] bg-indigo-500 z-0"></div>

                    {nodes.map((node) => (
                        <div key={node.id} className="flex flex-col items-center gap-3 relative z-10">
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm transition-all ${
                                node.status === 'done' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 
                                node.status === 'current' ? 'bg-gold text-dark ring-4 ring-gold/20 animate-pulse-slow' : 
                                'bg-white border border-slate-200 text-muted'
                            }`}>
                                {node.status === 'done' ? '✓' : node.id}
                            </div>
                            <span className={`text-[10px] font-black uppercase tracking-widest ${node.status === 'pending' ? 'text-muted' : 'text-heading'}`}>
                                {node.label}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Left: Profile & Rank */}
                <div className="lg:col-span-4 space-y-8">
                    <div className="card p-8 bg-white border-slate-200 shadow-sm">
                        <div className="flex justify-between items-end mb-6">
                            <div>
                                <h3 className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.2em] mb-2">Current Rank</h3>
                                <div className="text-3xl font-sans font-black text-heading">Application Pro</div>
                            </div>
                            <div className="text-xs font-mono font-black text-gold">LVL {profile?.level || 1}</div>
                        </div>
                        <div className="space-y-3">
                            <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
                                <span>Progress to Loan Master</span>
                                <span className="text-indigo-600">{profile?.xp || 0} / 2,450 XP</span>
                            </div>
                            <div className="h-2 bg-slate-50 rounded-full overflow-hidden border border-slate-100">
                                <motion.div 
                                    initial={{ width: 0 }}
                                    animate={{ width: '65%' }}
                                    className="h-full bg-gradient-to-r from-indigo-500 to-blue-400"
                                ></motion.div>
                            </div>
                        </div>
                    </div>

                    <div className="card p-8 bg-white border-slate-200">
                        <h3 className="text-[10px] font-black text-muted uppercase tracking-[0.2em] mb-6">Achievements</h3>
                        <div className="grid grid-cols-3 gap-4">
                            {badges.map((badge, i) => (
                                <div 
                                    key={i} 
                                    className={`aspect-square card flex flex-col items-center justify-center p-3 text-center transition-all border-slate-100 ${
                                        !badge.earned ? 'opacity-20 grayscale bg-slate-50 border-none' : 'border-gold/30 bg-gold/5 shadow-sm'
                                    }`}
                                >
                                    <span className="text-2xl mb-1">{badge.emoji}</span>
                                    <span className="text-[8px] font-black uppercase tracking-tighter leading-none">{badge.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Center: Dynamic Nudges */}
                <div className="lg:col-span-8 space-y-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-sm font-black uppercase tracking-[0.3em] text-muted flex items-center gap-3">
                            <div className="w-1.5 h-1.5 bg-gold rounded-full"></div>
                            Your Personalized Nudges
                        </h2>
                        <span className="text-[10px] font-bold text-indigo-600 underline cursor-pointer">View All Tasks</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {nudges.map((nudge, i) => (
                            <motion.div 
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                key={i} 
                                className={`card p-8 group relative overflow-hidden flex flex-col justify-between h-56 border-l-4 bg-white ${
                                    nudge.priority === 'gold' ? 'border-l-gold' : 
                                    nudge.priority === 'teal' ? 'border-l-teal' : 
                                    'border-l-indigo-600'
                                }`}
                            >
                                <div className="absolute top-[-20%] right-[-10%] text-8xl opacity-[0.03] group-hover:opacity-[0.05] transition-opacity pointer-events-none">
                                    {nudge.priority === 'gold' ? '🎯' : '⚡'}
                                </div>
                                
                                <div>
                                    <h4 className="text-lg font-black text-heading mb-2 leading-tight">{nudge.title}</h4>
                                    <p className="text-sm text-body leading-relaxed font-medium">{nudge.detail}</p>
                                </div>

                                <div className="flex justify-between items-center mt-6">
                                    <div className="flex items-center gap-2">
                                        <span className="text-xs font-mono font-black text-indigo-600">{nudge.xp}</span>
                                        <div className="w-1 h-1 bg-slate-300 rounded-full"></div>
                                        <span className="text-[10px] font-bold text-muted uppercase">High Priority</span>
                                    </div>
                                    <button 
                                        onClick={() => navigate(nudge.path)}
                                        className="text-xs font-black text-heading hover:text-indigo-600 transition-all flex items-center gap-2"
                                    >
                                        ACTION <span className="text-lg">→</span>
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                    
                    {/* Activity Feed Placeholder */}
                    <div className="card p-8 border-dashed bg-slate-50 border-slate-200 flex items-center justify-center opacity-70 shadow-none">
                        <p className="text-xs font-bold uppercase tracking-widest text-muted">Recent Activity Feed Loading...</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
