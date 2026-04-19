import React from 'react';
import { motion } from 'framer-motion';

const Navbar = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'home', label: 'Home' },
    { id: 'navigator', label: 'Navigator' },
    { id: 'roi', label: 'ROI Calc' },
    { id: 'loan', label: 'Loan' },
    { id: 'mentor', label: 'Mentor' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 h-[60px] bg-dark text-white z-50 flex items-center px-10 backdrop-blur-md bg-opacity-95">
      <div className="flex items-center gap-2 mr-12">
        <span className="font-mono text-xl font-bold">EduPath <span className="text-emerald">AI</span></span>
      </div>
      
      <div className="flex gap-4">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
              activeTab === tab.id 
                ? 'bg-emerald/10 text-emerald-300' 
                : 'hover:text-emerald-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="ml-auto">
        <button 
          onClick={() => setActiveTab('journey')}
          className="bg-emerald text-dark px-5 py-1.5 rounded-full text-sm font-bold transition-all hover:bg-emerald-400"
        >
          My Journey
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
