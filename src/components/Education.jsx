import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, BookOpen, Calendar, CheckCircle } from 'lucide-react';

const EDUCATION_ITEMS = [
  {
    title: 'Current Training',
    institution: 'Weavers Web Academy',
    period: 'Present',
    type: 'Professional Training & Advanced Web Engineering',
    description: 'Advanced hands-on training focusing on modern Web Development architectures, full-featured React applications, responsive CSS systems, interactive DOM manipulation, and production deployment workflows.',
    score: 'Active Specialization',
    icon: BookOpen,
    color: '#00f2fe',
    badge: 'Ongoing',
  },
  {
    title: 'B.Tech - Bachelor of Technology',
    institution: 'Techno India University',
    period: 'Graduated',
    type: 'Degree Program',
    description: 'Comprehensive engineering degree program emphasizing computer science fundamentals, web algorithms, software design patterns, database concepts, and engineering principles.',
    score: 'CGPA: 7.33',
    icon: GraduationCap,
    color: '#7f00ff',
    badge: 'Completed',
  },
];

export default function Education() {
  return (
    <section id="education" className="relative py-28 px-6 sm:px-10 lg:px-16 z-20 overflow-hidden w-full">
      {/* Glow Overlay */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-neon-purple/10 rounded-full blur-[180px] pointer-events-none" />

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
            <GraduationCap className="w-4 h-4 text-neon-cyan" />
            <span className="font-mono text-xs uppercase tracking-widest text-cyan-300">
              Academic Background
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl sm:text-6xl font-black text-white tracking-tight"
          >
            Education & <span className="text-gradient-main">Training</span>
          </motion.h2>
          <div className="w-20 h-1 bg-gradient-to-r from-neon-cyan to-neon-purple rounded-full mt-4" />
        </div>

        {/* Illuminated Vertical Timeline - Full Width Left Aligned */}
        <div className="relative border-l-2 border-cyan-500/30 ml-4 sm:ml-8 space-y-12 pl-6 sm:pl-10 w-full">
          {EDUCATION_ITEMS.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative group text-left"
              >
                <div
                  className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-10 h-10 rounded-2xl bg-dark-900 border-2 border-neon-cyan flex items-center justify-center text-neon-cyan shadow-neon-cyan group-hover:scale-110 transition-transform duration-300 z-10"
                  style={{ borderColor: item.color, color: item.color }}
                >
                  <Icon className="w-5 h-5" />
                </div>

                <div className="glass-card p-6 sm:p-8 rounded-3xl relative group-hover:border-cyan-400/40 transition-all duration-300 w-full">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-semibold">
                        {item.badge}
                      </span>
                      <span className="font-mono text-xs text-gray-400 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-neon-cyan" />
                        {item.period}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-neon-purple/20 border border-neon-purple/40 text-purple-300 font-mono text-xs font-bold">
                      <Award className="w-4 h-4 text-neon-pink" />
                      <span>{item.score}</span>
                    </div>
                  </div>

                  <h3 className="font-display font-black text-2xl sm:text-3xl text-white mb-1 group-hover:text-cyan-300 transition-colors">
                    {item.title}
                  </h3>

                  <h4 className="font-sans text-lg font-semibold text-cyan-400 mb-4 flex items-center gap-2">
                    <span>{item.institution}</span>
                  </h4>

                  <p className="text-gray-300 text-sm sm:text-base font-light leading-relaxed mb-6">
                    {item.description}
                  </p>

                  <div className="pt-4 border-t border-white/10 flex items-center gap-2 font-mono text-xs text-gray-400">
                    <CheckCircle className="w-4 h-4 text-neon-cyan" />
                    <span>{item.type}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
