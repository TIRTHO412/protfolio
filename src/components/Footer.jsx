import React from 'react';
import { Github, ArrowUp, Code2 } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-20 bg-dark-900/90 border-t border-white/10 py-12 px-6 sm:px-10 lg:px-16 w-full">
      <div className="w-full flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        {/* Brand & Developer Info */}
        <div className="flex flex-col items-start text-left gap-1">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-neon-cyan to-neon-purple p-[1px] shadow-neon-cyan">
              <div className="w-full h-full bg-dark-900 rounded-[7px] flex items-center justify-center font-display font-black text-xs text-gradient-main">
                TC
              </div>
            </div>
            <span className="font-display font-bold text-white text-base">
              Tirthankar Chandra
            </span>
          </div>
          <p className="text-gray-400 text-xs font-light">
            Designed & Developed by <strong className="text-cyan-400 font-medium">Tirthankar Chandra</strong> © 2025
          </p>
        </div>

        {/* GitHub Link & Stack */}
        <div className="flex items-center gap-4 text-xs font-mono text-gray-400">
          <span className="flex items-center gap-1.5">
            <Code2 className="w-4 h-4 text-neon-cyan" />
            <span>Built with React + Vite + Three.js</span>
          </span>
          <span>•</span>
          <a
            href="https://github.com/TIRTHO412"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-gray-300 hover:text-neon-cyan transition-colors"
          >
            <Github className="w-4 h-4" />
            <span>@TIRTHO412</span>
          </a>
        </div>

        {/* Scroll To Top Button */}
        <button
          onClick={scrollToTop}
          className="p-3 rounded-2xl bg-dark-800 border border-white/10 hover:border-neon-cyan text-gray-300 hover:text-neon-cyan shadow-glass hover:shadow-neon-cyan transition-all duration-300 group"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
        </button>
      </div>
    </footer>
  );
}
