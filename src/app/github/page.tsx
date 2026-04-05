'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Github, Star, ExternalLink, Search, Loader2 } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Button from '@/components/Button';

interface Project {
    name: string;
    description: string;
    author: string;
    stars: number;
    forks: number;
    language: string;
    updated: string;
    url: string;
    topics: string[];
}

export default function GithubProjectsPage() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const [query, setQuery] = useState('');

    useEffect(() => {
        fetchProjects('hackathon innovation');
    }, []);

    const fetchProjects = async (userQuery?: string) => {
        setLoading(true);
        try {
            const searchTerm = userQuery || query;
            
            // Use our GitHub API route
            const response = await fetch(`/api/github?q=${encodeURIComponent(searchTerm)}`);
            
            if (!response.ok) {
                throw new Error(`API error! status: ${response.status}`);
            }
            
            const data = await response.json();
            
            // Validate and sanitize the projects data
            const validProjects = (data.projects || []).map((project: any) => ({
                ...project,
                stars: Number(project.stars) || 0,
                forks: Number(project.forks) || 0,
                name: project.name || 'Unknown Project',
                description: project.description || 'No description available.',
                author: project.author || 'Unknown',
                language: project.language || 'Unknown',
                url: project.url || '#',
                topics: Array.isArray(project.topics) ? project.topics : []
            }));
            
            setProjects(validProjects);
        } catch (error) {
            console.error('Error fetching projects:', error);
            // Set empty array on error to prevent UI issues
            setProjects([]);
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
                            <div className="absolute left-3 inset-y-0 flex items-center pointer-events-none">
                                <Search className="text-gray-500 group-focus-within:text-purple-400 transition-colors mb-1" size={18} />
                            </div>
                            <input
                                type="text"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && fetchProjects()}
                                className="glass-input !pl-10 !py-2.5 w-64 text-sm"
                                placeholder="Search projects..."
                            />
                        </div>
                        <Button onClick={() => fetchProjects()} className="py-2.5 px-6 h-auto text-sm">Search</Button>
                    </div>
                </div>

                {loading ? (
                    <div className="flex flex-col items-center justify-center py-32 space-y-4 text-gray-400">
                        <Loader2 className="animate-spin text-purple-500" size={40} />
                        <p className="animate-pulse">Scanning the ecosystem...</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {projects.map((project, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="glass-card p-8 flex flex-col justify-between hover:border-indigo-500/30 transition-all border border-transparent shadow-xl h-full group"
                            >
                                <div className="space-y-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold">
                                            {project.author.charAt(0).toUpperCase()}
                                        </div>
                                        <div>
                                            <h3 className="font-bold line-clamp-1 leading-tight group-hover:text-indigo-400 transition-colors">{project.name}</h3>
                                            <span className="text-xs text-gray-500 font-medium">{project.author}</span>
                                        </div>
                                    </div>

                                    <p className="text-gray-400 text-sm leading-relaxed line-clamp-4 min-h-[5rem]">
                                        {project.description || "No description provided."}
                                    </p>

                                    {project.topics && project.topics.length > 0 && (
                                        <div className="flex flex-wrap gap-1">
                                            {project.topics.slice(0, 3).map((topic, topicIdx) => (
                                                <span key={topicIdx} className="px-2 py-1 text-xs bg-indigo-500/10 text-indigo-400 rounded-md border border-indigo-500/20">
                                                    {topic}
                                                </span>
                                            ))}
                                            {project.topics.length > 3 && (
                                                <span className="px-2 py-1 text-xs bg-gray-500/10 text-gray-400 rounded-md">
                                                    +{project.topics.length - 3}
                                                </span>
                                            )}
                                        </div>
                                    )}

                                    <div className="flex items-center gap-4 text-xs font-semibold uppercase tracking-wider">
                                        <div className="flex items-center gap-1 text-amber-400">
                                            <Star size={14} /> {project.stars.toLocaleString()}
                                        </div>
                                        <div className="flex items-center gap-1 text-blue-400">
                                            <Github size={14} /> {project.forks.toLocaleString()}
                                        </div>
                                        <div className="px-2 py-0.5 rounded-md bg-white/5 text-gray-400">
                                            {project.language || "Unknown"}
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-8 pt-6 border-t border-white/5">
                                    <a
                                        href={project.url}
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
