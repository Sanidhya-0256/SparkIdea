'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowLeft, Send, Loader2 } from 'lucide-react';
import Logo from '@/components/Logo';
import Input from '@/components/Input';
import Button from '@/components/Button';
import Link from 'next/link';
import Navbar from '@/components/Navbar';

const domains = [
    "Fintech", "MedTech", "AI", "Blockchain", "Web3",
    "Cybersecurity", "IoT", "Sustainability", "Education", "Other"
];

export default function CheckIdeaPage() {
    const [formData, setFormData] = useState({ title: '', description: '', domain: 'AI' });
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const resp = await fetch('/api/check-idea', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            const data = await resp.json();

            if (resp.ok) {
                // Store result in sessionStorage to pass to result page
                sessionStorage.setItem('last_check_result', JSON.stringify(data));
                router.push('/result');
            } else {
                alert(data.error || 'Check failed');
            }
        } catch (error) {
            console.error('Submission error:', error);
            alert('Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen gradient-bg text-white pb-12">
            <Navbar />

            <main className="max-w-3xl mx-auto px-6 pt-32 sm:pt-40">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-8"
                >
                    <div className="text-center space-y-4">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-medium">
                            <Sparkles size={14} /> AI-Powered Analysis
                        </div>
                        <h1 className="text-4xl font-bold">New Idea Check</h1>
                        <p className="text-gray-400">Describe your project and we'll analyze its originality.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="glass-card p-8 sm:p-10 space-y-6">
                        <Input
                            label="Project Title"
                            placeholder="e.g. Decentralized Health Records"
                            required
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        />

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-400">Project Description</label>
                            <textarea
                                required
                                rows={6}
                                className="glass-input resize-none"
                                placeholder="Explain the problem you're solving and how your solution works..."
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-400">Domain</label>
                            <select
                                className="glass-input appearance-none bg-[#0a0514]"
                                value={formData.domain}
                                onChange={(e) => setFormData({ ...formData, domain: e.target.value })}
                            >
                                {domains.map(d => <option key={d} value={d}>{d}</option>)}
                            </select>
                        </div>

                        <Button
                            type="submit"
                            className="w-full h-14 text-lg"
                            isLoading={loading}
                        >
                            {!loading && <Send size={20} className="mr-2" />}
                            {loading ? "Analyzing Originality..." : "Analyze Now"}
                        </Button>
                    </form>
                </motion.div>
            </main>
        </div>
    );
}
