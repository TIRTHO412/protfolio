import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FolderGit2,
  Github,
  ExternalLink,
  Layers,
  Activity,
  CloudSun,
  Calculator,
  Compass,
  ArrowRight
} from 'lucide-react';

const PROJECTS = [
  {
    id: 'hexagon',
    name: 'Hexagon',
    category: 'Full-Stack Web Platform',
    description: 'Ultra-modern modular spatial UI web application featuring responsive grid architecture, dynamic dashboard widgets, high-performance state management, and custom glassmorphism design system.',
    tech: ['React', 'JavaScript', 'Tailwind CSS', 'HTML5', 'Git'],
    icon: Layers,
    color: 'from-cyan-500 to-blue-600',
    accentColor: '#00f2fe',
  },
  {
    id: 'chyromed',
    name: 'Chyromed',
    category: 'Healthcare & Diagnostics Portal',
    description: 'Interactive medical healthcare portal offering seamless patient appointment scheduling, online diagnostic report management, physician directory, and responsive UI built with React.',
    tech: ['React', 'JavaScript', 'Bootstrap', 'CSS3', 'REST API'],
    icon: Activity,
    color: 'from-emerald-400 to-teal-600',
    accentColor: '#10b981',
  },
  {
    id: 'weather-app',
    name: 'Weather App',
    category: 'Real-Time Weather Dashboard',
    description: 'Dynamic meteorological forecasting application providing live temperature, humidity, wind velocity, hourly weather trends, location search, and reactive visual background changes based on climate conditions.',
    tech: ['JavaScript', 'HTML5', 'CSS3', 'OpenWeather API', 'Bootstrap'],
    icon: CloudSun,
    color: 'from-amber-400 to-orange-600',
    accentColor: '#f59e0b',
  },
  {
    id: 'calculator-app',
    name: 'Calculator App',
    category: 'Cyberpunk Interactive Web Utility',
    description: 'Sleek cyberpunk-themed web calculator supporting complex scientific expressions, keyboard accessibility shortcuts, operational history log, smooth feedback animations, and dark glass design.',
    tech: ['JavaScript (ES6+)', 'HTML5', 'CSS3 Grid', 'Flexbox'],
    icon: Calculator,
    color: 'from-purple-500 to-pink-600',
    accentColor: '#e100ff',
  },
  {
    id: 'time-to-travel',
    name: 'Time To Travel',
    category: 'Immersive Travel & Exploration Platform',
    description: 'Vibrant travel destination exploration platform featuring interactive itinerary builders, hotel reservation showcases, destination search filters, and smooth page transitions.',
    tech: ['React', 'JavaScript', 'Tailwind CSS', 'Framer Motion', 'Git'],
    icon: Compass,
    color: 'from-indigo-500 to-purple-600',
    accentColor: '#7f00ff',
  },
];

