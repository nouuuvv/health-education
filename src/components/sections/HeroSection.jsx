import React from 'react';
import { motion } from 'framer-motion';

const HeroSection = () => {
  return (
    <section className="w-full min-h-screen flex flex-col items-center justify-center pt-20 px-4 text-center">
      <motion.div 
        initial={{ opacity: 0, filter: 'blur(20px)', y: 50 }}
        animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
        className="max-w-4xl"
      >
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
          Learn Health <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-wellness-green to-wellness-cyan text-glow">The Smart Way</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed">
          Embark on an immersive journey to understand your body better. Navigate through nutrition, mental health, and physical wellbeing with clarity and calm.
        </p>
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="glassmorphism bg-white/10 px-8 py-4 rounded-full text-lg font-semibold hover:bg-white/20 transition-colors border border-wellness-green/30 shadow-[0_0_15px_rgba(16,185,129,0.3)]"
        >
          Begin Exploration
        </motion.button>
      </motion.div>
    </section>
  );
};

export default HeroSection;
