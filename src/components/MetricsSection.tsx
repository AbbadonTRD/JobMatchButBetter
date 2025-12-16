import React from 'react';
import protocolWorkflow from '@/assets/protocol-workflow.png';
import { ScrollReveal } from '@/components/ui/scroll-reveal';

const MetricsSection: React.FC = () => {

  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 bg-cow-pink">
      <div className="max-w-5xl mx-auto">
        <ScrollReveal variant="slideUp">
          <div className="relative bg-gradient-to-b from-white via-white to-gray-50/80 rounded-[2rem] overflow-hidden shadow-2xl border border-gray-100/50">
              {/* Decorative top accent */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#f996ee] via-[#8b5cf6] to-[#f996ee]" />
              
              <div className="px-6 sm:px-12 py-14 sm:py-20">
                {/* Icon with glow effect */}
                <div className="relative w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-8">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#8b5cf6] to-[#66018e] rounded-2xl blur-xl opacity-40" />
                  <div className="relative w-full h-full bg-gradient-to-br from-[#8b5cf6] to-[#66018e] rounded-2xl flex items-center justify-center shadow-lg">
                    <svg className="w-9 h-9 sm:w-11 sm:h-11 text-white" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z"/>
                    </svg>
                  </div>
                </div>
                
                {/* Heading with refined typography */}
                <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-5 text-gray-900 text-center leading-tight tracking-tight">
                  The smartest way to find<br className="hidden sm:block" />your perfect match
                </h3>
                
                {/* Subtitle */}
                <p className="text-gray-500 max-w-xl mx-auto mb-12 text-center text-base sm:text-lg leading-relaxed">
                  JobMatch uses advanced AI and intuitive swipe mechanics to connect apprentices with their dream opportunities
                </p>
                
                {/* Protocol Workflow Illustration with subtle border */}
                <div className="rounded-xl sm:rounded-2xl overflow-hidden ring-1 ring-gray-200/60 shadow-lg">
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
