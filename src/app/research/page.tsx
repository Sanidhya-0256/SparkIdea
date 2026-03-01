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
    const [query, setQuery] = useState('AI hackathon innovation');

    useEffect(() => {
        fetchPapers();
    }, []);

    const fetchPapers = async (userQuery?: string) => {
        setLoading(true);
        try {
            const searchTerm = userQuery || query;
            // arXiv API returns XML, so we need a basic parser or just regex for this simple demo
            // In a real app we'd use a parser, but let's keep it simple
            const response = await fetch(`https://export.arxiv.org/api/query?search_query=all:${encodeURIComponent(searchTerm)}&max_results=6`);
            const xmlText = await response.text();

            // Basic XML parsing with Regex for this lightweight helper
            const entries = xmlText.split('<entry>');
            entries.shift(); // Remove the header part

            const parsedPapers = entries.map(entry => {
                const title = entry.match(/<title>(.*?)<\/title>/s)?.[1]?.trim() || 'No Title';
                const summary = entry.match(/<summary>(.*?)<\/summary>/s)?.[1]?.trim().replace(/\n/g, ' ') || 'No Summary';
                const published = entry.match(/<published>(.*?)<\/published>/)?.[1] || '';
                const link = entry.match(/<id>(.*?)<\/id>/)?.[1] || '';
                const author = entry.match(/<author>\s*<name>(.*?)<\/name>/s)?.[1] || 'Unknown';

                return { title, summary, published, link, author };
            });

            setPapers(parsedPapers);
        } catch (error) {
            console.error('Error fetching papers:', error);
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
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-medium uppercase tracking-wider">
                            <BookOpen size={14} /> Open Access Research
                        </div>
                        <h1 className="text-4xl font-bold tracking-tight">AI & Tech <span className="gradient-text">Research Papers</span></h1>
                        <p className="text-gray-400 max-w-xl text-lg"> Explore the latest academic breakthroughs from arXiv to inspire your next hackathon project. </p>
                    </div>

                    <div className="flex gap-2">
                        <div className="relative group">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-purple-400 transition-colors" size={18} />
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
                                        className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-medium transition-all group-hover:bg-blue-600/20 group-hover:text-blue-400"
                                    >
                                        View on arXiv <ExternalLink size={16} />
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
