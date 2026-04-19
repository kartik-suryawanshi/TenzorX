import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CareerNavigator = () => {
    const [step, setStep] = useState(0);
    const [profile, setProfile] = useState({
        background: '',
        goals: '',
        budget: 50, // Lakhs
        riskAppetite: 'Medium',
        lifestyle: 'Urban',
        academicLevel: 'Graduate',
        testScores: { gre: 310, ielts: 7.5 },
        interests: []
    });
    const [results, setResults] = useState(null);
    const [loading, setLoading] = useState(false);

    const questions = [
        { key: 'background', q: "What is your current undergrad background?", type: 'select', options: ['Computer Science', 'Business', 'Liberal Arts', 'Engineering', 'Medicine'] },
        { key: 'goals', q: "What is your primary career goal?", type: 'select', options: ['High Salary', 'Research/PhD', 'PR Pathway', 'Entrepreneurship'] },
        { key: 'budget', q: "Total budget for education (INR Lakhs)?", type: 'range', min: 10, max: 150 },
        { key: 'riskAppetite', q: "Your financial risk appetite?", type: 'select', options: ['Safe (Low)', 'Moderate', 'Aggressive (High ROI)'] },
        { key: 'lifestyle', q: "Preferred lifestyle abroad?", type: 'select', options: ['Urban/Metropolitan', 'Quiet/Suburban', 'Research Campus'] },
        { key: 'interests', q: "Select top 3 interest areas", type: 'multi', options: ['AI/ML', 'Fintech', 'Renewable Energy', 'Design', 'Data Science', 'Public Policy'] }
    ];

    const nextStep = () => {
        if (step < questions.length - 1) setStep(step + 1);
        else handleAnalyze();
    };

    const handleAnalyze = async () => {
        setLoading(true);
        try {
            const webhookUrl = import.meta.env.VITE_N8N_WEBHOOK_URL;
            const response = await fetch(webhookUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    type: 'career_analysis',
                    profile: profile
                })
            });
            const data = await response.json();
            setResults(data);
        } catch (error) {
            setResults({
                archetype: "The Tech Visionary",
                countries: ["USA", "Germany", "Canada"],
                universities: [
                    { name: "Georgia Tech", match: 98, reason: "Leading AI research + Atlanta hub" },
                    { name: "TU Munich", match: 92, reason: "Informatics excellence + low tuition" },
                    { name: "Univ of Toronto", match: 89, reason: "AI pioneer hub + PR pathway" }
                ],
                courses: ["MS in CS (AI Specialization)", "Master of Data Science", "Information Systems"]
            });
        }
        setLoading(false);
    };

    return (
        <div className="pt-24 px-10 max-w-6xl mx-auto space-y-12 pb-20">
            <div className="flex justify-between items-end border-b border-border pb-8">
                <div>
                    <h2 className="text-4xl font-black text-heading leading-tight mb-2">AI Career Navigator</h2>
                    <p className="text-body max-w-lg font-medium">Our Agentic AI maps your personality and academics to global opportunities.</p>
                </div>
                {!results && (
                     <div className="text-right">
                        <span className="text-xs font-mono font-black text-indigo-600 tracking-widest">STEP {step + 1} / {questions.length}</span>
                        <div className="w-48 h-1.5 bg-slate-100 mt-2 rounded-full overflow-hidden border border-slate-200">
                            <motion.div 
                                className="h-full bg-indigo-600"
                                initial={{ width: 0 }}
                                animate={{ width: `${((step + 1) / questions.length) * 100}%` }}
                            />
                        </div>
                    </div>
                )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
                {!results ? (
                    <div className="md:col-span-12">
                        <motion.div 
                            key={step}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="card p-12 bg-white border-slate-200 shadow-xl shadow-slate-100 min-h-[400px] flex flex-col justify-center"
                        >
                            <h3 className="text-3xl font-black text-heading mb-10">{questions[step].q}</h3>
                            
                            <div className="flex flex-wrap gap-4">
                                {questions[step].type === 'select' && questions[step].options.map(opt => (
                                    <button 
                                        key={opt}
                                        onClick={() => { setProfile({...profile, [questions[step].key]: opt}); nextStep(); }}
                                        className={`px-8 py-4 rounded-xl border-2 transition-all font-bold ${
                                            profile[questions[step].key] === opt ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-slate-100 bg-slate-50 text-muted hover:border-indigo-200'
                                        }`}
                                    >
                                        {opt}
                                    </button>
                                ))}

                                {questions[step].type === 'range' && (
                                    <div className="w-full space-y-8">
                                        <div className="flex justify-between text-2xl font-mono text-indigo-600 font-black">
                                            <span>₹{profile.budget} Lakhs</span>
                                        </div>
                                        <input 
                                            type="range" min={questions[step].min} max={questions[step].max} 
                                            value={profile.budget}
                                            onChange={(e) => setProfile({...profile, budget: parseInt(e.target.value)})}
                                            className="w-full h-2 bg-slate-100 rounded-full accent-indigo-600 h-1"
                                        />
                                        <button onClick={nextStep} className="btn-primary py-4 px-10">Continue →</button>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    </div>
                ) : (
                    <>
                        {/* Results View */}
                        <div className="md:col-span-8 space-y-8">
                            <div className="grid grid-cols-1 gap-6">
                                {results.universities.map((uni, i) => (
                                    <motion.div 
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: i * 0.1 }}
                                        key={i} 
                                        className="card p-8 group hover:border-indigo-400 border-slate-200 transition-all flex justify-between items-center bg-white"
                                    >
                                        <div>
                                            <h4 className="text-xl font-black text-heading mb-1">{uni.name}</h4>
                                            <p className="text-sm text-body font-medium">{uni.reason}</p>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-2xl font-mono font-black text-indigo-600">{uni.match}%</div>
                                            <div className="text-[10px] font-bold text-muted uppercase tracking-widest">Match Score</div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        <div className="md:col-span-4 space-y-8">
                            <div className="card p-8 bg-indigo-600 shadow-2xl shadow-indigo-100 border-none text-white">
                                <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80 mb-2 block">Your Archetype</span>
                                <h3 className="text-4xl font-sans font-black leading-tight mb-6">{results.archetype}</h3>
                                <p className="text-sm opacity-90 leading-relaxed mb-8 font-medium">
                                    You prioritize innovation over safety, with a strong focus on technical debt and industry integration.
                                </p>
                                <button className="w-full py-4 bg-white text-indigo-700 font-black rounded-xl hover:bg-slate-50 transition-colors shadow-lg">
                                    Download Full Report
                                </button>
                            </div>

                            <div className="card p-8 bg-white border-slate-200">
                                <h3 className="text-[10px] font-black text-muted uppercase tracking-[0.2em] mb-6">Top 3 Countries</h3>
                                <div className="space-y-4">
                                    {results.countries.map(c => (
                                        <div key={c} className="flex justify-between items-center p-3 bg-slate-50 rounded-xl border border-slate-100">
                                            <span className="font-bold text-heading">{c}</span>
                                            <span className="text-[10px] font-black text-teal">RECOMMENDED</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default CareerNavigator;
