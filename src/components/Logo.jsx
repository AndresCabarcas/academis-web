import React from 'react';
import { motion } from 'framer-motion';

export default function Logo({
    className = "w-48",
    showText = true,
    textColor = "text-slate-900", // Adapted to slate-900 for the new theme
    subtitleColor = "text-slate-500"
}) {

    return (
        <div className={`flex flex-col items-center justify-center ${className}`}>
            <motion.svg
                viewBox="0 0 200 200"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-auto"
                initial="hidden"
                animate="visible"
            >
                <defs>
                    <linearGradient id="gradOrange" x1="0%" y1="100%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#EA580C" /> {/* Orange-600 */}
                        <stop offset="100%" stopColor="#FBBF24" /> {/* Amber-400 */}
                    </linearGradient>
                    <linearGradient id="gradPurple" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#8B5CF6" /> {/* Violet-500 */}
                        <stop offset="100%" stopColor="#5B21B6" /> {/* Violet-800 */}
                    </linearGradient>
                    <filter id="dropShadow" x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur in="SourceAlpha" stdDeviation="2" />
                        <feOffset dx="1" dy="2" result="offsetblur" />
                        <feComponentTransfer>
                            <feFuncA type="linear" slope="0.3" />
                        </feComponentTransfer>
                        <feMerge>
                            <feMergeNode />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>

                {/* Left Leg (Orange) */}
                <motion.path
                    d="M55 150 
             C55 150, 35 150, 40 130
             L85 40
             C90 30, 110 30, 115 40
             L100 70
             L55 150 Z"
                    fill="url(#gradOrange)"
                    filter="url(#dropShadow)"
                    initial={{ opacity: 0, pathLength: 0 }}
                    animate={{ opacity: 1, pathLength: 1 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                />

                {/* Right Leg (Purple) */}
                <motion.path
                    d="M115 40
             L160 130
             C165 150, 145 150, 145 150
             L100 70
             L115 40 Z"
                    fill="url(#gradPurple)"
                    filter="url(#dropShadow)"
                    initial={{ opacity: 0, pathLength: 0 }}
                    animate={{ opacity: 1, pathLength: 1 }}
                    transition={{ duration: 0.8, delay: 0.3, ease: "easeInOut" }}
                />

                {/* Crossbar (Purple/Dark) */}
                <motion.path
                    d="M70 110 
             L130 110 
             L120 130 
             L80 130 
             Z"
                    fill="#6D28D9"
                    initial={{ opacity: 0, scaleX: 0 }}
                    animate={{ opacity: 1, scaleX: 1 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                />

                {/* Crossbar Depth/Shadow */}
                <motion.path
                    d="M80 130 L70 110 L75 110 Z"
                    fill="#4C1D95"
                    opacity="0.5"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.5 }}
                    transition={{ delay: 0.7 }}
                />

            </motion.svg>

            {showText && (
                <div className="text-center -mt-4 relative z-10">
                    <motion.h1
                        className={`text-4xl font-heading font-bold tracking-tight ${textColor}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 1.0 }}
                    >
                        Academis
                    </motion.h1>
                    <motion.p
                        className={`text-sm font-normal tracking-wide mt-0 ${subtitleColor}`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 1.2 }}
                    >
                        Smart Learning System
                    </motion.p>
                </div>
            )}
        </div>
    );
};
