'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { History, Search, Loader2, Sparkles, AlertCircle, TrendingUp } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Button from '@/components/Button';
import Link from 'next/link';

export default function HistoryPage() {
    const [ideas, setIdeas] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchIdeas();
    }, []);

    const fetchIdeas = async () => {
        try {
            const resp = await fetch('/api/user-ideas');
            const data = await resp.json();
            if (Array.isArray(data)) setIdeas(data);
        } catch (err) {
            console.error('Fetch error:', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen gradient-bg text-white">
            <Navbar />

            <main className="max-w-7xl mx-auto px-6 pt-32 pb-20 space-y-12">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div className="space-y-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-medium uppercase tracking-wider">
                            <History size={14} /> Your Innovation Journey
                        </div>
                        <h1 className="text-4xl font-bold tracking-tight">Idea <span className="gradient-text">History</span></h1>
                        <p className="text-gray-400 max-w-xl text-lg"> Review your previously checked hackathon concepts and track their originality over time. </p>
                    </div>

                    <div className="flex gap-4">
                        <Link href="/check">
                            <Button className="py-2.5 px-6 h-auto text-sm">New Check</Button>
                        </Link>
                    </div>
                </div>

                {loading ? (
                    <div className="flex flex-col items-center justify-center py-32 space-y-4 text-gray-400">
                        <Loader2 className="animate-spin text-purple-500" size={40} />
                        <p className="animate-pulse">Retrieving your archives...</p>
                    </div>
                ) : ideas.length === 0 ? (
                    <div className="glass-card p-20 text-center space-y-8 flex flex-col items-center border-dashed border-2 border-white/10">
                        <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center text-gray-600">
                            <Search size={40} />
                        </div>
                        <div className="space-y-2">
                            <h3 className="text-2xl font-bold">No history yet</h3>
                            <p className="text-gray-500">You haven't checked any hackathon ideas yet. Let's start building!</p>
                        </div>
                        <Link href="/check">
                            <Button className="px-10 h-14">Start My First Check</Button>
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-4">
                        {ideas.map((idea, idx) => (
                            <motion.div
                                key={idea.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.05 }}
                                className="glass-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6 hover:border-purple-500/30 transition-all border border-transparent shadow-md hover:shadow-purple-500/5 group"
                            >
                                <div className="flex items-start gap-5">
                                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-inner ${idea.originality_score >= 80 ? 'bg-gradient-to-br from-emerald-500 to-teal-600' :
                                            idea.originality_score >= 50 ? 'bg-gradient-to-br from-indigo-500 to-blue-600' :
                                                'bg-gradient-to-br from-rose-500 to-pink-600'
                                        }`}>
                                        <Sparkles size={24} />
                                    </div>
                                    <div className="space-y-1">
                                        <h3 className="text-lg font-bold group-hover:text-purple-400 transition-colors">{idea.title}</h3>
                                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-400 font-medium">
                                            <span className="flex items-center gap-1.5"><TrendingUp size={14} className="text-purple-500" /> {idea.domain}</span>
                                            <span className="w-1 h-1 rounded-full bg-white/10 hidden sm:block" />
                                            <span>{new Date(idea.created_at).toLocaleDateString()}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between sm:justify-end gap-10">
                                    <div className="text-right">
                                        <div className="text-xs text-gray-500 font-bold uppercase tracking-widest mb-1">Score</div>
                                        <div className={`text-2xl font-black ${idea.originality_score >= 80 ? 'text-emerald-400' :
                                                idea.originality_score >= 50 ? 'text-indigo-400' :
                                                    'text-rose-400'
                                            }`}>
                                            {idea.originality_score}%
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => {
                                            // Simulated re-view logic
                                            alert(`Re-viewing: ${idea.title}`);
                                        }}
                                        className="p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-all border border-white/5 group-hover:border-purple-500/20 group-hover:text-purple-400"
                                    >
                                        <ArrowRight size={20} />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}

function ArrowRight({ size }: { size: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6"></polyline>
        </svg>
    );
}
