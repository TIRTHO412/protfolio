import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Send,
  MessageSquare,
  Sparkles,
  ExternalLink,
  CheckCircle2
} from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#00f2fe', '#4facfe', '#7f00ff', '#e100ff'],
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1000);
  };

  const contactCards = [
    {
      title: 'Direct Email',
      value: 'tirthankarchandra1186@gmail.com',
      sub: 'Send me a message directly',
      href: 'mailto:tirthankarchandra1186@gmail.com',
      icon: Mail,
      color: '#00f2fe',
      isExternal: false,
    },
    {
      title: 'Phone / WhatsApp',
      value: '+91 9733671203',
      sub: 'Available for calls & chats',
      href: 'tel:+919733671203',
      icon: Phone,
      color: '#10b981',
      isExternal: false,
    },
    {
      title: 'GitHub Profile',
      value: 'github.com/TIRTHO412',
      sub: 'Explore repositories & commits',
      href: 'https://github.com/TIRTHO412',
      icon: Github,
      color: '#7f00ff',
      isExternal: true,
    },
    {
      title: 'Location',
      value: 'Kolkata, West Bengal, India',
      sub: 'Open to Remote & Hybrid Roles',
      href: '#',
      icon: MapPin,
      color: '#f59e0b',
      isExternal: false,
    },
  ];

  return (
    <section id="contact" className="relative py-28 px-6 sm:px-10 lg:px-16 z-20 overflow-hidden w-full">
      {/* Background Radial Glow */}
      <div className="absolute top-1/3 left-10 w-[500px] h-[500px] bg-neon-cyan/10 rounded-full blur-[170px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-neon-purple/10 rounded-full blur-[170px] pointer-events-none" />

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
            <MessageSquare className="w-4 h-4 text-neon-cyan" />
            <span className="font-mono text-xs uppercase tracking-widest text-cyan-300">
              Get In Touch
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl sm:text-6xl font-black text-white tracking-tight"
          >
            Let's Build Something <span className="text-gradient-main">Extraordinary</span>
          </motion.h2>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-cyan to-neon-purple rounded-full mt-4" />
          <p className="mt-4 text-gray-400 max-w-xl text-base font-light text-left">
            Have a project in mind, a job opportunity, or just want to connect? Reach out anytime!
          </p>
        </div>

        {/* Contact Layout Grid - Full Width */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full">
          {/* Glass Contact Cards (5 Columns) */}
          <div className="lg:col-span-5 flex flex-col gap-4 w-full">
            {contactCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.a
                  key={card.title}
                  href={card.href}
                  target={card.isExternal ? '_blank' : undefined}
                  rel={card.isExternal ? 'noopener noreferrer' : undefined}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  whileHover={{ scale: 1.02, x: 5 }}
                  className="glass-card p-6 rounded-2xl relative group flex items-center justify-between hover:border-cyan-400/50 transition-all duration-300 text-left"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className="p-3.5 rounded-2xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform duration-300 shadow-inner"
                      style={{ color: card.color }}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-mono text-xs text-gray-400 uppercase tracking-wider mb-0.5">
                        {card.title}
                      </h4>
                      <div className="font-display font-bold text-base text-white group-hover:text-cyan-300 transition-colors">
                        {card.value}
                      </div>
                      <div className="text-xs font-light text-gray-400 mt-0.5">{card.sub}</div>
                    </div>
                  </div>

                  {card.href !== '#' && (
                    <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-neon-cyan transition-colors shrink-0" />
                  )}
                </motion.a>
              );
            })}
          </div>

          {/* Glass Interactive Form (7 Columns) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7 glass-card p-8 sm:p-10 rounded-3xl relative flex flex-col justify-between text-left"
          >
            <h3 className="font-display font-black text-2xl text-white mb-2 flex items-center gap-3">
              <span>Send Me a Direct Message</span>
              <Sparkles className="w-5 h-5 text-neon-cyan" />
            </h3>
            <p className="text-gray-400 text-sm font-light mb-8">
              Fill in your details below and I will respond to you promptly.
            </p>

            {submitted ? (
              <div className="my-auto py-12 flex flex-col items-start text-left">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-8 h-8 animate-bounce" />
                </div>
                <h4 className="font-display font-bold text-2xl text-white mb-2">Message Sent!</h4>
                <p className="text-gray-300 text-sm max-w-sm mb-6 font-light">
                  Thank you for reaching out, Tirthankar has received your message and will get back to you shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 rounded-xl bg-white/10 text-white font-semibold text-xs uppercase tracking-wider hover:bg-white/20 transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 w-full">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block font-mono text-xs text-cyan-300 uppercase tracking-wider mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Alex Morgan"
                      className="w-full px-4 py-3 rounded-xl bg-dark-800/80 border border-white/10 focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan text-white text-sm outline-none transition-all placeholder:text-gray-600"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-xs text-cyan-300 uppercase tracking-wider mb-2">
                      Your Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. alex@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-dark-800/80 border border-white/10 focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan text-white text-sm outline-none transition-all placeholder:text-gray-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-xs text-cyan-300 uppercase tracking-wider mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Project Inquiry / Hiring / Collaboration"
                    className="w-full px-4 py-3 rounded-xl bg-dark-800/80 border border-white/10 focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan text-white text-sm outline-none transition-all placeholder:text-gray-600"
                  />
                </div>

                <div>
                  <label className="block font-mono text-xs text-cyan-300 uppercase tracking-wider mb-2">
                    Your Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Hi Tirthankar, I would like to discuss..."
                    className="w-full px-4 py-3 rounded-xl bg-dark-800/80 border border-white/10 focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan text-white text-sm outline-none transition-all placeholder:text-gray-600 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-neon-cyan via-neon-blue to-neon-purple text-dark-900 font-black text-base shadow-neon-cyan hover:shadow-neon-glow hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span className="font-mono text-sm animate-pulse">Transmitting...</span>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
