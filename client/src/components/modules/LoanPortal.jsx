import React, { useState } from 'react';
import { motion } from 'framer-motion';

const LoanPortal = () => {
    const [loanAmount, setLoanAmount] = useState(4000000);
    const banks = [
        { name: 'HDFC Credila', rate: '10.2%', tenure: '12 Years', type: 'Unsecured', logo: '🏛️' },
        { name: 'ICICI Bank', rate: '11.5%', tenure: '10 Years', type: 'Partial Collateral', logo: '🏦' },
        { name: 'SBI Global', rate: '9.8%', tenure: '15 Years', type: 'Secured', logo: '🏫' },
        { name: 'Avanse', rate: '12.4%', tenure: '10 Years', type: 'Unsecured', logo: '💳' },
    ];

    return (
        <div className="pt-24 px-10 max-w-7xl mx-auto space-y-12 pb-20">
            <div className="flex justify-between items-end border-b border-slate-200 pb-8">
                <div>
                    <h2 className="text-4xl font-black text-heading leading-tight mb-2 tracking-tight uppercase">Loan Conversion Portal</h2>
                    <p className="text-body max-w-lg font-medium">Real-time bank matching and collateral-free eligibility engine.</p>
                </div>
                <div className="flex gap-4">
                    <button className="btn-secondary">DOWNLOAD GUIDE</button>
                    <button className="btn-primary shadow-lg shadow-indigo-100">TALK TO EXPERT</button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                <div className="lg:col-span-4 space-y-8">
                    <div className="card p-8 bg-white border-slate-200 shadow-xl shadow-slate-100 space-y-8">
                        <div className="space-y-4">
                            <label className="text-[10px] font-black text-muted uppercase tracking-widest block">Required Loan Amount</label>
                            <div className="text-3xl font-mono font-black text-indigo-600">₹{(loanAmount / 100000).toFixed(1)} Lakhs</div>
                            <input 
                                type="range" min={500000} max={10000000} step={100000}
                                value={loanAmount}
                                onChange={(e) => setLoanAmount(parseInt(e.target.value))}
                                className="w-full h-1 bg-slate-100 rounded-full accent-indigo-600"
                            />
                        </div>

                        <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-xl space-y-2">
                            <div className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">Eligibility Score</div>
                            <div className="text-2xl font-mono font-black text-indigo-700">740 <span className="text-xs text-muted font-normal italic">Excellent</span></div>
                            <p className="text-[10px] text-body italic">"You qualify for collateral-free loans up to ₹45L at HDFC Credila."</p>
                        </div>
                    </div>

                    <div className="card p-6 bg-slate-50 border-slate-200 border-dashed">
                        <button className="w-full h-24 border-2 border-dashed border-slate-300 rounded-xl flex flex-col items-center justify-center gap-2 hover:border-indigo-400 hover:bg-white transition-all text-muted">
                            <span className="text-2xl">+</span>
                            <span className="text-[10px] font-black uppercase tracking-widest">Upload Income Proof</span>
                        </button>
                    </div>
                </div>

                <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                    {banks.map((bank, i) => (
                        <motion.div 
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            key={bank.name} 
                            className="card p-8 bg-white border-slate-200 hover:shadow-2xl hover:shadow-indigo-50 transition-all flex flex-col justify-between"
                        >
                            <div className="flex justify-between items-start mb-6">
                                <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-2xl border border-slate-100">{bank.logo}</div>
                                <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${bank.type === 'Unsecured' ? 'bg-teal/10 text-teal' : 'bg-gold/10 text-gold'}`}>
                                    {bank.type}
                                </span>
                            </div>
                            
                            <div>
                                <h3 className="text-2xl font-black text-heading mb-1">{bank.name}</h3>
                                <div className="flex gap-4 mt-4">
                                    <div>
                                        <div className="text-[9px] font-black text-muted uppercase">Interest Rate</div>
                                        <div className="text-lg font-mono font-black text-indigo-600">{bank.rate}</div>
                                    </div>
                                    <div className="w-[1px] bg-slate-100"></div>
                                    <div>
                                        <div className="text-[9px] font-black text-muted uppercase">Max Tenure</div>
                                        <div className="text-lg font-mono font-black text-heading">{bank.tenure}</div>
                                    </div>
                                </div>
                            </div>

                            <button className="w-full mt-8 py-3 rounded-lg border border-indigo-600 text-indigo-600 font-black text-xs hover:bg-indigo-600 hover:text-white transition-all uppercase tracking-widest">
                                Apply Now →
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default LoanPortal;
