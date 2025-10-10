import React from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

const StartSwiping = () => {
  return (
    <div className="min-h-screen bg-cow-pink font-rational">
      <Navigation />
      
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-20 sm:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-purple-dark font-bold text-xl mb-8" style={{ fontFamily: "'Roboto Mono', monospace", textDecoration: 'underline', textDecorationColor: '#7c3aed', textDecorationThickness: '3px', textUnderlineOffset: '8px' }}>
              JobMatch
            </h2>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-8 leading-tight">
              Do what you want,<br />build what you want
            </h1>
            <p className="text-lg sm:text-xl text-gray-700 mb-10 max-w-xl leading-relaxed">
              JobMatch has the largest job network and the most advanced matching platform - so you can find any career opportunity you can imagine
            </p>
            <button className="bg-purple-dark text-white font-bold px-10 py-4 rounded-full hover:bg-purple-900 transition-colors text-lg shadow-lg">
              Start building
            </button>
          </div>
          <div className="flex justify-center lg:justify-end">
            {/* Illustration placeholder - will add in next iteration */}
            <div className="w-full max-w-md h-96 bg-transparent"></div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default StartSwiping;
