import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqs = [
    {
        question: "¿Necesito instalar algún software?",
        answer: "No. Academis está 100% en la nube. Tú y tu equipo pueden acceder desde cualquier navegador web (Chrome, Firefox, Safari) en computadores, tablets o celulares sin instalar nada."
    },
    {
        question: "¿Mis datos están seguros?",
        answer: "Absolutamente. Utilizamos encriptación de nivel bancario (SSL) y realizamos copias de seguridad automáticas diarias. Tus datos están alojados en servidores seguros de Google Cloud."
    },
    {
        question: "¿Ofrecen capacitación para los docentes?",
        answer: "Sí. Todos nuestros planes incluyen acceso a nuestra academia de video-tutoriales. Los planes Pro y Enterprise incluyen sesiones de capacitación en vivo para tu equipo."
    },
    {
        question: "¿Puedo migrar los datos de mi sistema anterior?",
        answer: "Por supuesto. Ofrecemos herramientas de importación masiva desde Excel para estudiantes y docentes. Para el plan Enterprise, nuestro equipo técnico se encarga de toda la migración por ti."
    },
    {
        question: "¿Hay contrato de permanencia?",
        answer: "No. Creemos en la libertad. Puedes cancelar tu suscripción en cualquier momento sin penalizaciones ni letras pequeñas."
    }
];

const AccordionItem = ({ question, answer, isOpen, onClick }) => {
    return (
        <div className="border-b border-slate-200 last:border-0">
            <button
                className="w-full py-6 flex items-center justify-between text-left focus:outline-none"
                onClick={onClick}
            >
                <span className={`text-lg font-medium transition-colors ${isOpen ? 'text-violet-600' : 'text-slate-900'}`}>
                    {question}
                </span>
                <span className={`flex-shrink-0 ml-4 p-2 rounded-full transition-colors ${isOpen ? 'bg-violet-100 text-violet-600' : 'bg-slate-100 text-slate-500'}`}>
                    {isOpen ? <Minus size={20} /> : <Plus size={20} />}
                </span>
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                    >
                        <p className="pb-6 text-slate-600 leading-relaxed">
                            {answer}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState(0);

    return (
        <section id="faq" className="py-20 bg-slate-50">
            <div className="container-custom max-w-3xl">
                <div className="text-center mb-16">
                    <h2 className="text-3xl lg:text-4xl font-heading font-bold text-slate-900 mb-4">Preguntas Frecuentes</h2>
                    <p className="text-lg text-slate-600">Resolvemos tus dudas principales para que tomes la mejor decisión.</p>
                </div>

                <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
                    {faqs.map((faq, idx) => (
                        <AccordionItem
                            key={idx}
                            question={faq.question}
                            answer={faq.answer}
                            isOpen={idx === openIndex}
                            onClick={() => setOpenIndex(idx === openIndex ? -1 : idx)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
