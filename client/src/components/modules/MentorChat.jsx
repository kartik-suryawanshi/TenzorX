import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { db, ref, set, get, onValue } from '../../lib/firebase';
import useUserStore from '../../store/userStore';

const AIMentorChat = ({ compact = false }) => {
    const { user, profile } = useUserStore();
    const [messages, setMessages] = useState([
        { role: 'bot', text: 'Hello! I am your EduFinStack AI Mentor. I see you are in the ' + (profile?.stage || 'Explorer') + ' stage. How can I help you today?' }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const scrollRef = useRef(null);

    const quickChips = ["Which GRE score for NUS?", "Compare SBI vs HDFC loan", "SOP tips for MIT"];

    // Load Chat History from Firebase
    useEffect(() => {
        if (!user) return;
        const chatRef = ref(db, `chats/${user.uid}`);
        const unsubscribe = onValue(chatRef, (snapshot) => {
            if (snapshot.exists()) {
                const history = snapshot.val();
                if (Array.isArray(history)) {
                    setMessages(history);
                }
            }
        });
        return () => unsubscribe();
    }, [user]);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isTyping]);

    const saveChat = async (newMessages) => {
        if (!user) return;
        await set(ref(db, `chats/${user.uid}`), newMessages);
    };

    const handleSend = async (text) => {
        const msg = text || input;
        if (!msg.trim()) return;

        const updatedMessages = [...messages, { role: 'user', text: msg }];
        setMessages(updatedMessages);
        setInput('');
        setIsTyping(true);
        saveChat(updatedMessages);

        try {
            const webhookUrl = import.meta.env.VITE_N8N_WEBHOOK_URL;
            const response = await fetch(webhookUrl || 'http://localhost:8000/mentor-chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    message: msg,
                    history: updatedMessages.map(m => ({ role: m.role, content: m.text })),
                    user: user?.uid,
                    profile: profile
                })
            });
            const data = await response.json();
            const botMessage = data.response || "I've processed your request, but I'm having trouble formulating a specific answer right now. How else can I help?";
            const finalMessages = [...updatedMessages, { role: 'bot', text: botMessage }];
            setMessages(finalMessages);
            saveChat(finalMessages);
        } catch (err) {
            const fallback = [...updatedMessages, { role: 'bot', text: "I'm currently processing your request. In the meantime, did you know HDFC Credila offers special rates for NUS students?" }];
            setMessages(fallback);
            saveChat(fallback);
        }
        setIsTyping(false);
    };

    const FormattedText = ({ text }) => {
        if (!text) return null;
        // Split by double newlines for paragraphs
        return text.split('\n').map((paragraph, i) => {
            if (!paragraph.trim()) return <br key={i} />;
            
            // Handle bullet points
            const isBullet = paragraph.trim().startsWith('- ') || paragraph.trim().startsWith('• ');
            const cleanText = isBullet ? paragraph.trim().substring(2) : paragraph;

            // Handle bold text **bold**
            const parts = cleanText.split(/(\*\*.*?\*\*)/g);
            const content = parts.map((part, j) => {
                if (part.startsWith('**') && part.endsWith('**')) {
                    return <strong key={j} className="font-black text-indigo-900">{part.slice(2, -2)}</strong>;
                }
                return part;
            });

            return (
                <div key={i} className={`${isBullet ? 'pl-4 mb-2 relative' : 'mb-3'}`}>
                    {isBullet && <span className="absolute left-0 text-indigo-400">•</span>}
                    <p className="inline">{content}</p>
                </div>
            );
        });
    };

    return (
        <div className={`card overflow-hidden flex flex-col bg-white border-slate-200 shadow-xl ${compact ? 'h-96' : 'h-[600px] shadow-indigo-100/50'}`}>
            <div className="bg-indigo-50/50 p-4 flex items-center justify-between border-b border-indigo-100">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-xl shadow-lg shadow-indigo-200">🎓</div>
                    <div>
                        <div className="text-sm font-black text-heading uppercase tracking-widest">EduFin AI Mentor</div>
                        <div className="flex items-center gap-1.5">
                            <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-pulse"></div>
                            <div className="text-[10px] text-indigo-600 font-black uppercase">Online & Agentic</div>
                        </div>
                    </div>
                </div>
            </div>

            <div ref={scrollRef} className="flex-grow overflow-y-auto p-6 space-y-4 scroll-smooth bg-white">
                {messages.map((m, i) => (
                    <motion.div 
                        initial={{ opacity: 0, x: m.role === 'user' ? 10 : -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        key={i} 
                        className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                        <div className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                            m.role === 'user' 
                                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100 rounded-tr-none font-medium' 
                                : 'bg-slate-50 border border-slate-100 text-heading rounded-tl-none font-normal'
                        }`}>
                            <FormattedText text={m.text} />
                        </div>
                    </motion.div>
                ))}
                {isTyping && (
                    <div className="flex justify-start">
                        <div className="bg-slate-50 border border-slate-100 px-4 py-3 rounded-2xl flex gap-1">
                            <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce"></div>
                            <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                            <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                        </div>
                    </div>
                )}
            </div>

            <div className="p-4 bg-slate-50/50 border-t border-slate-100">
                {!compact && (
                    <div className="flex flex-wrap gap-2 mb-4">
                        {quickChips.map(chip => (
                            <button 
                                key={chip}
                                onClick={() => handleSend(chip)}
                                className="px-3 py-1.5 rounded-full text-[10px] font-bold text-indigo-600 border border-indigo-200 bg-white hover:bg-indigo-600 hover:text-white transition-all shadow-sm"
                            >
                                {chip}
                            </button>
                        ))}
                    </div>
                )}
                <div className="flex gap-2">
                    <input 
                        className="flex-grow input text-xs h-12 shadow-sm" 
                        placeholder="Ask your mentor..." 
                        value={input}
                        onChange={e => setInput(e.target.value)}
                        onKeyPress={e => e.key === 'Enter' && handleSend()}
                    />
                    <button onClick={() => handleSend()} className="btn-primary px-5 h-12 shadow-lg shadow-indigo-100">
                        <span className="text-xl">→</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AIMentorChat;
