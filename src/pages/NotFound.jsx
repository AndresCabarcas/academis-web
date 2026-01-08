import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function NotFound() {
    return (
        <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center">
            <motion.h1
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-9xl font-heading font-extrabold text-violet-100"
            >
                404
            </motion.h1>
            <div className="-mt-12 relative z-10">
                <h2 className="text-3xl font-heading font-bold text-slate-900 mb-4">Página no encontrada</h2>
                <p className="text-slate-600 mb-8 max-w-md mx-auto">
                    Ups! Parece que la página que buscas no existe o se ha movido.
                </p>
                <Link
                    to="/"
                    className="btn-primary"
                >
                    Volver al Inicio
                </Link>
            </div>
        </div>
    );
}
