'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Gamepad2, Skull, Zap } from 'lucide-react';
import Navbar from '@/components/Navbar';

const domains = [
    "Fintech", "MedTech", "AI", "Blockchain", "Web3",
    "Cybersecurity", "IoT", "Sustainability", "Education", "Other"
];

export default function CheckIdeaPage() {
    const [formData, setFormData] = useState({ 
        title: '', 
        description: '', 
        domain: 'AI',
        teamSize: '',
        timeLimit: '',
        techStack: ''
    });
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            // First hit the original endpoint so we don't break existing functionality
            const baseResp = await fetch('/api/check-idea', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    title: formData.title,
                    description: formData.description,
                    domain: formData.domain
                }),
            });
            const baseData = await baseResp.json();

            // Next, hit the new retro AI analyze endpoint
            const analyzeResp = await fetch('/api/analyze-idea', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });
            const analyzeData = await analyzeResp.json();

            if (baseResp.ok || analyzeResp.ok) {
                // Combine results. We use baseData to ensure nothing breaks in original system
                const finalResult = { ...baseData, ...analyzeData };
                sessionStorage.setItem('last_check_result', JSON.stringify(finalResult));
                router.push('/result');
            } else {
                alert(baseData.error || analyzeData.error || 'Check failed');
            }
        } catch (error) {
            console.error('Submission error:', error);
            alert('SYSTEM ERROR. PLEASE RESTART LEVEL.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen text-white pb-12 w-full pt-32">
            <Navbar />

            <main className="w-full max-w-4xl mx-auto px-6 pt-12">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="space-y-8"
                >
                    <div className="text-center space-y-4">
                        <div className="inline-flex items-center justify-center border-4 border-[var(--neon-green)] px-4 py-2 bg-black text-[var(--neon-green)] animate-pulse">
                            <Gamepad2 className="mr-2" /> SELECT YOUR CHARACTER
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold retro-title uppercase">NEW IDEA CHECK</h1>
                        <p className="text-[var(--neon-cyan)] uppercase">&gt; INSERT MISSION OBJECTIVES...</p>
                    </div>

                    <form onSubmit={handleSubmit} className="retro-container space-y-6 form-glitch">
                        <div>
                            <label className="text-xs uppercase text-[var(--neon-green)] mb-2 block">PROJECT TITLE (REQUIRED)</label>
                            <input
                                required
                                className="glass-input"
                                placeholder="&gt; e.g. Cyber Punk Records..."
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            />
                        </div>

                        <div>
                            <label className="text-xs uppercase text-[var(--neon-green)] mb-2 block">PROJECT DESCRIPTION (REQUIRED)</label>
                            <textarea
                                required
                                rows={6}
                                className="glass-input resize-none bg-black/90 font-mono"
                                placeholder="&gt; EXPLAIN YOUR BUILD STRATEGY AND CORE LOOP..."
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="text-xs uppercase text-[var(--neon-green)] mb-2 block">DOMAIN (REQUIRED)</label>
                                <select
                                    className="glass-input bg-black appearance-none cursor-pointer"
                                    value={formData.domain}
                                    onChange={(e) => setFormData({ ...formData, domain: e.target.value })}
                                >
                                    {domains.map(d => <option key={d} value={d}>{d}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="text-xs uppercase text-[var(--neon-yellow)] mb-2 block">TEAM SIZE (OPTIONAL)</label>
                                <input
                                    type="text"
                                    className="glass-input border-[var(--neon-yellow)] text-[var(--neon-yellow)] focus:shadow-[0_0_15px_var(--neon-yellow)]"
                                    placeholder="&gt; e.g. 4 PLAYERS"
                                    value={formData.teamSize}
                                    onChange={(e) => setFormData({ ...formData, teamSize: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="text-xs uppercase text-[var(--neon-yellow)] mb-2 block">TIME LIMIT (OPTIONAL)</label>
                                <input
                                    type="text"
                                    className="glass-input border-[var(--neon-yellow)] text-[var(--neon-yellow)] focus:shadow-[0_0_15px_var(--neon-yellow)]"
                                    placeholder="&gt; e.g. 24 HOURS"
                                    value={formData.timeLimit}
                                    onChange={(e) => setFormData({ ...formData, timeLimit: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="text-xs uppercase text-[var(--neon-yellow)] mb-2 block">TECH STACK (OPTIONAL)</label>
                                <input
                                    type="text"
                                    className="glass-input border-[var(--neon-yellow)] text-[var(--neon-yellow)] focus:shadow-[0_0_15px_var(--neon-yellow)]"
                                    placeholder="&gt; e.g. NEXT.JS, SUPABASE..."
                                    value={formData.techStack}
                                    onChange={(e) => setFormData({ ...formData, techStack: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="pt-6 border-t-4 border-dashed border-[var(--neon-cyan)] mt-8">
                            <button
                                type="submit"
                                className="w-full text-xl btn-retro-pink py-6"
                                disabled={loading}
                            >
                                {!loading && <Zap className="mr-3" size={28} />}
                                {loading ? "PROCESSING DATA CORES..." : "ANALYZE IDEA"}
                            </button>
                        </div>
                    </form>
                </motion.div>
            </main>
        </div>
    );
}
