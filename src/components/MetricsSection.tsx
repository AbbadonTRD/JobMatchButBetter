import React from 'react';
import protocolWorkflow from '@/assets/protocol-workflow.png';
import { ScrollReveal } from '@/components/ui/scroll-reveal';

const MetricsSection: React.FC = () => {

  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 bg-cow-pink">
      <div className="max-w-5xl mx-auto">
        <ScrollReveal variant="slideUp">
          <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100">
              <div className="px-6 sm:px-14 lg:px-20 py-16 sm:py-20 lg:py-24">
                {/* Minimal icon */}
                <div className="w-12 h-12 bg-gray-900 rounded-xl mx-auto mb-10 flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z"/>
                  </svg>
                </div>
                
                {/* Clean typography */}
                <h3 className="text-3xl sm:text-4xl md:text-5xl font-semibold mb-6 text-gray-900 text-center leading-[1.15] tracking-tight max-w-2xl mx-auto">
                  The smartest way to find your perfect match
                </h3>
                
                <p className="text-gray-500 max-w-lg mx-auto mb-14 text-center text-base sm:text-lg">
                  Advanced AI meets intuitive design to connect apprentices with opportunities
                </p>
                
                {/* Clean image container */}
                <div className="rounded-2xl overflow-hidden border border-gray-100">
                  <img 
                    src={protocolWorkflow} 
                    alt="How JobMatch works" 
                    className="w-full"
                  />
                </div>
              </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default MetricsSection;
