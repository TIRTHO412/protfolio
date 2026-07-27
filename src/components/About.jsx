import React from 'react';
import { motion } from 'framer-motion';
import { User, Code2, Sparkles, Rocket, Laptop, CheckCircle2, Heart } from 'lucide-react';

export default function About() {
  const stats = [
    { number: '100%', label: 'Dedicated to Clean Code' },
    { number: '5+', label: 'Featured Web Projects' },
    { number: '100%', label: 'Responsive Design' },
    { number: '24/7', label: 'Continuous Learning' },
  ];

  const highlights = [
    'Frontend Developer specializing in HTML, CSS, Bootstrap, JavaScript & React.',
    'Passionate about building modern, responsive, and ultra-interactive web applications.',
    'Strong focus on performance optimization, glassmorphism UI, and smooth animations.',
    'Dedicated to translating design concepts into flawless, accessible production code.',
  ];

  return (
    <section id="about" className="relative py-28 px-6 sm:px-10 lg:px-16 z-20 overflow-hidden w-full">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-neon-purple/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="w-full">
        {/* Left-Aligned Section Header */}
        <div className="flex flex-col items-start text-left mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-pill border border-cyan-500/30 mb-4"
          >
            <User className="w-4 h-4 text-neon-cyan" />
            <span className="font-mono text-xs uppercase tracking-widest text-cyan-300">
              Get To Know Me
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl sm:text-6xl font-black text-white tracking-tight"
          >
            About <span className="text-gradient-main">Tirthankar</span>
          </motion.h2>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-cyan to-neon-purple rounded-full mt-4" />
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch w-full">
          {/* Main Story Glass Card (8 Columns) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 glass-card p-8 sm:p-10 rounded-3xl relative flex flex-col justify-between text-left"
          >
            <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
              <Code2 className="w-32 h-32 text-neon-cyan" />
            </div>

            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-neon-cyan/10 border border-neon-cyan/30 text-neon-cyan">
                  <Laptop className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-white">
                  Crafting Modern Web Experiences
                </h3>
              </div>

              <p className="text-gray-300 text-lg leading-relaxed mb-6 font-light">
                I am a passionate <strong className="text-white font-semibold">Frontend Web Developer</strong> specializing in building rich, responsive, and modern user interfaces with <strong className="text-cyan-400 font-semibold">HTML, CSS, Bootstrap, JavaScript, and React</strong>.
              </p>

              <p className="text-gray-300 text-base leading-relaxed mb-8 font-light">
                I enjoy bringing creative web concepts to life through smooth motion, intuitive UI components, glassmorphism aesthetics, and clean code architecture. My focus is on creating web applications that look visually stunning on every device and perform seamlessly under the hood.
              </p>

              {/* Highlights Bullet List */}
              <div className="space-y-3 mb-8">
                {highlights.map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-neon-cyan shrink-0 mt-1" />
                    <span className="text-gray-300 text-sm sm:text-base">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-cyan-400 font-mono text-sm">
                <Heart className="w-4 h-4 text-neon-pink fill-neon-pink" />
                <span>Dedicated to Pixel-Perfect Frontend Design</span>
              </div>
              <a
                href="#contact"
                className="px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-neon-cyan text-white text-sm font-semibold hover:text-neon-cyan transition-all"
              >
                Let's Build Together
              </a>
            </div>
          </motion.div>

          {/* Stats & Cards Column (5 Columns) */}
          <div className="lg:col-span-5 flex flex-col gap-6 w-full">
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 w-full">
              {stats.map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="glass-card p-6 rounded-2xl flex flex-col items-start text-left hover:scale-105 transition-transform"
                >
                  <span className="font-display font-black text-3xl sm:text-4xl text-gradient-main mb-1">
                    {stat.number}
                  </span>
                  <span className="font-sans text-xs sm:text-sm text-gray-400 font-medium">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Tech Focus Glass Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="glass-card p-8 rounded-3xl flex-1 flex flex-col justify-center border-l-4 border-l-neon-cyan text-left"
            >
              <div className="flex items-center gap-3 mb-4">
                <Rocket className="w-6 h-6 text-neon-cyan" />
                <h4 className="font-display font-bold text-xl text-white">Development Philosophy</h4>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed mb-4 font-light">
                "Great frontend development is where technology meets art. I prioritize clean component modularity, lightning-fast state management, and intuitive motion that delights users."
              </p>
              <div className="flex items-center gap-2 font-mono text-xs text-cyan-400">
                <Sparkles className="w-4 h-4" />
                <span>React • JavaScript • Modern Web Standards</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
