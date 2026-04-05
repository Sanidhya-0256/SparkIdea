'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, Sparkles, TrendingUp, Users, Clock, Zap, RefreshCw, Search, Filter } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Button from '@/components/Button';

interface AIdea {
    id: string;
    title: string;
    category: string;
    primaryTech: string;
    secondaryTech: string;
    problem: string;
    targetAudience: string;
    difficulty: string;
    timeframe: string;
    teamSize: number;
    features: string[];
    monetization: string;
    noveltyScore: number;
    marketPotential: number;
    description: string;
    generatedAt: string;
}

export default function AIIdeasPage() {
    const [ideas, setIdeas] = useState<AIdea[]>([]);
    const [loading, setLoading] = useState(true);
    const [category, setCategory] = useState('');
    const [difficulty, setDifficulty] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [categories, setCategories] = useState<string[]>([]);

    useEffect(() => {
        generateIdeas();
    }, []);

    const generateIdeas = async (filters?: { category?: string; difficulty?: string }) => {
        setLoading(true);
        try {
            const params = new URLSearchParams();
            params.append('count', '6');
            
            if (filters?.category) params.append('category', filters.category);
            if (filters?.difficulty) params.append('difficulty', filters.difficulty);
            
            const response = await fetch(`/api/ai-ideas?${params.toString()}`);
            
            if (!response.ok) {
                throw new Error(`API error! status: ${response.status}`);
            }
            
            const data = await response.json();
            setIdeas(data.ideas || []);
            setCategories(data.categories || []);
        } catch (error) {
            console.error('Error generating ideas:', error);
            setIdeas([]);
        } finally {
            setLoading(false);
        }
    };

    const filteredIdeas = ideas.filter(idea => {
        const matchesSearch = idea.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            idea.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            idea.primaryTech.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesSearch;
    });

    const getDifficultyColor = (difficulty: string) => {
        switch (difficulty) {
            case 'Beginner': return 'text-green-400 bg-green-400/10 border-green-400/20';
            case 'Intermediate': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20';
            case 'Advanced': return 'text-orange-400 bg-orange-400/10 border-orange-400/20';
            case 'Expert': return 'text-red-400 bg-red-400/10 border-red-400/20';
            default: return 'text-gray-400 bg-gray-400/10 border-gray-400/20';
        }
    };

    const getScoreColor = (score: number) => {
        if (score >= 90) return 'text-green-400';
        if (score >= 80) return 'text-blue-400';
        if (score >= 70) return 'text-yellow-400';
        return 'text-gray-400';
    };

    return (
        <div className="min-h-screen gradient-bg text-white">
            <Navbar />

            <main className="max-w-7xl mx-auto px-6 pt-32 pb-20 space-y-12">
                <div className="text-center space-y-6">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-medium uppercase tracking-wider">
                        <Sparkles size={16} /> AI-Powered Ideas
                    </div>
                    <h1 className="text-5xl font-bold tracking-tight">
                        Fresh Hackathon <span className="gradient-text">Ideas</span>
                    </h1>
                    <p className="text-gray-400 max-w-3xl mx-auto text-lg">
                        Generate innovative and unique hackathon project ideas using AI. Get personalized recommendations based on current trends, technologies, and market opportunities.
                    </p>
                </div>

                {/* Controls */}
                <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
                    <div className="flex flex-wrap gap-3">
                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="glass-input px-4 py-2 text-sm bg-white/5 border border-white/10 rounded-lg focus:border-purple-400/50"
                        >
                            <option value="" className="bg-black text-white">All Categories</option>
                            {categories.map(cat => (
                                <option key={cat} value={cat} className="bg-black text-white">{cat}</option>
                            ))}
                        </select>
                        
                        <select
                            value={difficulty}
                            onChange={(e) => setDifficulty(e.target.value)}
                            className="glass-input px-4 py-2 text-sm bg-white/5 border border-white/10 rounded-lg focus:border-purple-400/50"
                        >
                            <option value="" className="bg-black text-white">All Difficulties</option>
                            <option value="Beginner" className="bg-black text-white">Beginner</option>
                            <option value="Intermediate" className="bg-black text-white">Intermediate</option>
                            <option value="Advanced" className="bg-black text-white">Advanced</option>
                            <option value="Expert" className="bg-black text-white">Expert</option>
                        </select>
                        
                        <Button 
                            onClick={() => generateIdeas({ category, difficulty })}
                            className="py-2 px-6 text-sm flex items-center gap-2"
                        >
                            <Filter size={14} /> Apply Filters
                        </Button>
                    </div>

                    <div className="flex gap-3">
                        <div className="relative group">
                            <div className="absolute left-3 inset-y-0 flex items-center pointer-events-none">
                                <Search className="text-gray-500 group-focus-within:text-purple-400 transition-colors mb-1" size={18} />
                            </div>
                            <input
                                type="text"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                placeholder="Search ideas..."
                                className="glass-input !pl-10 !py-2.5 w-64 text-sm"
                            />
                        </div>
                        
                        <Button 
                            onClick={() => generateIdeas({ category, difficulty })}
                            className="py-2.5 px-6 text-sm flex items-center gap-2"
                        >
                            <RefreshCw size={14} /> Generate New
                        </Button>
                    </div>
                </div>

                {loading ? (
                    <div className="flex flex-col items-center justify-center py-32 space-y-4 text-gray-400">
                        <div className="relative">
                            <Sparkles className="animate-pulse text-purple-500" size={40} />
                            <div className="absolute inset-0 animate-ping bg-purple-500/20 rounded-full"></div>
                        </div>
                        <p className="animate-pulse">AI is generating innovative ideas...</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {filteredIdeas.map((idea, idx) => (
                            <motion.div
                                key={idea.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="glass-card p-8 hover:border-purple-500/30 transition-all border border-transparent shadow-xl h-full group"
                            >
                                <div className="space-y-6">
                                    {/* Header */}
                                    <div className="space-y-3">
                                        <div className="flex items-center justify-between">
                                            <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getDifficultyColor(idea.difficulty)}`}>
                                                {idea.difficulty}
                                            </span>
                                            <div className="flex items-center gap-3">
                                                <div className="flex items-center gap-1">
                                                    <TrendingUp size={14} className={getScoreColor(idea.noveltyScore)} />
                                                    <span className={`text-sm font-bold ${getScoreColor(idea.noveltyScore)}`}>
                                                        {idea.noveltyScore}
                                                    </span>
                                                </div>
                                                <div className="flex items-center gap-1">
                                                    <Zap size={14} className={getScoreColor(idea.marketPotential)} />
                                                    <span className={`text-sm font-bold ${getScoreColor(idea.marketPotential)}`}>
                                                        {idea.marketPotential}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                        <h3 className="text-2xl font-bold leading-tight group-hover:text-purple-400 transition-colors">
                                            {idea.title}
                                        </h3>
                                        <p className="text-gray-400 leading-relaxed">
                                            {idea.description}
                                        </p>
                                    </div>

                                    {/* Details */}
                                    <div className="grid grid-cols-2 gap-4 text-sm">
                                        <div className="flex items-center gap-2">
                                            <Users size={14} className="text-blue-400" />
                                            <span className="text-gray-300">{idea.teamSize} members</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Clock size={14} className="text-green-400" />
                                            <span className="text-gray-300">{idea.timeframe}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Lightbulb size={14} className="text-yellow-400" />
                                            <span className="text-gray-300">{idea.category}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <TrendingUp size={14} className="text-purple-400" />
                                            <span className="text-gray-300">{idea.targetAudience}</span>
                                        </div>
                                    </div>

                                    {/* Technologies */}
                                    <div className="space-y-2">
                                        <h4 className="text-sm font-semibold text-gray-300">Tech Stack</h4>
                                        <div className="flex flex-wrap gap-2">
                                            <span className="px-2 py-1 bg-blue-500/10 text-blue-400 text-xs rounded-md border border-blue-500/20">
                                                {idea.primaryTech}
                                            </span>
                                            <span className="px-2 py-1 bg-purple-500/10 text-purple-400 text-xs rounded-md border border-purple-500/20">
                                                {idea.secondaryTech}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Features */}
                                    <div className="space-y-2">
                                        <h4 className="text-sm font-semibold text-gray-300">Key Features</h4>
                                        <ul className="space-y-1">
                                            {idea.features.slice(0, 3).map((feature, featureIdx) => (
                                                <li key={featureIdx} className="text-sm text-gray-400 flex items-start gap-2">
                                                    <span className="text-purple-400 mt-0.5">•</span>
                                                    {feature}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    {/* Monetization */}
                                    <div className="pt-4 border-t border-white/5">
                                        <div className="flex items-center justify-between">
                                            <span className="text-xs text-gray-500">Monetization:</span>
                                            <span className="text-xs text-green-400 font-medium">{idea.monetization}</span>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}

                {filteredIdeas.length === 0 && !loading && (
                    <div className="text-center py-16 text-gray-400">
                        <Lightbulb size={48} className="mx-auto mb-4 opacity-50" />
                        <p className="text-lg">No ideas found. Try generating new ones!</p>
                    </div>
                )}
            </main>
        </div>
    );
}
