import React, { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';

const FeaturesShowcase: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold: 0.2,
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section ref={sectionRef} className="py-32 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className={`text-center mb-20 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <p className="text-cow-orange text-sm font-semibold tracking-wider uppercase mb-4">
            FEATURES
          </p>
          <h2 className="text-5xl md:text-7xl font-black text-cow-dark">
            powerful features
          </h2>
        </div>

        {/* Feature Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Phone Mockup */}
          <div className={`flex justify-center transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
          }`}>
            <div className="relative">
              {/* Phone Frame */}
              <div className="w-[320px] h-[640px] bg-cow-dark rounded-[3rem] p-3 shadow-2xl border-8 border-cow-dark">
                {/* Phone Screen */}
                <div className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden relative">
                  {/* Notch */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-cow-dark rounded-b-3xl z-10"></div>
                  
                  {/* Calendar UI */}
                  <div className="p-4 pt-10">
                    <div className="flex items-center justify-between mb-4 text-cow-orange text-sm">
                      <span>← 2023</span>
                      <div className="flex gap-3">
                        <span>📋</span>
                        <span>🔍</span>
                        <span>+</span>
                      </div>
                    </div>
                    
                    <div className="text-right text-cow-orange font-semibold mb-2">Jul</div>
                    
                    {/* Calendar Grid */}
                    <div className="grid grid-cols-7 gap-2 text-xs text-center mb-4">
                      {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, i) => (
                        <div key={i} className="text-gray-400 font-medium">{day}</div>
                      ))}
                      {Array.from({ length: 31 }, (_, i) => (
                        <div 
                          key={i} 
                          className={`py-2 ${i === 20 ? 'bg-cow-orange text-white rounded-full' : 'text-cow-dark'}`}
                        >
                          {i + 1}
                        </div>
                      ))}
                    </div>
                    
                    <div className="text-center text-sm font-semibold mb-2">Aug</div>
                    <div className="grid grid-cols-7 gap-2 text-xs text-center">
                      {Array.from({ length: 21 }, (_, i) => (
                        <div key={i} className="py-2 text-cow-dark">
                          {i + 1}
                        </div>
                      ))}
                    </div>
                    
                    <div className="absolute bottom-4 left-0 right-0 flex justify-around text-xs text-cow-orange px-4">
                      <span>Today</span>
                      <span>Calendars</span>
                      <span>Inbox</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Feature Description */}
          <div className={`transition-all duration-1000 delay-500 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
          }`}>
            <h3 className="text-4xl md:text-5xl font-black text-cow-dark mb-6">
              AI-Powered Scheduling
            </h3>
            <p className="text-xl text-cow-dark/70 mb-8 leading-relaxed">
              Intelligent scheduling that learns your preferences and optimizes your time.
            </p>
            <Button className="bg-cow-orange text-white hover:bg-cow-orange/90 px-10 py-6 text-lg rounded-full font-semibold shadow-lg">
              Get Started
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesShowcase;
