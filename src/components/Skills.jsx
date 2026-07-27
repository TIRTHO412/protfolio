import React from 'react';
import { motion } from 'framer-motion';
import {
  Code,
  Globe,
  Layout,
  FileCode,
  Atom,
  GitBranch,
  Github,
  Cpu,
  Sparkles
} from 'lucide-react';

const SKILLS = [
  {
    name: 'HTML',
    category: 'Core Markup',
    description: 'Semantic HTML5 structure, accessibility (WAI-ARIA), SEO optimization.',
    level: '95%',
    icon: Globe,
    color: '#f97316',
  },
  {
    name: 'CSS',
    category: 'Styling & Layout',
    description: 'CSS3, Flexbox, Grid, Custom Keyframe Animations & Glassmorphism.',
    level: '90%',
    icon: Layout,
    color: '#38bdf8',
  },
  {
    name: 'Bootstrap',
    category: 'UI Framework',
    description: 'Responsive Grid system, components, utility classes & rapid prototyping.',
    level: '88%',
    icon: FileCode,
    color: '#a855f7',
  },
  {
    name: 'JavaScript',
    category: 'Programming',
    description: 'ES6+ Syntax, Async/Await, DOM Manipulation, Fetch API & OOP.',
    level: '90%',
    icon: Code,
    color: '#eab308',
  },
  {
    name: 'React',
    category: 'Frontend Library',
    description: 'Hooks, State Management, Component Lifecycle, R3F & SPA architecture.',
    level: '92%',
    icon: Atom,
    color: '#06b6d4',
  },
  {
    name: 'Git',
    category: 'Version Control',
    description: 'Branch management, commit hygiene, rebasing, merge workflows.',
    level: '85%',
    icon: GitBranch,
    color: '#f43f5e',
  },
  {
    name: 'GitHub',
    category: 'Platform & Collaboration',
    description: 'Repositories, Actions, PR reviews, Open Source & Deployment.',
    level: '90%',
    icon: Github,
    color: '#a855f7',
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 px-6 sm:px-10 lg:px-16 z-20 overflow-hidden w-full">
      {/* Ambient background glow */}
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-neon-cyan/10 rounded-full blur-[160px] pointer-events-none" />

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
            <Cpu className="w-4 h-4 text-neon-cyan" />
            <span className="font-mono text-xs uppercase tracking-widest text-cyan-300">
              Technical Stack
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl sm:text-6xl font-black text-white tracking-tight"
          >
            Skills & <span className="text-gradient-main">Technologies</span>
          </motion.h2>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-cyan to-neon-purple rounded-full mt-4" />
        </div>

        {/* Skills Floating Glass Grid - Full Width */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 w-full">
          {SKILLS.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="glass-card p-6 rounded-3xl relative group overflow-hidden flex flex-col justify-between text-left"
              >
                <div
                  className="absolute top-0 left-0 right-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: skill.color }}
                />

                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className="p-3.5 rounded-2xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform duration-300 shadow-inner"
                      style={{ color: skill.color }}
                    >
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="font-mono text-[11px] px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-400">
                      {skill.category}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-2xl text-white mb-2 group-hover:text-cyan-300 transition-colors">
                    {skill.name}
                  </h3>
                  <p className="text-gray-400 text-sm font-light leading-relaxed mb-6">
                    {skill.description}
                  </p>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-gray-400 mb-2">
                    <span>Proficiency</span>
                    <span className="text-neon-cyan font-bold">{skill.level}</span>
                  </div>
                  <div className="w-full h-2 bg-dark-700 rounded-full overflow-hidden p-0.5 border border-white/5">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: skill.level }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2 + index * 0.05 }}
                      className="h-full rounded-full"
                      style={{
                        background: `linear-gradient(90deg, ${skill.color}, #00f2fe)`,
                      }}
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}

          {/* GitHub CTA Skill Tile */}
          <motion.a
            href="https://github.com/TIRTHO412"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: SKILLS.length * 0.08 }}
            whileHover={{ y: -8, scale: 1.02 }}
            className="glass-card p-6 rounded-3xl relative group overflow-hidden flex flex-col justify-between text-left border border-dashed border-neon-cyan/40 bg-gradient-to-br from-neon-cyan/10 via-neon-purple/10 to-transparent"
          >
            <div>
              <div className="p-3.5 rounded-2xl bg-neon-cyan/20 text-neon-cyan w-fit mb-6">
                <Sparkles className="w-7 h-7" />
              </div>
              <h3 className="font-display font-bold text-2xl text-white mb-2">
                Explore Code Repository
              </h3>
              <p className="text-gray-300 text-sm font-light leading-relaxed mb-6">
                Check out all my source code, commits, and open-source contributions on GitHub.
              </p>
            </div>
            <div className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-neon-cyan text-dark-900 font-bold text-sm shadow-neon-cyan">
              <Github className="w-4 h-4" />
              <span>Visit @TIRTHO412</span>
            </div>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
