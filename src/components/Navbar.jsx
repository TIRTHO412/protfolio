import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Github } from 'lucide-react';

const NAV_ITEMS = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Education', href: '#education' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Scroll Progress Bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      const sections = NAV_ITEMS.map((item) => item.name.toLowerCase());
      const scrollPos = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const elem = document.getElementById(sections[i]);
        if (elem && elem.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-neon-cyan via-neon-blue to-neon-purple origin-left z-50 shadow-neon-cyan"
        style={{ scaleX }}
      />

      {/* Main Navbar - 100% Full Width */}
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${
          isScrolled
            ? 'py-3 bg-dark-900/80 backdrop-blur-glass border-b border-white/10 shadow-2xl'
            : 'py-5 bg-transparent'
        }`}
      >
        <div className="w-full px-6 sm:px-10 lg:px-16 flex items-center justify-between">
          {/* Left Brand Logo */}
          <a
            href="#home"
            className="group flex items-center gap-3 focus:outline-none"
            aria-label="Tirthankar Chandra Home"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-cyan via-neon-blue to-neon-purple p-[1px] shadow-neon-cyan group-hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full bg-dark-900 rounded-[11px] flex items-center justify-center font-display font-black text-lg text-gradient-main">
                TC
              </div>
            </div>
            <div className="flex flex-col text-left">
              <span className="font-display font-bold tracking-tight text-white group-hover:text-neon-cyan transition-colors text-base">
                Tirthankar Chandra
              </span>
              <span className="font-mono text-[10px] text-cyan-400 tracking-widest uppercase">
                Frontend Web Developer
              </span>
            </div>
          </a>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center gap-1 bg-dark-800/50 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10 shadow-glass">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.name.toLowerCase();
              return (
                <a
                  key={item.name}
                  href={item.href}
                  className={`relative px-4 py-2 text-sm font-medium transition-colors duration-300 rounded-full ${
                    isActive ? 'text-white' : 'text-gray-400 hover:text-cyan-300'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activePill"
                      className="absolute inset-0 bg-gradient-to-r from-neon-cyan/20 to-neon-purple/20 border border-neon-cyan/40 rounded-full shadow-neon-cyan"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{item.name}</span>
                </a>
              );
            })}
          </nav>

          {/* Right Action CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="https://github.com/TIRTHO412"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-dark-800/80 border border-white/10 hover:border-neon-cyan/50 text-gray-300 hover:text-neon-cyan transition-all duration-300 hover:shadow-neon-cyan group"
              title="GitHub Profile"
            >
              <Github className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            </a>

            <a
              href="#contact"
              className="relative inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-sm text-dark-900 bg-gradient-to-r from-neon-cyan via-neon-blue to-neon-purple shadow-neon-cyan hover:shadow-neon-glow hover:scale-105 transition-all duration-300 active:scale-95"
            >
              <span>Get In Touch</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <a
              href="https://github.com/TIRTHO412"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-dark-800/80 border border-white/10 text-gray-300 hover:text-neon-cyan"
            >
              <Github className="w-5 h-5" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-dark-800/80 border border-white/10 text-gray-200 hover:text-neon-cyan focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-[70px] z-30 md:hidden bg-dark-900/95 backdrop-blur-2xl border-b border-white/10 px-6 py-8 shadow-2xl"
          >
            <div className="flex flex-col gap-4 text-left">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg font-medium text-gray-300 hover:text-neon-cyan transition-colors py-2 border-b border-white/5 flex items-center justify-between"
                >
                  <span>{item.name}</span>
                  <ArrowUpRight className="w-4 h-4 opacity-50" />
                </a>
              ))}

              <div className="pt-4 flex flex-col gap-3">
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-3 text-center rounded-xl bg-gradient-to-r from-neon-cyan to-neon-purple text-dark-900 font-bold text-base shadow-neon-cyan"
                >
                  Contact Me
                </a>

                <a
                  href="https://github.com/TIRTHO412"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 text-center rounded-xl bg-dark-800 border border-white/10 text-cyan-400 font-semibold text-sm flex items-center justify-center gap-2"
                >
                  <Github className="w-5 h-5" />
                  <span>GitHub Profile</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
