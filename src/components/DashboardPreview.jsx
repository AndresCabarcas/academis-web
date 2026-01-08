import React, { useEffect, useState } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';

function Counter({ from, to, duration = 2 }) {
    const [count, setCount] = useState(from);

    useEffect(() => {
        let start = null;
        const step = (timestamp) => {
            if (!start) start = timestamp;
            const progress = Math.min((timestamp - start) / (duration * 1000), 1);
            setCount(Math.floor(progress * (to - from) + from));
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }, [from, to, duration]);

    return <span>{count}</span>;
}

export default function DashboardPreview() {
    const [inView, setInView] = useState(false);

    return (
        <section className="relative -mt-20 pb-20 z-20">
            <div className="container-custom">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    onViewportEnter={() => setInView(true)}
                    transition={{ duration: 0.7 }}
                    className="relative mx-auto max-w-6xl rounded-2xl bg-slate-900 p-2 shadow-2xl shadow-violet-500/20 ring-1 ring-slate-800"
                >
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -mt-px h-px w-2/3 bg-gradient-to-r from-transparent via-violet-500 to-transparent opacity-50"></div>

                    <div className="relative overflow-hidden rounded-xl bg-slate-900 shadow-2xl">
                        <img
                            src="/img/dashboard_directivo.png"
                            alt="Dashboard Directivo Academis"
                            className="w-full h-auto object-cover opacity-90 hover:opacity-100 transition-opacity duration-500 shadow-2xl"
                        />

                        {/* Overlay gradient for depth */}
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent pointer-events-none"></div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
