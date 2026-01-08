import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const plans = [
    {
        name: "Básico",
        price: "Gratis",
        period: "Para siempre",
        desc: "Ideal para colegios pequeños o en crecimiento que están empezando.",
        features: ["Hasta 100 estudiantes", "Gestión de notas básica", "Boletines PDF simples", "Soporte por correo"],
        cta: "Empezar Gratis",
        popular: false
    },
    {
        name: "Pro",
        price: "$150.000",
        period: "/ mes",
        desc: "Todo lo necesario para una gestión académica profesional y eficiente.",
        features: ["Estudiantes ilimitados", "Portal para Padres y Alumnos", "Boletines personalizados", "Estadísticas avanzadas", "Soporte prioritario 24/7"],
        cta: "Prueba de 14 días",
        popular: true,
        highlight: "Más Popular"
    },
    {
        name: "Enterprise",
        price: "A medida",
        period: "",
        desc: "Soluciones personalizadas para grandes instituciones o redes de colegios.",
        features: ["Múltiples sedes", "API personalizada", "Gestores de cuenta dedicados", "Capacitación presencial", "Migración de datos incluida"],
        cta: "Contactar Ventas",
        popular: false
    }
];

export default function Pricing() {
    return (
        <section id="pricing" className="py-20 bg-white">
            <div className="container-custom">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl lg:text-4xl font-heading font-bold text-slate-900 mb-4">Planes flexibles para cada etapa</h2>
                    <p className="text-lg text-slate-600">Elige el plan que mejor se adapte a las necesidades de tu institución educativa.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {plans.map((plan, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className={`relative rounded-2xl p-8 flex flex-col ${plan.popular ? 'border-2 border-violet-600 shadow-2xl scale-105 z-10' : 'border border-slate-200 bg-slate-50'}`}
                        >
                            {plan.popular && (
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-violet-600 text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                                    {plan.highlight}
                                </div>
                            )}

                            <div className="mb-8">
                                <h3 className="text-xl font-bold text-slate-900 mb-2">{plan.name}</h3>
                                <p className="text-slate-500 text-sm h-10">{plan.desc}</p>
                            </div>

                            <div className="mb-8">
                                <span className="text-4xl font-bold text-slate-900">{plan.price}</span>
                                <span className="text-slate-500 ml-2">{plan.period}</span>
                            </div>

                            <ul className="space-y-4 mb-8 flex-1">
                                {plan.features.map((feature, i) => (
                                    <li key={i} className="flex items-start gap-3 text-sm text-slate-700">
                                        <Check className="w-5 h-5 text-violet-600 flex-shrink-0" />
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <button className={`w-full py-3 rounded-xl font-bold transition-all ${plan.popular
                                    ? 'bg-violet-600 text-white hover:bg-violet-700 shadow-lg hover:shadow-violet-600/30'
                                    : 'bg-white border-2 border-slate-200 text-slate-700 hover:border-violet-600 hover:text-violet-600'
                                }`}>
                                {plan.cta}
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
