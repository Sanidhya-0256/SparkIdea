'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Globe, Heart, MessageCircle, Share2, Sparkles, User, BadgeCheck } from 'lucide-react';
import Navbar from '@/components/Navbar';

const publicIdeas = [
    {
        id: '1',
        title: 'Decentralized Energy Grid',
        description: 'Using blockchain to allow neighbors to trade solar energy without a central utility provider.',
        domain: 'Blockchain',
        author: 'SolarPioneer',
        score: 94,
        likes: 124,
        comments: 18,
    },
    {
        id: '2',
        title: 'AI Smart Waste Bin',
        description: 'An IoT bin that automatically sorts recyclables from landfill waste using computer vision.',
        domain: 'IoT',
        author: 'EcoWarrior',
        score: 88,
        likes: 92,
        comments: 12,
    },
    {
        id: '3',
        title: 'Web3 Health Records',
        description: 'Patients own their medical data as encrypted NFTs, giving temporary access to doctors as needed.',
        domain: 'HealthTech',
        author: 'MedChain',
        score: 91,
        likes: 156,
        comments: 24,
    },
    {
        id: '4',
        title: 'Zero-Waste Supply Chain',
        description: 'Predictive AI for inventory that ensures zero perishables are ever lost to expiration.',
        domain: 'AI',
        author: 'LogisticsGuru',
        score: 82,
        likes: 64,
        comments: 8,
    }
];

export default function ExplorePage() {
    return (
        <div className="min-h-screen gradient-bg text-white">
            <Navbar />

            <main className="max-w-7xl mx-auto px-6 pt-32 pb-20 space-y-12">
                <div className="space-y-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium uppercase tracking-wider">
                        <Globe size={14} /> Shared Innovations
                    </div>
                    <h1 className="text-4xl font-bold tracking-tight">Explore Public <span className="gradient-text">Hackathon Ideas</span></h1>
                    <p className="text-gray-400 max-w-xl text-lg"> Get inspired by what others are building in the global hackathon community. </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {publicIdeas.map((idea, idx) => (
                        <motion.div
                            key={idea.id}
                            initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="glass-card hover:border-emerald-500/30 transition-all border border-transparent shadow-xl group flex flex-col sm:flex-row overflow-hidden"
                        >
                            <div className="p-8 flex-1 space-y-6">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white">
                                            <User size={16} />
                                        </div>
                                        <span className="text-sm font-medium text-gray-400">{idea.author}</span>
                                        <BadgeCheck className="text-blue-400" size={14} />
                                    </div>
                                    <div className="text-emerald-400 font-bold bg-emerald-400/10 px-3 py-1 rounded-full text-xs">
                                        {idea.score}% Unique
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <h3 className="text-2xl font-bold group-hover:text-emerald-400 transition-colors leading-tight">{idea.title}</h3>
                                    <span className="inline-block px-2 py-0.5 rounded-md bg-white/5 text-gray-500 text-xs font-semibold uppercase tracking-widest">{idea.domain}</span>
                                    <p className="text-gray-400 leading-relaxed text-sm lg:text-base">
                                        {idea.description}
                                    </p>
                                </div>

                                <div className="pt-6 border-t border-white/5 flex items-center gap-6">
                                    <button className="flex items-center gap-2 text-gray-500 hover:text-emerald-400 transition-colors">
                                        <Heart size={18} /> <span className="text-sm font-medium">{idea.likes}</span>
                                    </button>
                                    <button className="flex items-center gap-2 text-gray-500 hover:text-blue-400 transition-colors">
                                        <MessageCircle size={18} /> <span className="text-sm font-medium">{idea.comments}</span>
                                    </button>
                                    <button className="flex items-center gap-2 text-gray-500 hover:text-purple-400 transition-colors">
                                        <Share2 size={18} />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="glass-card p-12 text-center space-y-6 border-dashed border-2 border-white/10 hover:border-white/20 transition-all">
                    <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto text-yellow-400">
                        <Sparkles size={32} />
                    </div>
                    <div className="space-y-2">
                        <h3 className="text-2xl font-bold">Have a groundbreaking idea?</h3>
                        <p className="text-gray-500">Run a check and choose to make it public to inspire others.</p>
                    </div>
                </div>
            </main>
        </div>
    );
}