function ProjectCard({ project, index }) {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const Icon = project.icon;

  const handleMouseMove = (e) => {
    const card = e.currentTarget.getBoundingClientRect();
    const centerX = card.left + card.width / 2;
    const centerY = card.top + card.height / 2;
    const mouseX = e.clientX - centerX;
    const mouseY = e.clientY - centerY;

    setRotateX((-mouseY / (card.height / 2)) * 10);
    setRotateY((mouseX / (card.width / 2)) * 10);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      style={{
        transformStyle: 'preserve-3d',
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="glass-card rounded-3xl p-8 relative group overflow-hidden border border-white/10 hover:border-cyan-400/50 transition-all duration-300 flex flex-col justify-between text-left"
    >
      <div
        className="absolute top-0 left-0 right-0 h-1.5 opacity-80 group-hover:opacity-100 transition-opacity bg-gradient-to-r"
        style={{
          backgroundImage: `linear-gradient(90deg, ${project.accentColor}, #7f00ff, #00f2fe)`,
        }}
      />

      <div
        className="absolute -top-24 -right-24 w-60 h-60 rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none"
        style={{ backgroundColor: project.accentColor }}
      />

      <div style={{ transform: 'translateZ(30px)' }}>
        <div className="flex items-center justify-between mb-6">
          <div
            className="p-4 rounded-2xl bg-white/5 border border-white/10 shadow-inner group-hover:scale-110 transition-transform duration-300"
            style={{ color: project.accentColor }}
          >
            <Icon className="w-8 h-8" />
          </div>
          <span className="font-mono text-xs px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-cyan-300 font-medium">
            {project.category}
          </span>
        </div>

        <h3 className="font-display font-black text-3xl text-white mb-3 group-hover:text-cyan-300 transition-colors">
          {project.name}
        </h3>

        <p className="text-gray-300 text-base font-light leading-relaxed mb-6">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-8">
          {project.tech.map((t) => (
            <span
              key={t}
              className="font-mono text-xs px-3 py-1 rounded-lg bg-dark-800/80 border border-white/10 text-gray-300"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      <div style={{ transform: 'translateZ(40px)' }}>
        <a
          href="https://github.com/TIRTHO412"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-3 py-3.5 px-6 rounded-2xl bg-gradient-to-r from-neon-cyan/20 to-neon-purple/20 border border-neon-cyan/50 hover:border-neon-cyan text-white font-bold text-sm shadow-neon-cyan hover:shadow-neon-glow transition-all duration-300 group/btn"
        >
          <Github className="w-5 h-5 text-neon-cyan group-hover/btn:rotate-12 transition-transform" />
          <span>View Source Code on GitHub</span>
          <ExternalLink className="w-4 h-4 opacity-70 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
        </a>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-28 px-6 sm:px-10 lg:px-16 z-20 overflow-hidden w-full">
      {/* Background Blurs */}
      <div className="absolute top-1/3 right-0 w-[600px] h-[600px] bg-neon-purple/10 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[500px] h-[500px] bg-neon-cyan/10 rounded-full blur-[160px] pointer-events-none" />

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
            <FolderGit2 className="w-4 h-4 text-neon-cyan" />
            <span className="font-mono text-xs uppercase tracking-widest text-cyan-300">
              Featured Works
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl sm:text-6xl font-black text-white tracking-tight"
          >
            Portfolio <span className="text-gradient-main">Projects</span>
          </motion.h2>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-cyan to-neon-purple rounded-full mt-4" />
          <p className="mt-4 text-gray-400 max-w-2xl text-base font-light text-left">
            Explore my latest web engineering creations. Each project represents clean code standards, responsive modern design, and robust interactive logic.
          </p>
        </div>

        {/* 3D Glass Projects Grid - Full Width */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
          {PROJECTS.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}

          {/* View All Projects Card CTA */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: PROJECTS.length * 0.1 }}
            className="glass-card rounded-3xl p-8 relative flex flex-col justify-between items-start text-left border border-dashed border-neon-cyan/50 bg-gradient-to-br from-neon-cyan/15 via-neon-purple/15 to-transparent"
          >
            <div className="flex flex-col items-start my-auto py-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-neon-cyan to-neon-purple p-0.5 mb-6 shadow-neon-cyan">
                <div className="w-full h-full bg-dark-900 rounded-[14px] flex items-center justify-center text-neon-cyan">
                  <Github className="w-8 h-8" />
                </div>
              </div>
              <h3 className="font-display font-black text-2xl sm:text-3xl text-white mb-2">
                Want to See More?
              </h3>
              <p className="text-gray-300 text-sm font-light leading-relaxed mb-6 max-w-xs">
                Explore all repositories, code updates, and ongoing frontend projects on my official GitHub profile.
              </p>
            </div>

            <a
              href="https://github.com/TIRTHO412"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-2xl bg-gradient-to-r from-neon-cyan via-neon-blue to-neon-purple text-dark-900 font-black text-base shadow-neon-cyan hover:shadow-neon-glow hover:scale-105 transition-all duration-300"
            >
              <span>View All Projects on GitHub</span>
              <ArrowRight className="w-5 h-5" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
