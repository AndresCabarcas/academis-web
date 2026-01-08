import React from 'react';
import { motion } from 'framer-motion';
import { Users, GraduationCap, ClipboardCheck, LayoutDashboard, BarChart3, Lock } from 'lucide-react';

const features = [
    {
        icon: <LayoutDashboard size={24} />,
        title: "Panel Directivo",
        desc: "Control total de la institución. Gestiona matrículas, docentes y reportes desde un solo lugar."
    },
    {
        icon: <GraduationCap size={24} />,
        title: "Gestión Académica",
        desc: "Curriculum flexible. Configura asignaturas, grados y periodos académicos a tu medida."
    },
    {
        icon: <ClipboardCheck size={24} />,
        title: "Calificaciones",
        desc: "Los docentes pueden cargar notas y asistencia fácilmente. Cálculo automático de promedios."
    },
    {
        icon: <Users size={24} />,
        title: "Portal Familias",
        desc: "Padres y estudiantes pueden consultar el progreso académico en tiempo real. Cero papel."
    },
    {
        icon: <BarChart3 size={24} />,
        title: "Boletines Automáticos",
        desc: "Genera cientos de boletines en PDF con un clic. Personalizados con el logo de tu colegio."
    },
    {
        icon: <Lock size={24} />,
        title: "Seguridad Total",
        desc: "Tus datos están encriptados y seguros en la nube. Copias de seguridad automáticas diarias."
    }
];

export default function Features() {
    return (
        <section id="features" className="py-20 bg-white">
            <div className="container-custom">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl lg:text-4xl font-heading font-bold text-slate-900 mb-4">Todo lo que necesitas para tu colegio</h2>
                    <p className="text-lg text-slate-600">Academis integra todas las herramientas necesarias para modernizar la gestión educativa en una experiencia fluida.</p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-xl hover:shadow-violet-500/5 hover:border-violet-200 transition-all duration-300 group"
                        >
                            <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-slate-700 mb-6 group-hover:bg-violet-600 group-hover:text-white transition-colors duration-300">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                            <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
