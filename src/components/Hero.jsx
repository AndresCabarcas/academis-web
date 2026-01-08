import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle2, Play, X } from 'lucide-react';

export default function Hero() {
    const [isVideoOpen, setIsVideoOpen] = useState(false);

    return (
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 inset-x-0 h-[600px] bg-gradient-to-b from-violet-50 via-white to-transparent -z-10" />
            <div className="absolute top-20 right-0 -mr-20 w-96 h-96 bg-violet-200/40 rounded-full blur-3xl animate-blob" />
            <div className="absolute top-40 left-0 -ml-20 w-72 h-72 bg-cyan-200/40 rounded-full blur-3xl animate-blob" style={{ animationDelay: '2s' }} />

            <div className="container-custom relative z-10 text-center max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="inline-flex items-center gap-2 bg-white border border-slate-200 shadow-sm rounded-full px-4 py-1.5 mb-8"
                >
                    <span className="flex h-2 w-2 relative">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-500"></span>
                    </span>
                    <span className="text-sm font-medium text-slate-600">La plataforma #1 para colegios modernos</span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="text-5xl lg:text-7xl font-heading font-extrabold text-slate-900 leading-[1.1] mb-6 tracking-tight"
                >
                    Gestión escolar <br />
                    <span className="text-gradient">inteligente y simple.</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="text-lg lg:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed"
                >
                    Simplifica la administración académica, empodera a tus docentes y conecta con las familias. Todo en una sola plataforma moderna y segura.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    <button className="btn-primary w-full sm:w-auto shadow-xl shadow-violet-500/20">
                        Empezar Prueba Gratis
                        <ArrowRight className="ml-2 w-5 h-5" />
                    </button>
                    <button
                        onClick={() => setIsVideoOpen(true)}
                        className="btn-outline w-full sm:w-auto"
                    >
                        <Play className="mr-2 w-5 h-5 fill-current" />
                        Ver Video Demo
                    </button>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    className="mt-12 flex items-center justify-center gap-6 text-sm text-slate-500 font-medium"
                >
                    <span className="flex items-center gap-2"><CheckCircle2 className="text-violet-600 w-5 h-5" /> Sin tarjeta de crédito</span>
                    <span className="flex items-center gap-2"><CheckCircle2 className="text-violet-600 w-5 h-5" /> Soporte 24/7</span>
                    <span className="flex items-center gap-2"><CheckCircle2 className="text-violet-600 w-5 h-5" /> Cancelación libre</span>
                </motion.div>
            </div>

            {/* Video Modal */}
            <AnimatePresence>
                {isVideoOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 backdrop-blur-sm p-4"
                        onClick={() => setIsVideoOpen(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-black rounded-2xl overflow-hidden w-full max-w-5xl aspect-video relative shadow-2xl"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                onClick={() => setIsVideoOpen(false)}
                                className="absolute top-4 right-4 z-10 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors"
                            >
                                <X size={24} />
                            </button>
                            <iframe
                                width="100%"
                                height="100%"
                                src="https://www.youtube.com/embed/tGv5k410k-Y?si=plIZRziBqmF1NAa9&autoplay=1"
                                title="Video Tutorial Academis"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                referrerPolicy="strict-origin-when-cross-origin"
                                allowFullScreen
                                className="absolute inset-0"
                            ></iframe>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
