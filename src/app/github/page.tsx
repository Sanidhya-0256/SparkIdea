'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Github, Star, ExternalLink, Search, Loader2 } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Button from '@/components/Button';

interface Repo {
    id: number;
    name: string;
    description: string;
    stargazers_count: number;
    html_url: string;
    owner: {
        login: string;
        avatar_url: string;
    };
    language: string;
}

export default function GithubProjectsPage() {
    const [repos, setRepos] = useState<Repo[]>([]);
    const [loading, setLoading] = useState(true);
    const [query, setQuery] = useState('hackathon project ideas');

    useEffect(() => {
        fetchRepos();
    }, []);

    const fetchRepos = async (userQuery?: string) => {
        setLoading(true);
        try {
            const searchTerm = userQuery || query;
            const response = await fetch(`https://api.github.com/search/repositories?q=${encodeURIComponent(searchTerm)}&sort=stars&order=desc&per_page=9`);
            const data = await response.json();
            setRepos(data.items || []);
        } catch (error) {
            console.error('Error fetching repos:', error);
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
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-medium uppercase tracking-wider">
                            <Github size={14} /> Open Source Innovation
                        </div>
                        <h1 className="text-4xl font-bold tracking-tight">Similar <span className="gradient-text">GitHub Projects</span></h1>
                        <p className="text-gray-400 max-w-xl text-lg"> Analyze existing open-source implementations to identify gaps and build something unique. </p>
                    </div>

                    <div className="flex gap-2">
                        <div className="relative group">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-purple-400 transition-colors" size={18} />
                            <input
                                type="text"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && fetchRepos()}
                                className="glass-input !pl-10 !py-2.5 w-64 text-sm"
                                placeholder="Search repositories..."
                            />
                        </div>
                        <Button onClick={() => fetchRepos()} className="py-2.5 px-6 h-auto text-sm">Search</Button>
                    </div>
                </div>

                {loading ? (
                    <div className="flex flex-col items-center justify-center py-32 space-y-4 text-gray-400">
                        <Loader2 className="animate-spin text-purple-500" size={40} />
                        <p className="animate-pulse">Scanning the ecosystem...</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {repos.map((repo, idx) => (
                            <motion.div
                                key={repo.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="glass-card p-8 flex flex-col justify-between hover:border-indigo-500/30 transition-all border border-transparent shadow-xl h-full group"
                            >
                                <div className="space-y-4">
                                    <div className="flex items-center gap-3">
                                        <img
                                            src={repo.owner.avatar_url}
                                            alt={repo.owner.login}
                                            className="w-10 h-10 rounded-full border border-white/10"
                                        />
                                        <div>
                                            <h3 className="font-bold line-clamp-1 leading-tight group-hover:text-indigo-400 transition-colors">{repo.name}</h3>
                                            <span className="text-xs text-gray-500 font-medium">{repo.owner.login}</span>
                                        </div>
                                    </div>

                                    <p className="text-gray-400 text-sm leading-relaxed line-clamp-4 min-h-[5rem]">
                                        {repo.description || "No description provided."}
                                    </p>

                                    <div className="flex items-center gap-4 text-xs font-semibold uppercase tracking-wider">
                                        <div className="flex items-center gap-1 text-amber-400">
                                            <Star size={14} /> {repo.stargazers_count.toLocaleString()}
                                        </div>
                                        <div className="px-2 py-0.5 rounded-md bg-white/5 text-gray-400">
                                            {repo.language || "Unknown Language"}
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-8 pt-6 border-t border-white/5">
                                    <a
                                        href={repo.html_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-medium transition-all group-hover:bg-indigo-600/20 group-hover:text-indigo-400"
                                    >
                                        View Repository <ExternalLink size={16} />
                                    </a>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}
