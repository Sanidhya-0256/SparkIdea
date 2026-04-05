'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Search, Clock, PlusCircle, Sparkles, Loader2 } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Button from '@/components/Button';
import Link from 'next/link';

export default function DashboardPage() {
    const router = useRouter();
    const [ideas, setIdeas] = React.useState<any[]>([]);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        fetchIdeas();
    }, []);

    const fetchIdeas = async () => {
        try {
            const resp = await fetch('/api/user-ideas');
            const data = await resp.json();
            if (Array.isArray(data)) setIdeas(data);
        } catch (err) {
            console.error('Fetch ideas error:', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen gradient-bg text-white">
            <Navbar />

            {/* Main Content */}
            <main className="max-w-5xl mx-auto p-6 sm:p-12 pt-32 sm:pt-40 space-y-12">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center text-center gap-8 pb-12 border-b border-neon-cyan/30"
                >
                    <div className="space-y-6">
                        <h1 className="text-3xl sm:text-5xl tracking-tight leading-loose md:leading-normal">
                            Check Your <br className="hidden sm:block" />
                            <span className="gradient-text mt-4 block">Hackathon Idea</span>
                        </h1>
                        <p className="text-neon-cyan/80 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed uppercase">
                            Upload your concept and we'll analyze its originality across 50,000+ past projects.
                        </p>
                    </div>
                    <motion.div whileHover={{ scale: 1.05 }} className="mt-4">
                        <Link href="/check" className="btn-retro-pink">
                            <PlusCircle className="mr-3 w-6 h-6" /> Start New Check
                        </Link>
                    </motion.div>
                </motion.div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <StatCard icon={<Search size={24} />} title="Checks Run" value={ideas.length.toString()} color="bg-blue-600/20" />
                    <StatCard icon={<Sparkles size={24} />} title="Unique Ideas" value={ideas.filter(i => i.originality_score >= 80).length.toString()} color="bg-purple-600/20" />
                    <StatCard icon={<Clock size={24} />} title="Recent Activity" value={ideas.length > 0 ? "Today" : "None"} color="bg-indigo-600/20" />
                </div>

                {/* Recent History */}
                <div className="glass-card p-4 sm:p-8">
                    <h2 className="text-xl sm:text-2xl text-neon-yellow text-center mb-8 uppercase tracking-wider">Recent Idea Checks</h2>
                    <div className="space-y-4">
                        {loading ? (
                            <div className="flex flex-col items-center justify-center p-12 text-neon-cyan">
                                <Loader2 className="animate-spin mb-4 w-8 h-8" /> 
                                <span className="uppercase text-sm animate-blink">Loading...</span>
                            </div>
                        ) : ideas.length === 0 ? (
                            <div className="p-12 text-center text-neon-pink border-2 border-dashed border-neon-pink/30 uppercase text-sm">
                                No checks yet. Get started by submitting your first idea!
                            </div>
                        ) : (
                            ideas.map((idea) => (
                                <div key={idea.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 sm:p-6 bg-black border-2 border-neon-cyan/50 hover:border-neon-cyan hover:shadow-[0_0_15px_var(--neon-cyan)] transition-all cursor-pointer gap-4">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 border-2 border-neon-yellow flex items-center justify-center text-neon-yellow">
                                            <Sparkles size={18} />
                                        </div>
                                        <div>
                                            <h3 className="text-neon-cyan uppercase text-xs sm:text-sm mb-2">{idea.title}</h3>
                                            <p className="text-[10px] sm:text-xs text-white/70 uppercase tracking-widest">{idea.domain} • {new Date(idea.created_at).toLocaleDateString()}</p>
                                        </div>
                                    </div>
                                    <div className={`font-bold px-4 py-2 text-xs uppercase border-2 flex-shrink-0 ${idea.originality_score >= 80 ? 'text-neon-green border-neon-green' :
                                        idea.originality_score >= 50 ? 'text-neon-yellow border-neon-yellow' :
                                            'text-neon-pink border-neon-pink'
                                        }`}>
                                        {idea.originality_score}% UNIQUE
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}

// Added Loader2 import at the top later manually or via multi-replace

function StatCard({ icon, title, value, color }: { icon: any, title: string, value: string, color: string }) {
    return (
        <motion.div
            whileHover={{ y: -5 }}
            className="glass-card p-6 flex flex-col items-center text-center gap-5"
        >
            <div className={`w-12 h-12 bg-black border-2 border-neon-cyan flex items-center justify-center text-neon-pink`}>
                {icon}
            </div>
            <div>
                <h4 className="text-neon-cyan text-xs uppercase tracking-widest mb-3">{title}</h4>
                <p className="text-xl sm:text-2xl text-white drop-shadow-[0_0_8px_white]">{value}</p>
            </div>
        </motion.div>
    );
}
