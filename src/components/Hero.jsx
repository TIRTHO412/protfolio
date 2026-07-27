import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Github, Sparkles, ExternalLink, Code, Terminal, Layers } from 'lucide-react';

const TYPING_ROLES = [
  'React Developer',
  'JavaScript Developer',
  'Frontend Engineer',
  'Creative UI Developer'
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = TYPING_ROLES[roleIndex];
    let speed = isDeleting ? 40 : 80;

    if (!isDeleting && displayedText === currentRole) {
      const timeout = setTimeout(() => setIsDeleting(true), 2000);
      return () => clearTimeout(timeout);
    } else if (isDeleting && displayedText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % TYPING_ROLES.length);
      return;
    }

    const timer = setTimeout(() => {
      setDisplayedText(
        isDeleting
          ? currentRole.substring(0, displayedText.length - 1)
          : currentRole.substring(0, displayedText.length + 1)
      );
    }, speed);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, roleIndex]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-16 px-6 sm:px-10 lg:px-16 overflow-hidden z-10 w-full"
    >
      {/* Radial Gradient Glow Overlays */}
      <div className="absolute top-1/3 left-10 w-[650px] h-[650px] bg-gradient-to-tr from-neon-cyan/20 via-neon-purple/20 to-neon-pink/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[450px] h-[450px] bg-neon-blue/10 rounded-full blur-[120px] pointer-events-none" />

      {/* 100% Full Width Left-Aligned Content Container */}
      <div className="w-full relative z-20 flex flex-col items-start text-left">
        {/* Availability Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-pill mb-8 border border-cyan-500/30 shadow-neon-cyan"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-cyan opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-neon-cyan" />
          </span>
          <span className="text-xs sm:text-sm font-medium tracking-wide text-cyan-300">
            Available for Web Opportunities & Projects
          </span>
        </motion.div>

        {/* Greeting */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-xl sm:text-3xl font-mono text-cyan-400 font-medium mb-3 tracking-wide"
        >
          Hello, I'm
        </motion.p>

        {/* Name Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black text-white tracking-tight mb-4 leading-none"
        >
          Tirthankar <span className="text-gradient-main">Chandra</span>
        </motion.h1>

        {/* Main Role Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-2xl sm:text-4xl lg:text-5xl font-semibold text-gray-300 mb-6"
        >
          Frontend Web Developer
        </motion.h2>

        {/* Left-Aligned Dynamic Typing Effect Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="h-16 sm:h-20 flex items-center justify-start px-6 py-2 rounded-2xl bg-dark-800/60 backdrop-blur-md border border-cyan-500/30 shadow-glass mb-10 min-w-[280px] sm:min-w-[420px] max-w-fit"
        >
          <div className="flex items-center gap-3">
            <Terminal className="w-6 h-6 text-neon-cyan animate-pulse" />
            <span className="font-mono text-xl sm:text-3xl font-bold text-gradient-cyan tracking-wide">
              {displayedText}
            </span>
            <span className="w-0.5 h-7 sm:h-8 bg-neon-cyan animate-pulse" />
          </div>
        </motion.div>

        {/* Short Bio Blurb - Left Aligned */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="max-w-3xl text-gray-400 text-base sm:text-xl mb-10 leading-relaxed font-light text-left"
        >
          Crafting ultra-modern, high-performance, interactive 3D web applications with cutting-edge Frontend architecture, dynamic animations, and seamless user experiences.
        </motion.p>

        {/* Left-Aligned CTA Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="flex flex-wrap items-center justify-start gap-4 sm:gap-6 mb-16"
        >
          <a
            href="#projects"
            className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-neon-cyan via-neon-blue to-neon-purple text-dark-900 font-bold text-base shadow-neon-cyan hover:shadow-neon-glow hover:scale-105 transition-all duration-300 active:scale-95 overflow-hidden"
          >
            <Sparkles className="w-5 h-5 text-dark-900 group-hover:rotate-45 transition-transform" />
            <span>Explore Projects</span>
          </a>

          <a
            href="https://github.com/TIRTHO412"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-dark-800/80 backdrop-blur-md border border-white/10 hover:border-neon-cyan/50 text-white font-semibold text-base hover:text-neon-cyan transition-all duration-300 hover:shadow-neon-cyan hover:scale-105 active:scale-95"
          >
            <Github className="w-5 h-5 text-neon-cyan" />
            <span>GitHub Profile</span>
            <ExternalLink className="w-4 h-4 opacity-60" />
          </a>
        </motion.div>

        {/* Full-Width Quick Highlights Grid - Left Aligned */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full"
        >
          {[
            { icon: Code, label: 'React.js & ES6+', sub: 'Modern Web Stack' },
            { icon: Layers, label: '3D & Animations', sub: 'Three.js & GSAP' },
            { icon: Terminal, label: 'Clean Code', sub: 'Best Practices' },
            { icon: Sparkles, label: '100% Responsive', sub: 'All Devices' },
          ].map((item, idx) => (
            <div
              key={idx}
              className="glass-card p-5 rounded-2xl flex flex-col items-start text-left hover:border-cyan-500/40 transition-colors"
            >
              <item.icon className="w-6 h-6 text-neon-cyan mb-2" />
              <div className="font-display font-semibold text-base text-white">{item.label}</div>
              <div className="font-mono text-xs text-gray-400 mt-0.5">{item.sub}</div>
            </div>
          ))}
        </motion.div>

        {/* Scroll Down Indicator - Left Aligned */}
        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{
            opacity: { delay: 1, duration: 0.5 },
            y: { repeat: Infinity, duration: 2, ease: 'easeInOut' },
          }}
          className="mt-12 inline-flex items-center gap-3 text-gray-400 hover:text-neon-cyan transition-colors"
          aria-label="Scroll to About Section"
        >
          <span className="font-mono text-xs tracking-widest uppercase">Scroll Down</span>
          <ArrowDown className="w-4 h-4 text-neon-cyan" />
        </motion.a>
      </div>
    </section>
  );
}
