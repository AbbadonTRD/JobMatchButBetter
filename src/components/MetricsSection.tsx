import React from 'react';
import { useNavigate } from 'react-router-dom';
import protocolWorkflow from '@/assets/protocol-workflow.png';
import { ScrollReveal } from '@/components/ui/scroll-reveal';

const MetricsSection: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 bg-cow-pink">
      <div className="max-w-5xl mx-auto">
        <ScrollReveal variant="slideUp">
          <div className="bg-[#f996ee] rounded-[2rem] overflow-hidden shadow-xl">
            {/* Stats Grid */}
            <div className="px-6 sm:px-10 py-10 sm:py-12">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6 text-center">
                <div>
                  <div className="text-4xl sm:text-5xl font-bold mb-2 text-[#66018e]">15K+</div>
                  <div className="text-sm text-black/80">active apprenticeship listings</div>
                </div>
                <div>
                  <div className="text-4xl sm:text-5xl font-bold mb-2 text-[#66018e]">#1</div>
                  <div className="text-sm text-black/80">AI-powered matching platform</div>
                </div>
                <div>
                  <div className="text-4xl sm:text-5xl font-bold mb-2 text-[#66018e]">500K+</div>
                  <div className="text-sm text-black/80">successful matches</div>
                </div>
              </div>

              {/* Link */}
              <div className="text-center mt-8">
                <button 
                  onClick={() => navigate('/success-stories')}
                  className="inline-flex items-center gap-1 text-sm font-medium text-black hover:underline transition-all"
                >
                  View success stories ↗
                </button>
              </div>
            </div>

            {/* White Section with Illustration */}
            <div className="bg-white px-6 sm:px-10 py-12 sm:py-16">
              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-black rounded-2xl mx-auto mb-6 flex items-center justify-center">
                <svg className="w-8 h-8 sm:w-10 sm:h-10 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z"/>
                </svg>
              </div>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 text-black text-center">
                The smartest way to find<br className="hidden sm:block" />your perfect match
              </h3>
              <p className="text-gray-600 max-w-2xl mx-auto mb-10 text-center text-sm sm:text-base">
                JobMatch uses advanced AI and intuitive swipe mechanics to connect apprentices with their dream opportunities
              </p>
              
              {/* Protocol Workflow Illustration */}
              <div className="rounded-xl sm:rounded-2xl overflow-hidden">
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
