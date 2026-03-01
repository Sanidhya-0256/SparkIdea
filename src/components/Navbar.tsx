'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
    LayoutDashboard,
    Search,
    BookOpen,
    Github,
    Globe,
    History,
    User,
    LogOut,
    Menu,
    X,
    Sparkles
} from 'lucide-react';
import { cn } from '@/lib/utils';
import Logo from './Logo';

const navItems = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Check Idea', href: '/check', icon: Search },
    { name: 'Research Papers', href: '/research', icon: BookOpen },
    { name: 'GitHub Projects', href: '/github', icon: Github },
    { name: 'Explore Ideas', href: '/explore', icon: Globe },
    { name: 'My History', href: '/history', icon: History },
    { name: 'Profile', href: '/profile', icon: User },
];

export default function Navbar() {
    const pathname = usePathname();
    const router = useRouter();
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleLogout = async () => {
        await fetch('/api/auth/logout', { method: 'POST' });
        router.push('/login');
        router.refresh();
    };

    return (
        <nav className={cn(
            "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
            scrolled ? "bg-[#05010a]/80 backdrop-blur-lg border-white/10 py-3" : "bg-transparent border-transparent py-5"
        )}>
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                <Link href="/dashboard" className="hover:opacity-80 transition-opacity">
                    <Logo />
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden lg:flex items-center gap-1">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={cn(
                                    "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200",
                                    isActive
                                        ? "bg-purple-600/20 text-purple-400 border border-purple-500/20"
                                        : "text-gray-400 hover:text-white hover:bg-white/5 border border-transparent"
                                )}
                            >
                                <Icon size={18} />
                                {item.name}
                            </Link>
                        );
                    })}
                    <div className="h-6 w-px bg-white/10 mx-2" />
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-rose-400 hover:bg-rose-400/10 transition-all duration-200 border border-transparent hover:border-rose-400/20"
                    >
                        <LogOut size={18} />
                        Logout
                    </button>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="lg:hidden p-2 text-gray-400 hover:text-white transition-colors"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Navigation */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="lg:hidden bg-[#05010a] border-b border-white/10 overflow-hidden"
                    >
                        <div className="px-6 py-6 flex flex-col gap-2">
                            {navItems.map((item) => {
                                const Icon = item.icon;
                                const isActive = pathname === item.href;
                                return (
                                    <Link
                                        key={item.name}
                                        href={item.href}
                                        onClick={() => setIsOpen(false)}
                                        className={cn(
                                            "flex items-center gap-3 p-4 rounded-xl text-base font-medium transition-all",
                                            isActive
                                                ? "bg-purple-600/20 text-purple-400 border border-purple-500/20"
                                                : "text-gray-400 hover:bg-white/5 border border-transparent"
                                        )}
                                    >
                                        <Icon size={20} />
                                        {item.name}
                                    </Link>
                                );
                            })}
                            <button
                                onClick={() => {
                                    setIsOpen(false);
                                    handleLogout();
                                }}
                                className="flex items-center gap-3 p-4 rounded-xl text-base font-medium text-rose-400 hover:bg-rose-400/10 transition-all border border-transparent"
                            >
                                <LogOut size={20} />
                                Logout
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
