'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { CheckCircle2, AlertCircle, ExternalLink, Sparkles } from 'lucide-react';
import Logo from '@/components/Logo';
import Button from '@/components/Button';
import Link from 'next/link';
import Navbar from '@/components/Navbar';

interface CheckResult {
    originality_score: number;
    similarity_percentage: string;
    verdict: string;
    similar_ideas: Array<{
        title: string;
        similarity: string;
        description: string;
    }>;
}

export default function ResultPage() {
    const [result, setResult] = useState<CheckResult | null>(null);
    const router = useRouter();

    useEffect(() => {
        const stored = sessionStorage.getItem('last_check_result');
        if (!stored) {
            router.push('/dashboard');
            return;
        }
        setResult(JSON.parse(stored));
    }, [router]);

    if (!result) return null;

    const getScoreColor = (score: number) => {
        if (score >= 80) return "text-emerald-400";
        if (score >= 50) return "text-indigo-400";
        if (score >= 30) return "text-amber-400";
        return "text-rose-400";
    };

    const getProgressColor = (score: number) => {
        if (score >= 80) return "bg-emerald-400";
        if (score >= 50) return "bg-indigo-400";
        if (score >= 30) return "bg-amber-400";
        return "bg-rose-400";
    };

    return (
        <div className="min-h-screen gradient-bg text-white pb-20">
            <Navbar />

            <main className="max-w-4xl mx-auto px-6 pt-32 sm:pt-40">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="space-y-12"
                >
                    {/* Hero Section */}
                    <div className="glass-card p-10 sm:p-14 relative overflow-hidden text-center space-y-8">
                        {/* Decorative Background Glow */}
                        <div className={`absolute -top-24 left-1/2 -translate-x-1/2 w-64 h-64 ${getProgressColor(result.originality_score)} opacity-20 blur-[100px] rounded-full`} />

                        <div className="space-y-4">
                            <h1 className="text-2xl font-bold tracking-tight text-gray-400 uppercase letter-spacing-wide">Originality Report</h1>
                            <div className="relative">
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3 }}
                                    className={`text-8xl sm:text-9xl font-black ${getScoreColor(result.originality_score)} relative z-10`}
                                >
                                    {result.originality_score}%
                                </motion.div>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex items-center justify-center gap-2">
                                <span className={`text-2xl font-bold ${getScoreColor(result.originality_score)}`}>{result.verdict}</span>
                                {result.originality_score >= 80 ? <CheckCircle2 className="text-emerald-400" /> : <AlertCircle className="text-amber-400" />}
                            </div>
                            <p className="text-gray-400 max-w-md mx-auto">
                                Based on semantic similarity detection across thousands of hackathon projects.
                            </p>
                        </div>

                        {/* Similarity Meter */}
                        <div className="max-w-md mx-auto space-y-3">
                            <div className="flex justify-between text-sm font-medium">
                                <span className="text-gray-400">Similarity Percentage</span>
                                <span className="text-indigo-400">{result.similarity_percentage}%</span>
                            </div>
                            <div className="h-3 w-full bg-white/5 rounded-full overflow-hidden border border-white/10">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${parseFloat(result.similarity_percentage)}%` }}
                                    transition={{ duration: 1, ease: "easeOut" }}
                                    className={`h-full ${getProgressColor(result.originality_score)} relative shadow-lg shadow-indigo-500/20`}
                                />
                            </div>
                        </div>

                        <div className="pt-8 flex flex-wrap gap-4 justify-center">
                            <Link href="/check">
                                <Button className="h-12 px-6">Try New Idea</Button>
                            </Link>
                            <Button variant="outline" className="h-12 px-6 border-white/10 hover:bg-white/5">Export Analysis</Button>
                        </div>
                    </div>

                    {/* Similar Projects List */}
                    <div className="space-y-6">
                        <h2 className="text-2xl font-bold flex items-center gap-2">
                            <Sparkles size={24} className="text-purple-400" /> Related Concepts Found
                        </h2>
                        <div className="grid grid-cols-1 gap-4">
                            {result.similar_ideas.length > 0 ? (
                                result.similar_ideas.map((idea, idx) => (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: idx * 0.1 }}
                                        className="glass-card p-6 flex items-center justify-between hover:border-purple-500/30 transition-all border border-transparent"
                                    >
                                        <div className="space-y-2">
                                            <h3 className="font-bold text-lg">{idea.title}</h3>
                                            <p className="text-sm text-gray-400 line-clamp-1">{idea.description}</p>
                                        </div>
                                        <div className="flex items-center gap-4 pl-6 border-l border-white/5 h-12">
                                            <div className="text-right">
                                                <div className="text-xs text-gray-500">Similarity</div>
                                                <div className="font-mono text-purple-400 font-bold">{idea.similarity}%</div>
                                            </div>
                                            <div className="p-2 hover:bg-white/5 rounded-lg transition-colors cursor-pointer">
                                                <ExternalLink size={18} className="text-gray-400" />
                                            </div>
                                        </div>
                                    </motion.div>
                                ))
                            ) : (
                                <div className="glass-card p-10 text-center text-gray-500 italic">
                                    No closely related projects were found. Your idea is unique!
                                </div>
                            )}
                        </div>
                    </div>
                </motion.div>
            </main>
        </div>
    );
}
