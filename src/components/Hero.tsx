import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section className="min-h-screen bg-cow-pink flex items-center justify-center px-6 pt-20 relative overflow-hidden font-rational">
      {/* Animated gradient background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div 
          className="absolute top-1/4 right-1/4 w-[500px] h-[500px] rounded-full opacity-40"
          style={{ 
            background: 'radial-gradient(circle, hsl(270 60% 85% / 0.6) 0%, transparent 70%)',
          }}
          animate={{ 
            scale: [1, 1.2, 1],
            x: [0, 30, 0],
            y: [0, -20, 0],
          }}
          transition={{ 
            duration: 8,
            repeat: Infinity,
            ease: [0.22, 1, 0.36, 1],
          }}
        />
        <motion.div 
          className="absolute bottom-1/4 left-1/6 w-[400px] h-[400px] rounded-full opacity-30"
          style={{ 
            background: 'radial-gradient(circle, hsl(194 75% 75% / 0.5) 0%, transparent 70%)',
          }}
          animate={{ 
            scale: [1, 1.15, 1],
            x: [0, -20, 0],
            y: [0, 30, 0],
          }}
          transition={{ 
            duration: 10,
            repeat: Infinity,
            ease: [0.22, 1, 0.36, 1],
            delay: 1,
          }}
        />
        <motion.div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-20"
          style={{ 
            background: 'radial-gradient(circle, hsl(321 44% 82% / 0.4) 0%, transparent 60%)',
          }}
          animate={{ 
            scale: [1, 1.1, 1],
          }}
          transition={{ 
            duration: 6,
            repeat: Infinity,
            ease: [0.22, 1, 0.36, 1],
            delay: 0.5,
          }}
        />
      </div>

      {/* Subtle grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(hsl(var(--cow-dark)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--cow-dark)) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />
      
      <div className="max-w-6xl mx-auto text-center relative z-10">
        {/* Main Headline */}
        <motion.div 
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.h1 
            className="text-5xl md:text-7xl font-black text-cow-dark mb-8 md:mb-12 leading-tight px-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            Swipe Into Your Dream Apprenticeship
          </motion.h1>
          <motion.p 
            className="text-lg sm:text-xl md:text-2xl text-cow-dark/80 max-w-3xl mx-auto px-4 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            Match with apprenticeships that fit you perfectly. No more endless applications—just swipe, match, and start your career.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;