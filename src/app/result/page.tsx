'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Trophy, Zap, AlertTriangle, Crosshair, Target, Heart } from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';

interface RetroResult {
    overallScore: number;
    rank: string;
    rankTitle: string;
    summary: string;
    scores: {
        originality: number;
        feasibility: number;
        marketPotential: number;
        techComplexity: number;
        wowFactor: number;
    };
    strengths: string[];
    weaknesses: string[];
    suggestions: string[];
    verdict: string;
    
    // Legacy fields from original check API
    originality_score?: number;
    similarity_percentage?: string;
    similar_ideas?: Array<{
        title: string;
        similarity: string;
        description: string;
    }>;
}

export default function ResultPage() {
    const [result, setResult] = useState<RetroResult | null>(null);
    const router = useRouter();

    useEffect(() => {
        const stored = sessionStorage.getItem('last_check_result');
        if (!stored) {
            router.push('/dashboard');
            return;
        }
        setResult(JSON.parse(stored));
    }, [router]);

    if (!result) return (
        <div className="min-h-screen flex items-center justify-center text-[var(--neon-green)] retro-title text-4xl animate-pulse">
            LOADING ASSETS...
        </div>
    );

    const getRankColor = (rank: string) => {
        switch (rank) {
            case 'S': return 'text-[var(--neon-yellow)] drop-shadow-[0_0_20px_var(--neon-yellow)]';
            case 'A': return 'text-[var(--neon-green)] drop-shadow-[0_0_15px_var(--neon-green)]';
            case 'B': return 'text-[var(--neon-cyan)] drop-shadow-[0_0_10px_var(--neon-cyan)]';
            case 'C': return 'text-orange-400 drop-shadow-[0_0_10px_orange]';
            default: return 'text-[var(--neon-pink)] drop-shadow-[0_0_10px_var(--neon-pink)]';
        }
    };

    return (
        <div className="min-h-screen text-white pb-20 w-full pt-32">
            <Navbar />

            <main className="w-full max-w-5xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="space-y-12"
                >
                    {/* Header Banner */}
                    <div className="text-center bg-black border-4 border-[var(--neon-yellow)] p-6 shadow-[0_0_20px_var(--neon-yellow)]">
                        <h1 className="text-4xl md:text-6xl font-bold retro-title text-[var(--neon-yellow)] uppercase mb-2">STAGE CLEAR!</h1>
                        <p className="text-[var(--neon-cyan)] uppercase text-xl animate-pulse">ANALYSIS COMPLETE</p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Main Stats Panel */}
                        <div className="lg:col-span-1 retro-container flex flex-col items-center justify-center text-center space-y-6">
                            <h2 className="text-2xl text-[var(--neon-green)] mb-4">FINAL RANK</h2>
                            
                            <motion.div 
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ type: 'spring', bounce: 0.5, delay: 0.5 }}
                                className={`text-9xl font-black ${getRankColor(result.rank)}`}
                            >
                                {result.rank}
                            </motion.div>
                            
                            <div className="text-2xl font-bold uppercase text-[var(--neon-pink)] border-y-2 border-[var(--neon-pink)] py-2 w-full">
                                {result.rankTitle}
                            </div>
                            
                            <div className="text-4xl">
                                SCORE: <span className="text-[var(--neon-green)]">{result.overallScore}</span>
                            </div>

                            <p className="text-sm text-[var(--neon-cyan)] mt-4">
                                {result.summary}
                            </p>
                        </div>

                        {/* Detail Stats Bars */}
                        <div className="lg:col-span-2 retro-container space-y-6">
                            <h2 className="text-2xl text-[var(--neon-cyan)] border-b-2 border-dashed border-[var(--neon-cyan)] pb-2 mb-6">PLAYER STATS</h2>
                            
                            <StatBar label="ORIGINALITY" value={result.scores?.originality || result.originalityScore || 0} color="var(--neon-green)" />
                            <StatBar label="FEASIBILITY" value={result.scores?.feasibility || 0} color="var(--neon-cyan)" />
                            <StatBar label="MARKET POTENTIAL" value={result.scores?.marketPotential || 0} color="var(--neon-yellow)" />
                            <StatBar label="TECH COMPLEXITY" value={result.scores?.techComplexity || 0} color="var(--neon-pink)" />
                            <StatBar label="WOW FACTOR" value={result.scores?.wowFactor || 0} color="orange" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Power-ups (Strengths) */}
                        <div className="retro-container border-[var(--neon-green)] shadow-[0_0_15px_var(--neon-green)]">
                            <h3 className="text-xl text-[var(--neon-green)] mb-4 flex items-center gap-2">
                                <Heart className="fill-[var(--neon-green)]" /> POWER-UPS FOUND
                            </h3>
                            <ul className="space-y-3">
                                {result.strengths?.map((s, i) => (
                                    <li key={i} className="flex gap-2 text-sm leading-relaxed">
                                        <span className="text-[var(--neon-green)]">&gt;</span> {s}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Enemies (Weaknesses) */}
                        <div className="retro-container border-[var(--neon-pink)] shadow-[0_0_15px_var(--neon-pink)]">
                            <h3 className="text-xl text-[var(--neon-pink)] mb-4 flex items-center gap-2">
                                <AlertTriangle className="text-[var(--neon-pink)]" /> ENEMIES DETECTED
                            </h3>
                            <ul className="space-y-3">
                                {result.weaknesses?.map((s, i) => (
                                    <li key={i} className="flex gap-2 text-sm leading-relaxed">
                                        <span className="text-[var(--neon-pink)]">!</span> {s}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Quests (Suggestions) */}
                        <div className="retro-container border-[var(--neon-yellow)] shadow-[0_0_15px_var(--neon-yellow)]">
                            <h3 className="text-xl text-[var(--neon-yellow)] mb-4 flex items-center gap-2">
                                <Target className="text-[var(--neon-yellow)]" /> QUEST OBJECTIVES
                            </h3>
                            <ul className="space-y-3">
                                {result.suggestions?.map((s, i) => (
                                    <li key={i} className="flex gap-2 text-sm leading-relaxed">
                                        <span className="text-[var(--neon-yellow)]">*</span> {s}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Final Verdict Box */}
                    <div className="retro-container bg-[var(--neon-pink)]/20 border-4 border-[var(--neon-pink)] shadow-[0_0_30px_var(--neon-pink)] text-center py-10">
                        <h2 className="text-2xl text-[var(--neon-pink)] mb-4">SYSTEM VERDICT</h2>
                        <p className="text-2xl md:text-3xl font-bold uppercase tracking-widest leading-relaxed">
                            "{result.verdict}"
                        </p>
                    </div>

                    <div className="flex justify-center pt-8">
                        <Link href="/check">
                            <button className="btn-retro-green text-2xl px-12 py-6 animate-pulse hover:animate-none">
                                PLAY AGAIN
                            </button>
                        </Link>
                    </div>
                </motion.div>
            </main>
        </div>
    );
}

function StatBar({ label, value, color }: { label: string, value: number, color: string }) {
    return (
        <div className="space-y-2">
            <div className="flex justify-between text-sm">
                <span className="uppercase">{label}</span>
                <span style={{ color }}>{value} / 100</span>
            </div>
            <div className="h-6 w-full bg-black border-2 border-white/20 p-1">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${value}%` }}
                    transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
                    className="h-full relative"
                    style={{ backgroundColor: color, boxShadow: `0 0 10px ${color}` }}
                />
            </div>
        </div>
    );
}
