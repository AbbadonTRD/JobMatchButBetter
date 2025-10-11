import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import heroIllustration from '@/assets/hero-illustration.png';

const StartSwiping: React.FC = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-[#f5e6e8] min-h-screen flex items-center px-6 py-20">
        <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-[#8b5cf6] text-xl font-semibold mb-8 pb-2 border-b-2 border-[#8b5cf6] inline-block">
              JobMatch
            </h2>
            <h1 className="text-5xl md:text-6xl font-black mb-6 leading-tight">
              Do what you want,<br />build what you want
            </h1>
            <p className="text-lg md:text-xl mb-8 text-gray-800 max-w-xl">
              JobMatch has the largest employer network and the most advanced matching algorithm - so you can find any career opportunity you can imagine
            </p>
            <Button 
              size="lg" 
              className="bg-[#8b5cf6] hover:bg-[#7c3aed] text-white rounded-full px-8 py-6 text-lg font-semibold"
            >
              Start building
            </Button>
          </div>
          <div className="flex justify-center">
            <img 
              src={heroIllustration} 
              alt="Job matching illustration" 
              className="w-full max-w-md"
            />
          </div>
        </div>
      </section>

      {/* Metrics Section */}
      <section className="bg-gradient-to-b from-[#e9d5ff] to-[#f3e8ff] py-16 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Stats Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-8 text-center">
            <div>
              <div className="text-5xl md:text-6xl font-black mb-2">5K+</div>
              <div className="text-sm md:text-base">active employers hiring now</div>
            </div>
            <div>
              <div className="text-5xl md:text-6xl font-black mb-2">#1</div>
              <div className="text-sm md:text-base">job matching platform by satisfaction</div>
            </div>
            <div>
              <div className="text-5xl md:text-6xl font-black mb-2">100K+</div>
              <div className="text-sm md:text-base">successful job placements</div>
            </div>
          </div>

          {/* View Metrics Link */}
          <div className="text-center mb-12">
            <a href="#" className="inline-flex items-center gap-2 text-sm font-medium hover:underline">
              View all metrics <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Info Card */}
          <div className="bg-[#f5e6e8] rounded-3xl p-12 text-center max-w-4xl mx-auto">
            <div className="w-16 h-16 bg-black rounded-lg mx-auto mb-6 flex items-center justify-center">
              <svg className="w-10 h-10 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z"/>
              </svg>
            </div>
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              The leading AI-powered<br />job matching platform
            </h3>
            <p className="text-gray-700 max-w-2xl mx-auto">
              JobMatch leverages advanced AI algorithms and behavioral matching to connect candidates with their perfect roles, ensuring better fits and higher satisfaction rates
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default StartSwiping;
