import React, { useState } from 'react';
import { motion } from 'framer-motion';

const DocumentAssistant = () => {
    const [docs, setDocs] = useState([
        { id: 1, name: 'Passport (Bio Page)', status: 'verified', category: 'Identity' },
        { id: 2, name: 'Graduation Transcript', status: 'pending', category: 'Academic' },
        { id: 3, name: 'GRE Score Report', status: 'verified', category: 'Academic' },
        { id: 4, name: 'Proof of Funds', status: 'missing', category: 'Financial' },
        { id: 5, name: 'Resume / CV', status: 'processing', category: 'Profile' },
    ]);

    const getStatusColor = (status) => {
        switch(status) {
            case 'verified': return 'text-teal bg-teal/10 border-teal/20';
            case 'pending': return 'text-gold bg-gold/10 border-gold/20';
            case 'missing': return 'text-rose-500 bg-rose-50 border-rose-100';
            case 'processing': return 'text-indigo-600 bg-indigo-50 border-indigo-100';
            default: return 'text-muted';
        }
    };

    return (
        <div className="pt-24 px-10 max-w-7xl mx-auto space-y-12 pb-20">
            <div className="flex justify-between items-end border-b border-slate-200 pb-8">
                <div>
                    <h2 className="text-4xl font-black leading-tight mb-2 uppercase tracking-tight text-heading">Document Control Center</h2>
                    <p className="text-body max-w-lg font-medium">Automated verification and compliance checklist for your global applications.</p>
                </div>
                <button className="btn-primary shadow-lg shadow-indigo-100">UPLOAD BUNDLE (.ZIP)</button>
            </div>

            <div className="card bg-white border-slate-200 overflow-hidden shadow-xl shadow-slate-100">
                <table className="w-full text-left">
                    <thead className="bg-slate-50 border-b border-slate-200">
                        <tr>
                            <th className="p-6 text-[10px] font-black uppercase text-muted tracking-widest">Document Name</th>
                            <th className="p-6 text-[10px] font-black uppercase text-muted tracking-widest">Category</th>
                            <th className="p-6 text-[10px] font-black uppercase text-muted tracking-widest">Verification Status</th>
                            <th className="p-6 text-[10px] font-black uppercase text-muted tracking-widest">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {docs.map((doc) => (
                            <tr key={doc.id} className="hover:bg-slate-50/50 transition-colors">
                                <td className="p-6">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-sm">📄</div>
                                        <span className="font-bold text-heading">{doc.name}</span>
                                    </div>
                                </td>
                                <td className="p-6">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-muted">{doc.category}</span>
                                </td>
                                <td className="p-6">
                                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${getStatusColor(doc.status)}`}>
                                        {doc.status}
                                    </span>
                                </td>
                                <td className="p-6">
                                    <button className="text-xs font-black text-indigo-600 hover:underline uppercase tracking-widest">Verify Now</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="card p-8 bg-indigo-50 border-indigo-100 flex items-start gap-4">
                    <div className="text-2xl mt-1">🧠</div>
                    <div>
                        <h4 className="text-sm font-black text-indigo-700 uppercase tracking-widest mb-2">AI Gap Analysis</h4>
                        <p className="text-xs text-indigo-900 opacity-80 leading-relaxed font-medium">Your Proof of Funds is missing. MIT requires a minimum of $55,000 liquid balance to issue I-20.</p>
                    </div>
                </div>
                <div className="card p-8 bg-slate-50 border-slate-200 border-dashed flex items-center justify-center text-center">
                    <div className="text-xs font-black text-muted uppercase tracking-widest">Scanning next intake requirements...</div>
                </div>
            </div>
        </div>
    );
};

export default DocumentAssistant;
