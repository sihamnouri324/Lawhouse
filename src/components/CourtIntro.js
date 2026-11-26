import React from 'react';
import { motion } from 'framer-motion';

const CourtIntro = ({ onSkip }) => {
  return (
    <motion.div
      className="fixed inset-0 z-[9999] bg-black overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
    >
      {/* Moroccan court image: camera moves slowly toward the main door */}
      <motion.div
        className="absolute inset-0 bg-center bg-cover"
        style={{
          backgroundImage: "url('/intro/moroccan-court.png')",
          transformOrigin: '50% 60%',
        }}
        initial={{ scale: 1, y: 0, filter: 'brightness(0.72)' }}
        animate={{ scale: 1.08, y: -12, filter: 'brightness(0.92)' }}
        transition={{ duration: 6.2, ease: [0.45, 0, 0.2, 1] }}
      />

      {/* Cinematic shadows */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/70" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,rgba(0,0,0,0.62)_78%)]" />

      {/* Door opens in the center after the camera reaches it */}
      <motion.div
        className="absolute top-0 bottom-0 left-0 right-1/2 bg-gradient-to-r from-[#160f09] via-[#4b321e] to-[#9b7449] border-r border-law-gold/50 shadow-2xl"
        style={{ transformOrigin: 'left center' }}
        initial={{ x: 0, rotateY: 0, opacity: 0 }}
        animate={{ x: ['0%', '0%', '-62%'], rotateY: [0, 0, -24], opacity: [0, 0.95, 0.98] }}
        transition={{ duration: 6.4, times: [0, 0.42, 1], ease: 'easeInOut' }}
      >
        <div className="absolute inset-0 opacity-40 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.16),transparent)]" />
        <div className="absolute top-1/2 right-8 w-4 h-4 rounded-full bg-law-gold shadow-[0_0_24px_rgba(251,191,36,0.8)]" />
      </motion.div>

      <motion.div
        className="absolute top-0 bottom-0 right-0 left-1/2 bg-gradient-to-l from-[#160f09] via-[#4b321e] to-[#9b7449] border-l border-law-gold/50 shadow-2xl"
        style={{ transformOrigin: 'right center' }}
        initial={{ x: 0, rotateY: 0, opacity: 0 }}
        animate={{ x: ['0%', '0%', '62%'], rotateY: [0, 0, 24], opacity: [0, 0.95, 0.98] }}
        transition={{ duration: 6.4, times: [0, 0.42, 1], ease: 'easeInOut' }}
      >
        <div className="absolute inset-0 opacity-40 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.16),transparent)]" />
        <div className="absolute top-1/2 left-8 w-4 h-4 rounded-full bg-law-gold shadow-[0_0_24px_rgba(251,191,36,0.8)]" />
      </motion.div>

      {/* Light from inside the court */}
      <motion.div
        className="absolute inset-0 bg-law-gold/20 blur-3xl"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: [0, 0, 0.75, 0], scale: [0.5, 0.5, 1.4, 2.4] }}
        transition={{ duration: 6.6, times: [0, 0.45, 0.72, 1], ease: 'easeInOut' }}
      />

      {/* Brand text */}
      <motion.div
        className="absolute inset-x-0 bottom-16 text-center px-6"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: [0, 1, 1, 0], y: [30, 0, 0, -20] }}
        transition={{ duration: 5.5, times: [0, 0.22, 0.72, 1], ease: 'easeOut' }}
      >
        <h1 className="text-4xl md:text-7xl font-bold text-gradient-gold mb-3">LawHouse</h1>
        <p className="text-lg md:text-2xl text-white/90 tracking-wide">Dar Al Qanoun •   </p>
      </motion.div>

      <motion.button
        type="button"
        onClick={onSkip}
        className="absolute top-6 right-6 text-sm text-white/75 hover:text-law-gold transition-colors"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
         
      </motion.button>
    </motion.div>
  );
};

export default CourtIntro;
