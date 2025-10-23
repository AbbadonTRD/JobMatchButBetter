import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="min-h-screen bg-cow-pink flex items-center justify-center px-6 pt-20 relative overflow-hidden font-rational">
      {/* Background decorative elements */}
      <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-white/30 rounded-full opacity-60"></div>
      <div className="absolute bottom-1/3 left-1/4 w-32 h-32 bg-white/20 rounded-full opacity-40"></div>
      
      <div className="max-w-6xl mx-auto text-center relative z-10">
        {/* Main Headline */}
        <div className="mb-16">
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-cow-dark mb-8 md:mb-12 leading-tight px-4">
            Swipe Into Your Dream Apprenticeship
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-cow-dark/80 max-w-3xl mx-auto px-4 leading-relaxed">
            Match with apprenticeships that fit you perfectly. No more endless applications—just swipe, match, and start your career journey.
          </p>
        </div>

      </div>
    </section>
  );
};

export default Hero;