import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import Logo from './Logo';

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}
        >
            <div className="container-custom flex items-center justify-between">
                <Link to="/" className="flex items-center gap-0">
                    <Logo className="w-16" showText={false} />
                    <span className="font-heading font-bold text-2xl text-slate-900 tracking-tight -ml-2">Academis</span>
                </Link>

                {/* Desktop Menu */}
                <nav className="hidden md:flex items-center gap-8">
                    <a href="#features" className="text-slate-600 hover:text-violet-600 font-medium transition-colors">Funcionalidades</a>
                    <a href="#benefits" className="text-slate-600 hover:text-violet-600 font-medium transition-colors">Beneficios</a>
                    <a href="#testimonials" className="text-slate-600 hover:text-violet-600 font-medium transition-colors">Testimonios</a>
                    <Link to="/manual" className="text-slate-600 hover:text-violet-600 font-medium transition-colors">Manual</Link>
                    <a href="#contact" className="text-slate-600 hover:text-violet-600 font-medium transition-colors">Contacto</a>
                    <button className="bg-slate-900 text-white px-5 py-2.5 rounded-full font-medium hover:bg-slate-800 transition-colors flex items-center gap-2">
                        Solicitar Demo
                        <ArrowRight size={16} />
                    </button>
                </nav>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden text-slate-800"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X /> : <Menu />}
                </button>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {isMobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="absolute top-full left-0 right-0 bg-white shadow-xl p-4 md:hidden border-t border-slate-100"
                        >
                            <div className="flex flex-col gap-4">
                                <a href="#features" className="text-slate-600 font-medium p-2" onClick={() => setIsMobileMenuOpen(false)}>Funcionalidades</a>
                                <a href="#benefits" className="text-slate-600 font-medium p-2" onClick={() => setIsMobileMenuOpen(false)}>Beneficios</a>
                                <Link to="/manual" className="text-slate-600 font-medium p-2" onClick={() => setIsMobileMenuOpen(false)}>Manual de Usuario</Link>
                                <button className="bg-violet-600 text-white w-full py-3 rounded-lg font-bold">Solicitar Demo</button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </header>
    );
}
