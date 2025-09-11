import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="min-h-screen bg-cow-pink flex items-center justify-center px-6 pt-20 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-white/30 rounded-full opacity-60"></div>
      <div className="absolute bottom-1/3 left-1/4 w-32 h-32 bg-white/20 rounded-full opacity-40"></div>
      
      <div className="max-w-6xl mx-auto text-center relative z-10">
        {/* Main Headline */}
        <div className="mb-16">
          <div className="w-32 h-32 mx-auto mb-8 bg-cow-purple rounded-full flex items-center justify-center relative">
            <div className="w-16 h-16 bg-white rounded-full"></div>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black text-cow-dark mb-12 leading-tight">
            Don't get milked!
          </h1>
        </div>

        {/* Subtitle */}
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl max-w-5xl mx-auto">
          <p className="text-2xl md:text-3xl text-cow-dark leading-relaxed">
            <span className="font-semibold">CoW DAO develops the </span>
            <span className="bg-cow-orange/20 px-3 py-1 rounded-xl font-semibold text-cow-orange">
              most user-protective
            </span>
            <span className="font-semibold"> products in DeFi – so you can </span>
            <span className="bg-cow-purple/20 px-3 py-1 rounded-xl font-semibold text-cow-purple">
              do more
            </span>
            <span className="font-semibold"> with </span>
            <span className="bg-cow-blue/20 px-3 py-1 rounded-xl font-semibold text-cow-blue">
              less worry
            </span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;