"use client";

import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Navbar: React.FC = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const [isDark, setIsDark] = useState(true);

    useEffect(() => {
        // Check initial theme
        if (document.documentElement.classList.contains('dark')) {
            setIsDark(true);
        } else {
            setIsDark(false);
        }

        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleTheme = () => {
        if (isDark) {
            document.documentElement.classList.remove('dark');
            setIsDark(false);
            localStorage.setItem('theme', 'light');
        } else {
            document.documentElement.classList.add('dark');
            setIsDark(true);
            localStorage.setItem('theme', 'dark');
        }
    };

    const navLinks = [
        { name: 'INDEX', href: '#home' },
        { name: 'PROJECTS', href: '#games' },
        { name: 'STUDIO', href: '#studio' },
        { name: 'TEAM', href: '#team' },
        { name: 'CONTACT', href: '#contact' },
    ];

    return (
        <>
            <div className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'pt-4 px-4' : 'pt-0'}`}>
                <nav
                    className={`w-full mx-auto relative transition-all duration-500 ${isScrolled
                        ? 'max-w-7xl border border-gray-200/50 dark:border-metro-800/50 bg-white/90 dark:bg-metro-950/90 backdrop-blur-md py-3 px-8 shadow-2xl'
                        : 'max-w-full border-b border-gray-200/30 dark:border-metro-800/30 bg-white/50 dark:bg-metro-950/50 backdrop-blur-sm py-5 px-10'
                        }`}
                >
                    {/* Decorative Corner Cuts (Always present, but more visible when shrunken) */}
                    <div className="absolute top-0 left-0 w-3 h-3 border-l border-t border-metro-500 opacity-70"></div>
                    <div className="absolute top-0 right-0 w-3 h-3 border-r border-t border-metro-500 opacity-70"></div>
                    <div className="absolute bottom-0 left-0 w-3 h-3 border-l border-b border-metro-500 opacity-70"></div>
                    <div className="absolute bottom-0 right-0 w-3 h-3 border-r border-b border-metro-500 opacity-70"></div>

                    <div className="flex items-center justify-between relative z-10">

                        {/* Logo */}
                        <a href="#" className="flex items-center group">
                            <img src="/logo.svg" alt="Metromaniac Studios" className="h-10 md:h-12 w-auto dark:invert transition-transform group-hover:scale-105" />
                        </a>

                        {/* Desktop Nav */}
                        <div className="hidden md:flex items-center gap-12">
                            <div className="flex gap-8">
                                {navLinks.map((link) => (
                                    <a
                                        key={link.name}
                                        href={link.href}
                                        className="text-[10px] font-mono font-medium text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors tracking-[0.15em] relative group"
                                    >
                                        {link.name}
                                        <span className="absolute -bottom-1 left-0 w-full h-[1px] bg-metro-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-right group-hover:origin-left duration-300"></span>
                                    </a>
                                ))}
                            </div>

                            <button
                                onClick={toggleTheme}
                                className="p-2 text-gray-600 dark:text-gray-400 hover:text-metro-500 transition-colors"
                                aria-label="Toggle Theme"
                            >
                                {isDark ? <Sun size={20} /> : <Moon size={20} />}
                            </button>

                            <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} className="px-6 py-2 bg-transparent border border-gray-900 dark:border-metro-700 text-black dark:text-white text-[10px] font-mono font-bold tracking-[0.15em] uppercase hover:bg-metro-500 hover:border-metro-500 hover:text-white dark:hover:text-black transition-all duration-300">
                                Contact_Us
                            </button>
                        </div>

                        {/* Mobile Toggle */}
                        <div className="md:hidden flex items-center gap-4">
                            <button
                                onClick={toggleTheme}
                                className="text-black dark:text-white hover:text-metro-400 transition-colors"
                            >
                                {isDark ? <Sun size={20} /> : <Moon size={20} />}
                            </button>
                            <button
                                onClick={() => setIsMobileOpen(!isMobileOpen)}
                                className="text-black dark:text-white hover:text-metro-400 transition-colors"
                            >
                                {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
                            </button>
                        </div>
                    </div>
                </nav>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        transition={{ type: 'tween', duration: 0.3 }}
                        className="fixed inset-0 z-40 bg-white dark:bg-metro-950 md:hidden flex flex-col pt-24 px-8 border-l border-gray-200 dark:border-metro-800"
                    >
                        <div className="space-y-8">
                            {navLinks.map((link, idx) => (
                                <div key={link.name} className="overflow-hidden">
                                    <motion.a
                                        initial={{ y: 20, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        transition={{ delay: idx * 0.1 }}
                                        href={link.href}
                                        onClick={() => setIsMobileOpen(false)}
                                        className="block text-3xl font-display font-bold text-gray-900 dark:text-white hover:text-metro-500 transition-colors tracking-tighter"
                                    >
                                        <span className="text-xs font-mono text-gray-400 dark:text-gray-600 mr-4 align-top">0{idx + 1}</span>
                                        {link.name}
                                    </motion.a>
                                    <div className="w-full h-[1px] bg-gray-200 dark:bg-metro-900 mt-6"></div>
                                </div>
                            ))}
                            <button onClick={() => { setIsMobileOpen(false); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }} className="w-full py-5 mt-4 bg-black dark:bg-white text-white dark:text-black font-mono font-bold tracking-widest text-xs uppercase hover:bg-metro-500 dark:hover:bg-metro-400 transition-colors">
                                Initiate_Contact
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};
