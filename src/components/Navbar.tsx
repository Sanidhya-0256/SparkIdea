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
    Lightbulb,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import Logo from './Logo';

const navItems = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Check Idea', href: '/check', icon: Search },
    { name: 'AI Ideas', href: '/ideas', icon: Lightbulb },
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
            "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b-4 border-[var(--neon-green)]",
            scrolled ? "bg-black/90 pt-4 pb-2 shadow-[0_4px_15px_var(--neon-green)]" : "bg-black pt-6 pb-4"
        )}>
            <div className="w-full mx-auto px-2 md:px-4 flex flex-nowrap items-center justify-between gap-x-2">
                <div className="hover:opacity-80 transition-opacity cursor-pointer shrink-0" onClick={() => router.push('/dashboard')}>
                    <Logo />
                </div>

                {/* Arcade Credits Display */}
                <div className="hidden lg:flex items-center shrink-0 gap-2 bg-black border-2 border-[var(--neon-yellow)] px-2 py-1.5 text-[var(--neon-yellow)] animate-pulse">
                    <span className="text-[8px] xl:text-[10px] mt-0.5">CREDITS:</span>
                    <span className="text-xs xl:text-sm">99</span>
                </div>

                {/* Desktop Navigation */}
                <div className="hidden lg:flex flex-1 flex-nowrap items-center justify-end gap-1 xl:gap-2 overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={cn(
                                    "flex items-center gap-1.5 px-2 py-1.5 text-[8px] xl:text-[10px] uppercase border-2 transition-all duration-200 whitespace-nowrap shrink-0 leading-none",
                                    isActive
                                        ? "bg-[var(--neon-pink)] text-black border-[var(--neon-pink)] shadow-[0_0_10px_var(--neon-pink)]"
                                        : "text-[var(--neon-cyan)] border-transparent hover:border-[var(--neon-cyan)] hover:bg-[var(--neon-cyan)] hover:text-black"
                                )}
                            >
                                <Icon size={12} className="shrink-0" />
                                <span className={isActive ? "font-bold" : ""}>{item.name.split(' ')[0]}</span>
                            </Link>
                        );
                    })}
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-1.5 px-2 py-1.5 text-[8px] xl:text-[10px] uppercase border-2 text-[var(--neon-pink)] border-transparent hover:border-[var(--neon-pink)] hover:bg-[var(--neon-pink)] hover:text-black transition-all duration-200 whitespace-nowrap shrink-0 leading-none mr-2"
                    >
                        <LogOut size={12} className="shrink-0" />
                        EXIT
                    </button>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="lg:hidden p-2 shrink-0 text-[var(--neon-green)] hover:text-[var(--neon-pink)] transition-colors"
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
                        className="lg:hidden bg-black border-b-4 border-[var(--neon-green)] overflow-hidden"
                    >
                        <div className="px-6 py-6 flex flex-col gap-2">
                            {/* Credits on mobile */}
                            <div className="flex items-center justify-between bg-black border-2 border-[var(--neon-yellow)] px-4 py-2 text-[var(--neon-yellow)] mb-4">
                                <span>CREDITS:</span>
                                <span>99</span>
                            </div>

                            {navItems.map((item) => {
                                const Icon = item.icon;
                                const isActive = pathname === item.href;
                                return (
                                    <Link
                                        key={item.name}
                                        href={item.href}
                                        onClick={() => setIsOpen(false)}
                                        className={cn(
                                            "flex items-center gap-3 p-4 text-sm uppercase transition-all border-2",
                                            isActive
                                                ? "bg-[var(--neon-pink)] text-black border-[var(--neon-pink)] shadow-[0_0_10px_var(--neon-pink)] font-bold"
                                                : "text-[var(--neon-cyan)] border-transparent hover:border-[var(--neon-cyan)]"
                                        )}
                                    >
                                        <Icon size={16} />
                                        {item.name}
                                    </Link>
                                );
                            })}
                            <button
                                onClick={() => {
                                    setIsOpen(false);
                                    handleLogout();
                                }}
                                className="flex items-center gap-3 p-4 text-sm uppercase border-2 text-[var(--neon-pink)] border-transparent hover:border-[var(--neon-pink)] transition-all mt-4"
                            >
                                <LogOut size={16} />
                                GAME OVER (LOGOUT)
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
