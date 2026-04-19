import React from 'react';
import { motion } from 'framer-motion';

const ApplicationTimeline = () => {
    const milestones = [
        { month: 'MAY 2025', title: 'Profile Evaluation', description: 'Finalize your GPA and identify gaps in research/internships.', status: 'completed' },
        { month: 'JUN 2025', title: 'Standardized Tests', description: 'Take GRE/TOEFL and aim for your target scores.', status: 'completed' },
        { month: 'AUG 2025', title: 'University Shortlisting', description: 'Select 6-8 universities across Reach, Match, and Safe tiers.', status: 'current' },
        { month: 'SEP 2025', title: 'SOP & LOR Prep', description: 'Draft your Statement of Purpose and connect with recommenders.', status: 'future', urgent: true },
        { month: 'OCT 2025', title: 'Round 1 Applications', description: 'Submit applications for early action/priority deadlines.', status: 'future' },
        { month: 'DEC 2025', title: 'Interview Preparation', description: 'Practice for university-specific technical and behavioral interviews.', status: 'future' },
        { month: 'JAN 2026', title: 'Admission Decisions', description: 'Track portals for decision updates and scholarship offers.', status: 'future' },
        { month: 'MAR 2026', title: 'Loan & Financials', description: 'Apply for education loans and secure financial documents.', status: 'future' },
        { month: 'MAY 2026', title: 'I-20 & Visa Filing', description: 'Receive your I-20 and book your visa interview slot.', status: 'future' },
        { month: 'JUL 2026', title: 'Pre-Departure', description: 'Attend orientations and finalize your housing/travel.', status: 'future' },
    ];

    return (
        <div className="pt-24 px-10 max-w-4xl mx-auto">
            <div className="mb-12">
                <h2 className="text-3xl font-bold mb-4">Smart Application Timeline</h2>
                <p className="text-muted">A dynamic 12-month roadmap tailored to your target intake.</p>
            </div>

            <div className="card p-12 relative">
                {/* Connecting Line */}
                <div className="absolute left-[64px] top-24 bottom-24 w-[2px] bg-border"></div>
                
                <div className="space-y-12 relative z-10">
                    {milestones.map((m, i) => (
                        <div key={i} className="flex gap-10 items-start">
                            <div className="w-24 flex-shrink-0 text-right">
                                <span className={`font-mono text-sm font-bold ${m.status === 'completed' ? 'text-emerald' : 'text-muted'}`}>
                                    {m.month}
                                </span>
                            </div>

                            <div className="relative flex items-center justify-center pt-1">
                                {m.status === 'completed' ? (
                                    <div className="w-6 h-6 bg-emerald rounded-full flex items-center justify-center text-white text-[10px]">
                                        ✓
                                    </div>
                                ) : m.status === 'current' ? (
                                    <>
                                        <div className="w-6 h-6 bg-sky rounded-full"></div>
                                        <div className="absolute w-10 h-10 bg-sky/20 rounded-full animate-pulse-slow"></div>
                                    </>
                                ) : (
                                    <div className={`w-6 h-6 border-2 rounded-full bg-white ${m.urgent ? 'border-rose animate-pulse' : 'border-border'}`}></div>
                                )}
                            </div>

                            <div className={`flex-grow border p-4 rounded-xl transition-all ${m.urgent ? 'border-rose/30 bg-rose-50/30' : 'border-transparent'}`}>
                                <h4 className="font-bold text-dark">{m.title}</h4>
                                <p className="text-sm text-muted mt-1">{m.description}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-16 pt-8 border-t border-border flex justify-center">
                    <button className="btn-primary w-full max-w-md py-4 text-lg">
                        Start Loan Application Early →
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ApplicationTimeline;
