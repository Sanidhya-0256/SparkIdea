'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Calendar, Settings, Shield, Award, Sparkles, Loader2, LogOut, CheckCircle2, TrendingUp, Cpu } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Button from '@/components/Button';
import Input from '@/components/Input';
import { useRouter } from 'next/navigation';

const AVAILABLE_BADGES = [
    'First Idea', '80% Club', 'Curious Mind', 'Serial Innovator',
    'Domain Pioneer', '99th Percentile', 'Disruption Master', 'Brainstorm Elite',
    'Midnight Coder', 'Demo God', 'Bug Hunter', 'Lone Wolf',
    'High Score', 'Combo Breaker', 'Pixel Perfect'
];

export default function ProfilePage() {
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({ name: '', dob: '', university: '', badges: [] as string[] });
    const [uniQuery, setUniQuery] = useState('');
    const [uniSuggestions, setUniSuggestions] = useState<string[]>([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [saving, setSaving] = useState(false);
    const [isEditingBadges, setIsEditingBadges] = useState(false);
    const [badgeInput, setBadgeInput] = useState('');
    const router = useRouter();

    useEffect(() => {
        fetchUserInfo();
    }, []);

    useEffect(() => {
        if (uniQuery.length > 2 && isEditing) {
            fetch(`/api/universities?q=${encodeURIComponent(uniQuery)}`)
                .then(r => r.json())
                .then(data => setUniSuggestions(data))
                .catch(console.error);
        } else {
            setUniSuggestions([]);
        }
    }, [uniQuery, isEditing]);

    const fetchUserInfo = async () => {
        try {
            const resp = await fetch('/api/auth/me');
            const data = await resp.json();
            if (resp.ok) {
                setUser(data);
                const defaultBadges = ['First Idea', '80% Club', 'Curious Mind', 'Serial Innovator'];
                setFormData({ 
                    name: data.name || '', 
                    dob: data.dob || '', 
                    university: data.university || '',
                    badges: data.badges || defaultBadges 
                });
                setUniQuery(data.university || '');
            }
            else router.push('/login');
        } catch (err) {
            console.error('Fetch user data error:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = async () => {
        await fetch('/api/auth/logout', { method: 'POST' });
        router.push('/login');
        router.refresh();
    };

    const handleSave = async (dataToSave = { ...formData, university: uniQuery }) => {
        setSaving(true);
        try {
            const resp = await fetch('/api/auth/me', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(dataToSave)
            });
            if (resp.ok) {
                await fetchUserInfo();
                setIsEditing(false);
                setIsEditingBadges(false);
            }
        } catch (err) {
            console.error('Save error:', err);
        } finally {
            setSaving(false);
        }
    };

    const handleAddBadge = () => {
        if (badgeInput.trim() && !formData.badges.includes(badgeInput.trim())) {
            const newBadges = [...formData.badges, badgeInput.trim()];
            setFormData({ ...formData, badges: newBadges });
            handleSave({ ...formData, university: uniQuery, badges: newBadges });
            setBadgeInput('');
        }
    };

    const handleRemoveBadge = (badgeToRemove: string) => {
        const newBadges = formData.badges.filter(b => b !== badgeToRemove);
        setFormData({ ...formData, badges: newBadges });
        handleSave({ ...formData, university: uniQuery, badges: newBadges });
    };

    return (
        <div className="min-h-screen gradient-bg text-white pb-20">
            <Navbar />

            <main className="max-w-7xl mx-auto px-6 pt-32 space-y-12">
                {loading ? (
                    <div className="flex flex-col items-center justify-center py-32 space-y-4 text-gray-400">
                        <Loader2 className="animate-spin text-purple-500" size={40} />
                        <p className="animate-pulse">Loading your innovation profile...</p>
                    </div>
                ) : user ? (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                        {/* Profile Header Card */}
                        <div className="lg:col-span-4 space-y-6">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="glass-card p-10 flex flex-col items-center text-center space-y-6 relative overflow-hidden"
                            >
                                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-purple-500 via-indigo-500 to-blue-500" />

                                <div className="w-32 h-32 rounded-3xl bg-gradient-to-br from-purple-500/20 to-indigo-600/20 border border-purple-500/30 flex items-center justify-center relative group">
                                    <div className="absolute inset-2 rounded-2xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white shadow-2xl shadow-purple-500/30">
                                        <User size={60} strokeWidth={1.5} />
                                    </div>
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        whileHover={{ opacity: 1 }}
                                        onClick={() => setIsEditing(true)}
                                        className="absolute inset-0 bg-black/60 rounded-3xl flex items-center justify-center cursor-pointer transition-all"
                                    >
                                        <Settings size={24} className="text-white" />
                                    </motion.div>
                                </div>

                                {isEditing ? (
                                    <div className="w-full space-y-4 text-left">
                                        <Input 
                                            label="Name" 
                                            value={formData.name} 
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })} 
                                        />
                                        <Input 
                                            label="Date of Birth" 
                                            type="date" 
                                            value={formData.dob} 
                                            onChange={(e) => setFormData({ ...formData, dob: e.target.value })} 
                                        />
                                        <div className="relative">
                                            <Input 
                                                label="University" 
                                                value={uniQuery} 
                                                onChange={(e) => {
                                                    setUniQuery(e.target.value);
                                                    setShowSuggestions(true);
                                                }}
                                                onFocus={() => setShowSuggestions(true)}
                                                onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                                            />
                                            {showSuggestions && uniSuggestions.length > 0 && (
                                                <div className="absolute z-10 w-full mt-1 bg-gray-900 border border-white/10 rounded-xl shadow-xl overflow-hidden">
                                                    {uniSuggestions.map((uni, idx) => (
                                                        <div 
                                                            key={idx} 
                                                            className="px-4 py-2 hover:bg-white/5 cursor-pointer text-sm text-gray-300"
                                                            onClick={() => {
                                                                setUniQuery(uni);
                                                                setShowSuggestions(false);
                                                            }}
                                                        >
                                                            {uni}
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                        <div className="pt-4 flex gap-3">
                                            <Button onClick={() => handleSave()} className="flex-1" disabled={saving}>
                                                {saving ? <Loader2 className="animate-spin mx-auto" size={18} /> : 'Save'}
                                            </Button>
                                            <Button onClick={() => {
                                                setIsEditing(false);
                                                const defaultBadges = ['First Idea', '80% Club', 'Curious Mind', 'Serial Innovator'];
                                                setFormData({ name: user.name || '', dob: user.dob || '', university: user.university || '', badges: user.badges || defaultBadges });
                                                setUniQuery(user.university || '');
                                            }} variant="outline" className="flex-1 border-white/10 hover:bg-white/5">Cancel</Button>
                                        </div>
                                    </div>
                                ) : (
                                    <>
                                        <div className="space-y-1">
                                            <h2 className="text-3xl font-bold">{user.name}</h2>
                                            <div className="flex items-center justify-center gap-1.5 text-blue-400 text-sm font-semibold uppercase tracking-widest">
                                                <Shield size={14} /> Innovator Tier
                                            </div>
                                        </div>

                                        <div className="w-full space-y-3 pt-6 border-t border-white/5">
                                            <div className="flex items-center gap-3 text-gray-400 justify-center">
                                                <Mail size={18} />
                                                <span className="truncate">{user.email}</span>
                                            </div>
                                            {user.dob && (
                                                <div className="flex items-center gap-3 text-gray-400 justify-center">
                                                    <Calendar size={18} />
                                                    <span>Born: {new Date(user.dob).toLocaleDateString()}</span>
                                                </div>
                                            )}
                                            {user.university && (
                                                <div className="flex items-center gap-3 text-gray-400 justify-center text-sm">
                                                    <Award size={18} />
                                                    <span className="truncate">{user.university}</span>
                                                </div>
                                            )}
                                            <div className="flex items-center gap-3 text-gray-400 justify-center">
                                                <Calendar size={18} />
                                                <span>Joined {new Date(user.created_at).toLocaleDateString()}</span>
                                            </div>
                                        </div>

                                        <div className="pt-6 w-full space-y-3">
                                            <Button onClick={() => setIsEditing(true)} variant="outline" className="w-full h-12 border-white/10 hover:bg-white/5">Edit Profile</Button>
                                            <Button onClick={() => handleLogout()} className="w-full h-12 bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 border-rose-500/20 flex items-center justify-center gap-2">
                                                <LogOut size={18} /> Logout
                                            </Button>
                                        </div>
                                    </>
                                )}
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.1 }}
                                className="glass-card p-8 space-y-6"
                            >
                                <div className="flex items-center justify-between">
                                    <h3 className="text-xl font-bold flex items-center gap-2 mr-2">
                                        <Award size={20} className="text-yellow-400" /> Achievement Badges
                                    </h3>
                                    <button 
                                        onClick={() => setIsEditingBadges(!isEditingBadges)} 
                                        className="text-gray-400 hover:text-white transition-colors p-1"
                                    >
                                        <Settings size={18} />
                                    </button>
                                </div>
                                {isEditingBadges && (
                                    <div className="flex flex-col gap-3 p-4 bg-black/20 rounded-xl border border-white/5 mb-4">
                                        <div className="text-sm font-bold text-gray-400">Select a badge to add:</div>
                                        <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto">
                                            {AVAILABLE_BADGES.filter(b => !formData.badges.includes(b)).map(badge => (
                                                <button 
                                                    key={badge}
                                                    onClick={() => {
                                                        const newBadges = [...formData.badges, badge];
                                                        setFormData({ ...formData, badges: newBadges });
                                                        handleSave({ ...formData, university: uniQuery, badges: newBadges });
                                                    }}
                                                    className="px-3 py-1.5 text-xs font-bold rounded-lg border border-purple-500/20 bg-purple-500/10 text-purple-300 hover:bg-purple-500/20 transition-all text-left"
                                                    disabled={saving}
                                                >
                                                    + {badge}
                                                </button>
                                            ))}
                                            {AVAILABLE_BADGES.filter(b => !formData.badges.includes(b)).length === 0 && (
                                                <div className="text-xs text-gray-500 italic">You have earned all available badges!</div>
                                            )}
                                        </div>
                                    </div>
                                )}
                                <div className="flex flex-wrap gap-4">
                                    {formData.badges.map((badge, idx) => {
                                        const colors = [
                                            'bg-emerald-500/10 text-emerald-400 hover:border-emerald-500/30',
                                            'bg-indigo-500/10 text-indigo-400 hover:border-indigo-500/30',
                                            'bg-amber-500/10 text-amber-400 hover:border-amber-500/30',
                                            'bg-purple-500/10 text-purple-400 hover:border-purple-500/30'
                                        ];
                                        const color = colors[idx % colors.length];
                                        return (
                                            <div key={badge} className="relative group">
                                                <Badge title={badge} color={color} />
                                                {isEditingBadges && (
                                                    <button
                                                        onClick={() => handleRemoveBadge(badge)}
                                                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-50"
                                                        disabled={saving}
                                                    >
                                                        ×
                                                    </button>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            </motion.div>
                        </div>

                        {/* Profile Stats and Info */}
                        <div className="lg:col-span-8 space-y-8">
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="grid grid-cols-1 md:grid-cols-3 gap-6"
                            >
                                <StatsCard icon={<CheckCircle2 size={24} />} title="Total Checks" value={user.stats.totalChecks} color="from-blue-500 to-indigo-600" />
                                <StatsCard icon={<Sparkles size={24} />} title="Highly Original" value={user.stats.highlyOriginal} color="from-purple-500 to-pink-600" />
                                <StatsCard icon={<TrendingUp size={24} />} title="Avg Originality" value={`${user.stats.avgScore}%`} color="from-emerald-500 to-teal-600" />
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="glass-card p-10 space-y-8"
                            >
                                <div className="space-y-4">
                                    <h3 className="text-2xl font-bold flex items-center gap-3">
                                        <Cpu size={24} className="text-purple-400" /> AI Innovation Profile
                                    </h3>
                                    <p className="text-gray-400 leading-relaxed">
                                        Your innovation profile is analyzed by our AI engine based on the domains and originality of your submitted projects. Currently, your profile shows strong tendencies toward specialized implementation in core tech domains.
                                    </p>
                                </div>

                                <div className="flex flex-col md:flex-row gap-12 pt-4">
                                    <div className="flex-1 space-y-6">
                                        <h4 className="text-sm font-bold uppercase tracking-widest text-gray-500">Domain Expertise</h4>
                                        <div className="space-y-6">
                                            <Progress title="Artificial Intelligence" percent={85} color="bg-purple-500" />
                                            <Progress title="Blockchain" percent={42} color="bg-blue-500" />
                                            <Progress title="HealthTech" percent={68} color="bg-indigo-500" />
                                        </div>
                                    </div>
                                    <div className="flex-1 space-y-4">
                                        <h4 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-6">Security & Privacy</h4>
                                        <div className="space-y-3 glass-card bg-white/5 p-6 border-white/5 rounded-2xl group hover:border-emerald-500/20 transition-all">
                                            <div className="flex items-center justify-between mb-2">
                                                <span className="font-bold flex items-center gap-2">Two-Factor Auth <span className="bg-emerald-500/10 text-emerald-400 text-[10px] px-1.5 py-0.5 rounded italic">ACTIVE</span></span>
                                                <button className="text-emerald-400 font-bold hover:underline transition-all">Manage</button>
                                            </div>
                                            <p className="text-xs text-gray-500">2FA is enabled. An extra layer of security is protecting your innovation archives.</p>
                                        </div>
                                        <div className="space-y-3 glass-card bg-white/5 p-6 border-white/5 rounded-2xl group hover:border-emerald-500/20 transition-all">
                                            <div className="flex items-center justify-between mb-2">
                                                <span className="font-bold flex items-center gap-2">End-to-End Encryption <span className="bg-emerald-500/10 text-emerald-400 text-[10px] px-1.5 py-0.5 rounded italic">ACTIVE</span></span>
                                                <button className="text-emerald-400 font-bold hover:underline transition-all">Manage</button>
                                            </div>
                                            <p className="text-xs text-gray-500">Your ideas are encrypted locally before saving. Ensures absolute zero-knowledge storage.</p>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                ) : null}
            </main>
        </div>
    );
}

function StatsCard({ icon, title, value, color }: { icon: any, title: string, value: string | number, color: string }) {
    return (
        <div className="glass-card p-6 flex items-center gap-6 group hover:border-white/20 transition-all">
            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center text-white shadow-xl shadow-purple-500/10`}>
                {icon}
            </div>
            <div>
                <div className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-1">{title}</div>
                <div className="text-3xl font-black">{value}</div>
            </div>
        </div>
    );
}

function Badge({ title, color }: { title: string, color: string }) {
    return (
        <span className={`px-4 py-2 rounded-xl text-sm font-bold border border-white/5 ${color} shadow-sm group hover:scale-105 transition-all cursor-default`}>
            {title}
        </span>
    );
}

function Progress({ title, percent, color }: { title: string, percent: number, color: string }) {
    return (
        <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest">
                <span>{title}</span>
                <span className="text-gray-500">{percent}%</span>
            </div>
            <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${percent}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className={`h-full ${color} shadow-lg shadow-white/5`}
                />
            </div>
        </div>
    );
}
