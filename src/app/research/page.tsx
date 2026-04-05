'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, ExternalLink, Search, Loader2 } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Button from '@/components/Button';

interface Paper {
    title: string;
    summary: string;
    author: string;
    published: string;
    link: string;
}

export default function ResearchPage() {
    const [papers, setPapers] = useState<Paper[]>([]);
    const [loading, setLoading] = useState(true);
    const [query, setQuery] = useState('');

    useEffect(() => {
        fetchPapers('AI hackathon innovation');
    }, []);

    const fetchPapers = async (userQuery?: string) => {
        setLoading(true);
        try {
            const searchTerm = userQuery || query;
            
            // Use Google Scholar API route
            const response = await fetch(`/api/scholar?q=${encodeURIComponent(searchTerm)}`);
            
            if (!response.ok) {
                throw new Error(`API error! status: ${response.status}`);
            }
            
            const data = await response.json();
            setPapers(data.papers);
        } catch (error) {
            console.error('Error fetching papers:', error);
            // Fallback data is already handled by the API route
            setPapers([]);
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
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-medium uppercase tracking-wider">
                            <BookOpen size={14} /> Google Scholar Research
                        </div>
                        <h1 className="text-4xl font-bold tracking-tight">Academic <span className="gradient-text">Research Papers</span></h1>
                        <p className="text-gray-400 max-w-xl text-lg"> Explore the latest academic breakthroughs from Google Scholar to inspire your next hackathon project. </p>
                    </div>

                    <div className="flex gap-2">
                        <div className="relative group">
                            <div className="absolute left-3 inset-y-0 flex items-center pointer-events-none">
                                <Search className="text-gray-500 group-focus-within:text-purple-400 transition-colors mb-1" size={18} />
                            </div>
                            <input
                                type="text"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && fetchPapers()}
                                className="glass-input !pl-10 !py-2.5 w-64 text-sm"
                                placeholder="Search papers..."
                            />
                        </div>
                        <Button onClick={() => fetchPapers()} className="py-2.5 px-6 h-auto text-sm">Search</Button>
                    </div>
                </div>

                {loading ? (
                    <div className="flex flex-col items-center justify-center py-32 space-y-4 text-gray-400">
                        <Loader2 className="animate-spin text-purple-500" size={40} />
                        <p className="animate-pulse">Retrieving academic findings...</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {papers.map((paper, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="glass-card p-8 flex flex-col justify-between hover:border-blue-500/30 transition-all border border-transparent shadow-xl h-full group"
                            >
                                <div className="space-y-4">
                                    <h3 className="text-xl font-bold line-clamp-2 leading-tight group-hover:text-blue-400 transition-colors">{paper.title}</h3>
                                    <div className="flex items-center gap-2 text-xs text-gray-500">
                                        <span className="bg-white/5 py-1 px-2 rounded-md font-medium">{paper.author}</span>
                                        <span>•</span>
                                        <span>{new Date(paper.published).toLocaleDateString()}</span>
                                    </div>
                                    <p className="text-gray-400 text-sm leading-relaxed line-clamp-6 italic">
                                        {paper.summary}
                                    </p>
                                </div>

                                <div className="mt-8 pt-6 border-t border-white/5">
                                    <a
                                        href={paper.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-medium transition-all group-hover:bg-green-600/20 group-hover:text-green-400"
                                    >
                                        View on Google Scholar <ExternalLink size={16} />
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
