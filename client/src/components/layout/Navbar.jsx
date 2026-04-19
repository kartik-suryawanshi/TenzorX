import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import useUserStore from '../../store/userStore';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const user = useUserStore((state) => state.user);
  const profile = useUserStore((state) => state.profile);
  const logout = useUserStore((state) => state.logout);
  const [showTools, setShowTools] = useState(false);

  const mainTabs = [
    { id: 'dashboard', label: 'Dashboard', path: '/dashboard' },
    { id: 'navigator', label: 'Navigator', path: '/navigator' },
    { id: 'loan', label: 'Loan Portal', path: '/loan' },
    { id: 'mentor', label: 'AI Mentor', path: '/mentor' },
  ];

  const allTools = [
    { id: 'roi', label: 'ROI Calc', path: '/roi' },
    { id: 'admission', label: 'Admission Predict', path: '/admission' },
    { id: 'exam-hub', label: 'Exam Hub', path: '/exam-hub' },
    { id: 'compare', label: 'Uni Compare', path: '/compare' },
    { id: 'sop', label: 'SOP Assistant', path: '/sop' },
    { id: 'scholarships', label: 'Scholarships', path: '/scholarships' },
    { id: 'visa', label: 'Visa Estimator', path: '/visa' },
    { id: 'timeline', label: 'Timeline', path: '/timeline' },
    { id: 'docs', label: 'Doc Assistant', path: '/docs' },
    { id: 'emi', label: 'EMI Planner', path: '/emi' },
  ];

  if (location.pathname === '/' || location.pathname === '/onboarding') return null;

  return (
    <nav className="fixed top-0 left-0 right-0 h-[72px] bg-white/80 border-b border-border text-heading z-[60] flex items-center px-10 backdrop-blur-xl">
      <div 
        className="flex items-center gap-3 mr-12 cursor-pointer"
        onClick={() => navigate('/dashboard')}
      >
        <div className="w-9 h-9 bg-indigo rounded-xl flex items-center justify-center font-black text-white text-sm shadow-lg shadow-indigo/20">ES</div>
        <span className="font-sans text-xl font-bold tracking-tight text-heading">EduFin<span className="text-indigo-600">Stack</span></span>
      </div>
      
      <div className="flex gap-1 items-center">
        <div className="flex gap-1 bg-slate-50 p-1 rounded-xl border border-border mr-4">
            {mainTabs.map((tab) => (
            <button
                key={tab.id}
                onClick={() => navigate(tab.path)}
                className={`px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all ${
                location.pathname === tab.path 
                    ? 'bg-white text-indigo-600 shadow-sm border border-border' 
                    : 'text-muted hover:text-heading hover:bg-white/50'
                }`}
            >
                {tab.label}
            </button>
            ))}
        </div>

        <div className="relative">
            <button 
                onClick={() => setShowTools(!showTools)}
                className={`px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest border border-border transition-all flex items-center gap-2 bg-white hover:bg-slate-50 ${showTools ? 'ring-2 ring-indigo-100 border-indigo-400' : ''}`}
            >
                ALL TOOLS {showTools ? '▲' : '▼'}
            </button>

            <AnimatePresence>
                {showTools && (
                    <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute top-full left-0 mt-3 w-64 bg-white border border-border rounded-2xl shadow-2xl p-2 grid grid-cols-1 backdrop-blur-xl"
                    >
                        {allTools.map(tool => (
                            <button
                                key={tool.id}
                                onClick={() => { navigate(tool.path); setShowTools(false); }}
                                className="w-full text-left p-3 rounded-xl text-[10px] font-bold uppercase tracking-widest text-muted hover:bg-indigo-50 hover:text-indigo-700 transition-all flex items-center justify-between group"
                            >
                                {tool.label}
                                <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                            </button>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
      </div>

      <div className="ml-auto flex items-center gap-6">
        {profile && (
            <div className="hidden md:flex flex-col items-end">
                <span className="text-[10px] text-muted font-bold uppercase tracking-widest">{profile.stage}</span>
                <span className="text-xs font-mono font-bold text-gold">LVL {profile.level}</span>
            </div>
        )}
        
        {user ? (
            <div className="flex items-center gap-4">
                <div className="p-0.5 rounded-full border-2 border-indigo-100">
                  <img src={user.photoURL} alt="avatar" className="w-8 h-8 rounded-full" />
                </div>
                <button 
                  onClick={logout}
                  className="text-xs font-bold text-rose-500 hover:text-rose-600 transition-all uppercase tracking-widest"
                >
                  Logout
                </button>
            </div>
        ) : (
            <button 
                onClick={() => navigate('/')}
                className="btn-gold px-5 py-2 text-xs font-black uppercase"
            >
                Login
            </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
