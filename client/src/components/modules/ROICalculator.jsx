import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const ROICalculator = () => {
    const [inputs, setInputs] = useState({
        tuition: 30, // in Lakhs
        living: 15,
        duration: 2,
        interest: 10.5,
        salary: 60, // Abroad salary in LPA
        scholarship: 0
    });

    const [chartData, setChartData] = useState([]);
    const [roi, setRoi] = useState(0);

    useEffect(() => {
        const data = [];
        const totalLoan = ((inputs.tuition + inputs.living) * inputs.duration) - inputs.scholarship;
        const interestRate = (inputs.interest / 100);
        
        let cumulativeEarnings = 0;
        let cumulativeDebt = totalLoan;

        // Generate 10 year projection
        for (let year = 1; year <= 10; year++) {
            // Debt grows with interest if not paid, but let's assume standard repayment
            const annualRepayment = (totalLoan / 7) + (cumulativeDebt * interestRate); // rough 7 year repayment
            if (year <= 7) {
                cumulativeDebt = Math.max(0, cumulativeDebt - (totalLoan / 7));
            } else {
                cumulativeDebt = 0;
            }

            // Salary grows 8% annually
            const currentSalary = inputs.salary * Math.pow(1.08, year - 1);
            cumulativeEarnings += currentSalary;

            data.push({
                year: `Year ${year}`,
                salary: Math.round(currentSalary),
                debt: Math.round(cumulativeDebt)
            });
        }
        setChartData(data);
        
        const netROI = (cumulativeEarnings / totalLoan) * 100;
        setRoi(Math.round(netROI));
    }, [inputs]);

    const SliderField = ({ label, keyName, min, max, unit }) => (
        <div className="space-y-4">
            <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-muted">
                <span>{label}</span>
                <span className="text-indigo-600 font-mono text-xs font-bold">{unit}{inputs[keyName]}</span>
            </div>
            <input 
                type="range" min={min} max={max} step={1}
                value={inputs[keyName]}
                onChange={(e) => setInputs({...inputs, [keyName]: parseInt(e.target.value)})}
                className="w-full h-1 bg-slate-100 rounded-full accent-indigo-600"
            />
        </div>
    );

    return (
        <div className="pt-24 px-10 max-w-7xl mx-auto space-y-12 pb-20">
            <div className="flex justify-between items-end border-b border-border pb-8">
                <div>
                    <h2 className="text-4xl font-black text-heading leading-tight mb-2 font-sans tracking-tight">ROI Intelligence</h2>
                    <p className="text-body max-w-lg font-medium">Advanced 10-year financial modeling with Recharts integration.</p>
                </div>
                <div className="text-right">
                    <div className="text-5xl font-mono font-black text-indigo-600 leading-none">{roi}%</div>
                    <div className="text-[10px] font-black text-muted uppercase tracking-widest mt-2">PROJECTED 10-YEAR ROI</div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                {/* Left: Sliders */}
                <div className="lg:col-span-4 card p-8 space-y-8 bg-white border-slate-200 shadow-xl shadow-slate-100">
                    <SliderField label="Tuition / Year (Lakhs)" keyName="tuition" min={5} max={80} unit="₹" />
                    <SliderField label="Living / Year (Lakhs)" keyName="living" min={2} max={40} unit="₹" />
                    <SliderField label="Starting Salary (LPA)" keyName="salary" min={20} max={150} unit="₹" />
                    <SliderField label="Scholarship Amount (Lakhs)" keyName="scholarship" min={0} max={50} unit="₹" />
                    <SliderField label="Loan Interest Rate (%)" keyName="interest" min={7} max={16} unit="" />
                    
                    <button className="w-full btn-primary py-4 font-black shadow-lg shadow-indigo-100 mt-4">
                        GET FULL AUDIT PDF
                    </button>
                </div>

                {/* Right: Charts */}
                <div className="lg:col-span-8 flex flex-col gap-8">
                    <div className="card p-8 bg-white border-slate-200 h-[450px] shadow-soft">
                        <h3 className="text-xs font-black text-muted uppercase tracking-[0.2em] mb-8">Salary Growth vs Loan Burden</h3>
                        <ResponsiveContainer width="100%" height="90%">
                            <AreaChart data={chartData}>
                                <defs>
                                    <linearGradient id="colorSal" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.2}/>
                                        <stop offset="95%" stopColor="#4F46E5" stopOpacity={0}/>
                                    </linearGradient>
                                    <linearGradient id="colorDebt" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.2}/>
                                        <stop offset="95%" stopColor="#F59E0B" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                                <XAxis dataKey="year" stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                                <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(v) => `₹${v}L`} />
                                <Tooltip 
                                    contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '12px', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                                    itemStyle={{ fontSize: '12px', fontWeight: '800' }}
                                />
                                <Area type="monotone" dataKey="salary" stroke="#4F46E5" fillOpacity={1} fill="url(#colorSal)" strokeWidth={3} />
                                <Area type="monotone" dataKey="debt" stroke="#F59E0B" fillOpacity={1} fill="url(#colorDebt)" strokeWidth={3} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="card p-8 border-l-4 border-l-teal bg-white border-slate-200">
                            <span className="text-[10px] font-black text-teal uppercase tracking-widest mb-2 block">Break-even Year</span>
                            <div className="text-3xl font-mono font-black text-heading">Year 3.2 <span className="text-xs text-muted font-normal italic">Estimated</span></div>
                        </div>
                        <div className="card p-8 border-l-4 border-l-indigo-600 bg-white border-slate-200">
                            <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest mb-2 block">Monthly EMI Overlay</span>
                            <div className="text-3xl font-mono font-black text-heading">₹1.24 Lakhs <span className="text-xs text-muted font-normal italic">Post-grad</span></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ROICalculator;
