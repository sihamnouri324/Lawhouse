import React from 'react';
import { motion } from 'framer-motion';

const PageShell = ({ title, subtitle, children, badge = 'LawHouse' }) => {
  return (
    <main className="min-h-screen bg-law-black text-white pt-24 overflow-hidden">
      <section className="relative py-16">
        <div className="absolute inset-0 bg-gradient-to-br from-law-black via-law-dark to-law-black" />
        <div className="absolute top-10 left-10 w-72 h-72 bg-law-royal/20 blur-3xl rounded-full floating" />
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-law-gold/10 blur-3xl rounded-full floating-reverse" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="text-center mb-12">
            <span className="inline-flex items-center px-4 py-2 rounded-full border border-law-gold/30 bg-law-gold/10 text-law-gold text-sm mb-5">
              {badge}
            </span>
            <h1 className="text-4xl md:text-6xl font-bold mb-5 text-gradient-gold">{title}</h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">{subtitle}</p>
          </motion.div>
          {children}
        </div>
      </section>
    </main>
  );
};

export const GlassCard = ({ children, className = '' }) => (
  <motion.div
    initial={{ opacity: 0, y: 25 }}
    animate={{ opacity: 1, y: 0 }}
    whileHover={{ y: -6, scale: 1.01 }}
    className={`glass-dark rounded-2xl border border-white/10 shadow-3d p-6 ${className}`}
  >
    {children}
  </motion.div>
);

export default PageShell;
