import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const benefits = [
    {
        title: "Gestión de Notas Simplificada",
        desc: "Automatiza el ingreso de calificaciones. Nuestra interfaz tipo Excel permite a los docentes digitar notas rápidamente sin recargas de página ni pérdidas de información.",
        points: ["Ingreso masivo de notas", "Cálculo automático de promedios", "Guardado en tiempo real"],
        imagePosition: "right",
        image: "/img/Dashboard_docente_notas.png"
    },
    {
        title: "Seguimiento de Logros y Desempeño",
        desc: "Define y evalúa logros académicos con facilidad. Visualiza el progreso de cada estudiante mediante indicadores claros y genera reportes detallados para padres.",
        points: ["Banco de logros predefinidos", "Asociación directa a competencias", "Escalas de valoración personalizables"],
        imagePosition: "left",
        image: "/img/Dashboard_docente_logros.png"
    },
    {
        title: "Acceso Seguro y Profesional",
        desc: "Ofrece una primera impresión impactante con un portal de acceso moderno y seguro. Protegemos la información de tu institución con los más altos estándares.",
        points: ["Encriptación de datos", "Roles de usuario diferenciados", "Interfaz adaptada a móviles"],
        imagePosition: "right",
        image: "/img/login.png"
    }
];

export default function Benefits() {
    return (
        <section id="benefits" className="py-20 overflow-hidden">
            <div className="container-custom space-y-24">
                {benefits.map((item, idx) => (
                    <div key={idx} className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-20 ${item.imagePosition === 'left' ? 'lg:flex-row-reverse' : ''}`}>
                        <motion.div
                            initial={{ opacity: 0, x: item.imagePosition === 'right' ? -50 : 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="flex-1"
                        >
                            <h3 className="text-3xl font-heading font-bold text-slate-900 mb-6">{item.title}</h3>
                            <p className="text-lg text-slate-600 mb-8 leading-relaxed">{item.desc}</p>
                            <ul className="space-y-4">
                                {item.points.map((point, i) => (
                                    <li key={i} className="flex items-center gap-3">
                                        <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                                            <Check size={14} strokeWidth={3} />
                                        </div>
                                        <span className="text-slate-700 font-medium">{point}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="flex-1 relative"
                        >
                            <div className={`absolute inset-0 bg-gradient-to-tr from-violet-600/20 to-cyan-500/20 rounded-3xl blur-2xl transform ${item.imagePosition === 'right' ? 'rotate-3' : '-rotate-3'}`}></div>
                            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200/50 group bg-white">
                                {item.image ? (
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="w-full h-auto transition-transform duration-700 group-hover:scale-105"
                                    />
                                ) : (
                                    <div className="aspect-video flex items-center justify-center bg-slate-50 text-slate-400">Imagen no disponible</div>
                                )}
                            </div>
                        </motion.div>
                    </div>
                ))}

                {/* CTA Box */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="rounded-3xl bg-slate-900 p-12 text-center relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-violet-600/30 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-cyan-500/30 rounded-full blur-3xl"></div>

                    <div className="relative z-10 max-w-2xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">¿Listo para transformar tu colegio?</h2>
                        <p className="text-slate-300 text-lg mb-8">Únete a las instituciones que ya están innovando con Academis. Empieza tu prueba gratuita hoy mismo.</p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button className="btn-primary bg-white text-violet-900 hover:bg-slate-100 hover:shadow-white/10">
                                Crear Cuenta Gratis
                            </button>
                            <button className="px-8 py-3 rounded-full border border-slate-700 text-white font-bold hover:bg-slate-800 transition-colors">
                                Contactar Ventas
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
