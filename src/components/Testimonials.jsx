import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
    {
        name: "María Fernanda Lopez",
        role: "Rectora, Colegio San José",
        content: "Desde que implementamos Academis, los profesores ahorran horas en la carga de notas y los padres están más involucrados. La mejor inversión tecnológica que hemos hecho.",
        stars: 5,
        initials: "ML",
        color: "bg-orange-100 text-orange-600"
    },
    {
        name: "Carlos Rodriguez",
        role: "Coordinador Académico",
        content: "La facilidad para generar boletines es increíble. Antes nos tomaba semanas, ahora es cuestión de minutos. El soporte técnico siempre está disponible para ayudarnos.",
        stars: 5,
        initials: "CR",
        color: "bg-violet-100 text-violet-600"
    },
    {
        name: "Ana Sofía Martínez",
        role: "Docente de Primaria",
        content: "Me encanta lo intuitiva que es la plataforma. Puedo subir mis notas desde el celular y ver el progreso de mis estudiantes en tiempo real. ¡Muy recomendada!",
        stars: 5,
        initials: "AM",
        color: "bg-cyan-100 text-cyan-600"
    }
];

export default function Testimonials() {
    return (
        <section id="testimonials" className="py-20 bg-slate-50 relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-violet-200/20 rounded-full blur-3xl -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-orange-200/20 rounded-full blur-3xl -ml-32 -mb-32"></div>

            <div className="container-custom relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-violet-600 font-semibold tracking-wider uppercase text-sm"
                    >
                        Testimonios
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-3xl lg:text-4xl font-heading font-bold text-slate-900 mt-2 mb-4"
                    >
                        Lo que dicen nuestros colegios
                    </motion.h2>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((t, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 relative hover:-translate-y-2 transition-transform duration-300"
                        >
                            <Quote className="absolute top-6 right-6 text-slate-100 w-12 h-12 rotate-180" />

                            <div className="flex gap-1 mb-6">
                                {[...Array(t.stars)].map((_, i) => (
                                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                                ))}
                            </div>

                            <p className="text-slate-600 mb-8 relative z-10 leading-relaxed">"{t.content}"</p>

                            <div className="flex items-center gap-4">
                                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${t.color}`}>
                                    {t.initials}
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900">{t.name}</h4>
                                    <p className="text-sm text-slate-500">{t.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
