import React from 'react';
import heroIllustration from '@/assets/hero-illustration.png';
import protocolWorkflow from '@/assets/protocol-workflow.png';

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
            <button className="bg-[#822d9e] hover:bg-[#f996ee] text-white rounded-full px-10 py-4 text-lg font-semibold transition-colors">
              Start building
            </button>
          </div>
        </div>
      </section>

      {/* Metrics Section - Bento Box */}
      <section className="py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="bg-[#f996ee] rounded-[2rem] overflow-hidden shadow-lg">
            {/* Stats Grid - Pink Background */}
            <div className="px-8 py-6">
              <div className="grid md:grid-cols-3 gap-8 mb-4 text-center">
                <div>
                  <div className="text-4xl md:text-5xl font-bold mb-2 text-[#66018e]">29</div>
                  <div className="text-sm text-black">active solvers settling batches</div>
                </div>
                <div>
                  <div className="text-4xl md:text-5xl font-bold mb-2 text-[#66018e]">#1</div>
                  <div className="text-sm text-black">intent-based DEX protocol by volume</div>
                </div>
                <div>
                  <div className="text-4xl md:text-5xl font-bold mb-2 text-[#66018e]">2.1B+</div>
                  <div className="text-sm text-black">all time transactions</div>
                </div>
              </div>

              {/* View Metrics Link */}
              <div className="text-center">
                <a href="#" className="inline-flex items-center gap-1 text-sm font-medium text-black hover:underline">
                  View all metrics on DUNE ↗
                </a>
              </div>
            </div>

            {/* White Section */}
            <div className="bg-white px-8 py-12 text-center">
              <div className="w-16 h-16 bg-black rounded-2xl mx-auto mb-6 flex items-center justify-center">
                <svg className="w-10 h-10 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z"/>
                </svg>
              </div>
              <h3 className="text-3xl md:text-4xl font-bold mb-4 text-black">
                The leading intents-based<br />DEX aggregation protocol
              </h3>
              <p className="text-gray-700 max-w-2xl mx-auto mb-8">
                CoW Protocol leverages intents, batch auctions, and the largest solver network in DeFi to bring surplus-capturing, MEV-protected trades to users
              </p>
              
              {/* Protocol Workflow Illustration */}
              <div className="rounded-2xl overflow-hidden">
                <img 
                  src={protocolWorkflow} 
                  alt="Protocol workflow illustration" 
                  className="w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default StartSwiping;
