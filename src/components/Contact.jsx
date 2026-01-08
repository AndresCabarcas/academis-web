import React from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';

export default function Contact() {
    return (
        <section id="contact" className="py-20 bg-white relative overflow-hidden">
            {/* Decorative Blobs */}
            <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-cyan-100/50 rounded-full blur-3xl -ml-40 pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-violet-100/50 rounded-full blur-3xl -mr-40 pointer-events-none"></div>

            <div className="container-custom relative z-10">
                <div className="flex flex-col lg:flex-row gap-16 items-center">

                    {/* Text Content */}
                    <div className="flex-1">
                        <span className="text-violet-600 font-bold tracking-wider uppercase text-sm mb-2 block">Contacto</span>
                        <h2 className="text-4xl font-heading font-bold text-slate-900 mb-6">Hablemos sobre tu colegio</h2>
                        <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                            Estamos listos para escuchar tus necesidades y mostrarte cómo Academis puede transformar tu gestión educativa. Agenda una demo o escríbenos.
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-violet-50 rounded-full flex items-center justify-center text-violet-600 font-bold text-xl">
                                    1
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900">Agenda una Demostración</h4>
                                    <p className="text-slate-500 text-sm">Tour guiado de 30 minutos por la plataforma.</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-cyan-50 rounded-full flex items-center justify-center text-cyan-600 font-bold text-xl">
                                    2
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900">Configuración Personalizada</h4>
                                    <p className="text-slate-500 text-sm">Analizamos tu modelo evaluativo.</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center text-orange-600 font-bold text-xl">
                                    3
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900">Inicio Inmediato</h4>
                                    <p className="text-slate-500 text-sm">Recibe tus credenciales el mismo día.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex-1 w-full max-w-lg bg-white p-8 rounded-3xl shadow-2xl border border-slate-100"
                    >
                        <form className="space-y-6">
                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Nombre</label>
                                    <input type="text" className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-violet-500 focus:outline-none transition-colors" placeholder="Tu nombre" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Apellido</label>
                                    <input type="text" className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-violet-500 focus:outline-none transition-colors" placeholder="Tu apellido" />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Correo Electrónico</label>
                                <input type="email" className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-violet-500 focus:outline-none transition-colors" placeholder="director@colegio.com" />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Nombre del Colegio</label>
                                <input type="text" className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-violet-500 focus:outline-none transition-colors" placeholder="Institución Educativa..." />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Mensaje</label>
                                <textarea rows={4} className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-violet-500 focus:outline-none transition-colors resize-none" placeholder="Cuéntanos qué necesitas..."></textarea>
                            </div>

                            <button type="button" className="w-full py-4 bg-violet-600 text-white font-bold rounded-xl hover:bg-violet-700 shadow-lg shadow-violet-600/30 transition-all active:scale-95 flex items-center justify-center gap-2">
                                Enviar Mensaje
                                <Send size={18} />
                            </button>

                            <p className="text-center text-xs text-slate-400">
                                Al enviar aceptas nuestra política de tratamiento de datos.
                            </p>
                        </form>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
