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

      </div>
    </section>
  );
};

export default Hero;