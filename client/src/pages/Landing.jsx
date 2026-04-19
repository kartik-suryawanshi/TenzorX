import React from 'react';
import { motion } from 'framer-motion';
import { auth, googleProvider, signInWithPopup } from '../lib/firebase';
import { useNavigate } from 'react-router-dom';
import useUserStore from '../store/userStore';

const Landing = () => {
  const navigate = useNavigate();
  const user = useUserStore((state) => state.user);

  const handleLogin = async () => {
    try {
      if (user) {
        navigate('/dashboard');
        return;
      }
      const result = await signInWithPopup(auth, googleProvider);
      if (result.user) {
        navigate('/dashboard');
      }
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  return (
    <div className="min-h-screen bg-white relative overflow-hidden flex flex-col items-center justify-center px-6">
      {/* Background Decor */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-50 rounded-full blur-[120px] -z-0"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-50 rounded-full blur-[100px] -z-0"></div>
      
      <div className="max-w-4xl text-center space-y-12 relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 text-indigo-600 text-[10px] font-black tracking-widest border border-indigo-100 uppercase"
        >
          <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></div>
          EduFinStack V2.0 — Agentic Fintech for Students
        </motion.div>
        
        <h1 className="text-6xl md:text-8xl font-sans tracking-tight leading-[1] text-heading font-black">
          Your path to <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500 font-black">global degrees</span>
        </h1>
        
        <p className="text-xl text-body max-w-2xl mx-auto leading-relaxed font-medium">
          The ultimate unified stack for students. Career navigation, ROI mapping, and loan conversion — all powered by agentic AI.
        </p>
        
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 pt-6">
          <button 
            onClick={handleLogin}
            className="btn-primary flex items-center gap-3 px-10 py-5 text-lg shadow-xl shadow-indigo-200"
          >
            Start Your Journey 🎓
          </button>
          <button className="text-heading font-bold flex items-center gap-2 hover:text-indigo-600 transition-all">
            See how it works <span className="text-indigo-600 italic font-normal">in 2 mins</span>
          </button>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 pt-24">
          {[
            { label: 'Uni Matched', value: '450+', prefix: '' },
            { label: 'Admit Rate', value: '98%', prefix: '' },
            { label: 'Avg ROI', value: '240%', prefix: '' },
            { label: 'Global Mentors', value: '1,200', prefix: '' },
          ].map((stat, i) => (
            <div key={i} className="text-center group border-r border-border last:border-none px-4">
              <div className="text-4xl font-mono font-black text-heading mb-1">{stat.value}</div>
              <div className="text-[10px] text-muted font-black uppercase tracking-[0.2em]">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Landing;
