import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen({ onFinish }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            if (onFinish) onFinish();
          }, 400);
          return 100;
        }
        const step = Math.floor(Math.random() * 12) + 5;
        return Math.min(prev + step, 100);
      });
    }, 60);

    return () => clearInterval(interval);
  }, [onFinish]);

  return (
    <AnimatePresence>
      {progress <= 100 && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -50 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-dark-900 text-white select-none"
        >
          {/* Cyberpunk Grid Background */}
          <div className="absolute inset-0 bg-[radial-gradient(#1f2937_1px,transparent_1px)] [background-size:24px_24px] opacity-30" />

          {/* Center Brand Counter */}
          <div className="relative z-10 flex flex-col items-center text-center px-4">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="w-16 h-16 mb-6 rounded-2xl bg-gradient-to-tr from-neon-cyan via-neon-purple to-neon-pink p-[2px] shadow-neon-glow"
            >
              <div className="w-full h-full bg-dark-900 rounded-2xl flex items-center justify-center font-display font-bold text-2xl text-gradient-main">
                TC
              </div>
            </motion.div>

            <h2 className="font-display tracking-widest text-xs uppercase text-cyan-400 mb-2 font-semibold">
              Initializing Experience
            </h2>
            <h1 className="font-display font-black text-3xl sm:text-4xl text-gradient-main tracking-tight mb-8">
              TIRTHANKAR CHANDRA
            </h1>

            {/* Progress Bar Container */}
            <div className="w-64 sm:w-80 h-2 bg-dark-700/80 rounded-full overflow-hidden p-0.5 border border-white/10 shadow-inner">
              <motion.div
                className="h-full bg-gradient-to-r from-neon-cyan via-neon-blue to-neon-purple rounded-full shadow-neon-cyan"
                style={{ width: `${progress}%` }}
                transition={{ ease: 'easeOut' }}
              />
            </div>

            {/* Percentage Display */}
            <div className="mt-4 font-mono text-sm tracking-wider text-gray-400 flex items-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-neon-cyan animate-ping" />
              <span>{progress}%</span>
            </div>
          </div>

          {/* Subtle Bottom Watermark */}
          <div className="absolute bottom-8 font-mono text-xs text-gray-600 uppercase tracking-widest">
            Frontend Web Developer // 2025
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
