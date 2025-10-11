import React from 'react';
import heroIllustration from '@/assets/hero-illustration.png';

const StartSwiping: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#f5e6e8]">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center px-6 md:px-12 py-20">
        <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-[#8b5cf6] text-xl font-semibold mb-4 pb-2 border-b-2 border-[#8b5cf6] inline-block">
              JobMatch
            </h2>
            <h1 className="text-5xl md:text-6xl font-bold mb-8 leading-tight text-black mt-8">
              Do what you want,<br />build what you want
            </h1>
            <p className="text-lg md:text-xl mb-10 text-black max-w-xl leading-relaxed">
              JobMatch has the largest employer network and the most advanced matching algorithm - so you can find any career opportunity you can imagine
            </p>
            <button className="bg-[#8b5cf6] hover:bg-[#7c3aed] text-white rounded-full px-10 py-4 text-lg font-semibold transition-colors">
              Start building
            </button>
          </div>
          
          {/* Right Illustration */}
          <div className="flex justify-center">
            <img 
              src={heroIllustration} 
              alt="Job matching illustration" 
              className="w-full max-w-lg"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default StartSwiping;
