import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const EMIPlanner = () => {
    const [loan, setLoan] = useState({
        principal: 5000000,
        rate: 10.5,
        tenure: 10,
        moratorium: true
    });

    const [schedule, setSchedule] = useState([]);
    const [stats, setStats] = useState({ emi: 0, totalInterest: 0 });

    useEffect(() => {
        const P = loan.principal;
        const r = (loan.rate / 100) / 12;
        const n = loan.tenure * 12;
        
        const emi = P * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
        const totalInterest = (emi * n) - P;

        setStats({ emi: Math.round(emi), totalInterest: Math.round(totalInterest) });

        // Generate first 12 months for preview
        const newSchedule = [];
        let balance = P;
        for (let i = 1; i <= 12; i++) {
            const interest = balance * r;
            const principal = emi - interest;
            balance = balance - principal;
            newSchedule.push({
                month: i,
                payment: Math.round(emi),
                principal: Math.round(principal),
                interest: Math.round(interest),
                balance: Math.max(0, Math.round(balance))
            });
        }
        setSchedule(newSchedule);
    }, [loan]);

    return (
        <div className="pt-24 px-10 max-w-7xl mx-auto space-y-12 pb-20 text-heading">
            <div className="flex justify-between items-end border-b border-slate-200 pb-8">
                <div>
                    <h2 className="text-4xl font-black leading-tight mb-2 font-sans tracking-tight uppercase">EMI Strategic Planner</h2>
                    <p className="text-body max-w-lg font-medium">Advanced repayment modeling with moratorium support and prepayment simulation.</p>
                </div>
                <div className="flex gap-4">
                    <button className="btn-secondary">PREPAYMENT SIMULATOR</button>
                    <button className="btn-gold px-8 py-3 text-sm font-black uppercase tracking-widest shadow-lg shadow-gold/10">SHARE WITH FAMILY →</button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* Controls */}
                <div className="lg:col-span-4 space-y-8">
                    <div className="card p-8 bg-white border-slate-200 shadow-xl shadow-slate-100 space-y-8">
                        <div className="space-y-4">
                            <label className="text-[10px] font-black text-muted uppercase tracking-widest block">Loan Amount (₹)</label>
                            <div className="text-3xl font-mono font-black text-indigo-600">₹{(loan.principal / 100000).toFixed(1)} Lakhs</div>
                            <input 
                                type="range" min={1000000} max={15000000} step={100000}
                                value={loan.principal}
                                onChange={(e) => setLoan({...loan, principal: parseInt(e.target.value)})}
                                className="w-full h-1 bg-slate-100 rounded-full accent-indigo-600"
                            />
                        </div>

                        <div className="space-y-4">
                            <label className="text-[10px] font-black text-muted uppercase tracking-widest block">Repayment Tenure</label>
                            <div className="text-xl font-mono font-black text-heading">{loan.tenure} Years</div>
                            <input 
                                type="range" min={5} max={15} step={1}
                                value={loan.tenure}
                                onChange={(e) => setLoan({...loan, tenure: parseInt(e.target.value)})}
                                className="w-full h-1 bg-slate-100 rounded-full accent-indigo-600"
                            />
                        </div>

                        <div className="flex items-center justify-between p-4 bg-indigo-50 border border-indigo-100 rounded-xl">
                            <div>
                                <h4 className="text-xs font-black uppercase text-indigo-700">Moratorium Period</h4>
                                <p className="text-[10px] text-indigo-600 font-medium">24 months interest-only</p>
                            </div>
                            <button 
                                onClick={() => setLoan({...loan, moratorium: !loan.moratorium})}
                                className={`w-12 h-6 rounded-full transition-all relative ${loan.moratorium ? 'bg-indigo-600' : 'bg-slate-200'}`}
                            >
                                <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${loan.moratorium ? 'left-7' : 'left-1'}`}></div>
                            </button>
                        </div>
                    </div>

                    <div className="card p-8 bg-white border-slate-200">
                        <div className="text-[10px] font-black text-muted uppercase tracking-widest mb-2">Total Interest Outflow</div>
                        <div className="text-2xl font-mono font-black text-rose-500">₹{(stats.totalInterest / 100000).toFixed(2)} Lakhs</div>
                    </div>
                </div>

                {/* Schedule */}
                <div className="lg:col-span-8 card bg-white border-slate-200 overflow-hidden flex flex-col h-[520px] shadow-soft">
                    <div className="p-8 border-b border-slate-200 flex justify-between items-center bg-slate-50">
                        <h3 className="text-sm font-black uppercase tracking-widest text-muted">Amortization Schedule (First 12 Months)</h3>
                        <div className="text-right">
                            <div className="text-[9px] font-black text-muted uppercase">Fixed Monthly EMI</div>
                            <div className="text-2xl font-mono font-black text-indigo-600">₹{stats.emi.toLocaleString()}</div>
                        </div>
                    </div>
                    
                    <div className="flex-grow overflow-y-auto">
                        <table className="w-full text-left">
                            <thead className="sticky top-0 bg-white/95 backdrop-blur-md text-[10px] font-black uppercase text-muted tracking-widest border-b border-slate-200">
                                <tr>
                                    <th className="p-6">Month</th>
                                    <th className="p-6">Principal</th>
                                    <th className="p-6">Interest</th>
                                    <th className="p-6">Balance</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {schedule.map((row) => (
                                    <tr key={row.month} className="hover:bg-indigo-50 transition-colors">
                                        <td className="p-6 font-mono font-black text-indigo-600">{row.month}</td>
                                        <td className="p-6 text-sm font-bold text-heading">₹{row.principal.toLocaleString()}</td>
                                        <td className="p-6 text-sm font-bold text-body">₹{row.interest.toLocaleString()}</td>
                                        <td className="p-6 text-sm font-black text-heading font-mono">₹{row.balance.toLocaleString()}</td>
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

export default EMIPlanner;
