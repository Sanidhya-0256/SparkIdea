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
            <main className="max-w-7xl mx-auto p-6 sm:p-12 pt-32 sm:pt-40 space-y-12">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col md:flex-row items-center justify-between gap-8 pb-12 border-b border-white/5"
                >
                    <div className="space-y-4">
                        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
                            Check Your <span className="gradient-text">Hackathon Idea</span>
                        </h1>
                        <p className="text-gray-400 text-lg max-w-xl">
                            Upload your concept and we'll analyze its originality across 50,000+ past projects.
                        </p>
                    </div>
                    <motion.div whileHover={{ scale: 1.05 }}>
                        <Link href="/check">
                            <Button className="h-16 px-8 text-lg rounded-2xl shadow-purple-500/20">
                                <PlusCircle className="mr-2" /> Start New Check
                            </Button>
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
                <div className="glass-card p-8">
                    <h2 className="text-xl font-bold mb-6">Recent Idea Checks</h2>
                    <div className="space-y-4">
                        {loading ? (
                            <div className="flex items-center justify-center p-12 text-gray-500">
                                <Loader2 className="animate-spin mr-2" /> Loading your activity...
                            </div>
                        ) : ideas.length === 0 ? (
                            <div className="p-12 text-center text-gray-500 border border-dashed border-white/10 rounded-2xl">
                                No checks yet. Get started by submitting your first idea!
                            </div>
                        ) : (
                            ideas.map((idea) => (
                                <div key={idea.id} className="flex items-center justify-between p-4 rounded-xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/5 cursor-pointer border-b border-white/5 last:border-b-0">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                                            <Sparkles size={20} />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold">{idea.title}</h3>
                                            <p className="text-xs text-gray-500">{idea.domain} • {new Date(idea.created_at).toLocaleDateString()}</p>
                                        </div>
                                    </div>
                                    <div className={`font-bold px-3 py-1 rounded-full text-sm border ${idea.originality_score >= 80 ? 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20' :
                                        idea.originality_score >= 50 ? 'text-indigo-400 bg-indigo-400/10 border-indigo-400/20' :
                                            'text-rose-400 bg-rose-400/10 border-rose-400/20'
                                        }`}>
                                        {idea.originality_score}% Unique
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
            className="glass-card p-6 flex flex-col gap-4"
        >
            <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center text-purple-400`}>
                {icon}
            </div>
            <div>
                <h4 className="text-gray-400 text-sm font-medium">{title}</h4>
                <p className="text-2xl font-bold">{value}</p>
            </div>
        </motion.div>
    );
}
