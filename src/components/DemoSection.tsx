import React from 'react';
import SwipeDemo from './SwipeDemo';

const DemoSection: React.FC = () => {
  return (
    <section className="py-20 px-4" id="demo">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Try It Yourself
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Experience the magic of job matching firsthand. Swipe through real job opportunities 
            and see how our platform creates perfect matches.
          </p>
        </div>

        {/* Demo Container */}
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Demo Instructions */}
          <div className="flex-1 space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Interactive Job Matching Demo
              </h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-green-dark to-green rounded-full flex items-center justify-center text-white font-bold text-sm">
                    ♥
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Swipe Right</h4>
                    <p className="text-muted-foreground text-sm">Show interest in a job opportunity</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    ✕
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Swipe Left</h4>
                    <p className="text-muted-foreground text-sm">Pass on this opportunity</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-dark to-purple rounded-full flex items-center justify-center text-white font-bold text-sm">
                    🎉
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Get Matches</h4>
                    <p className="text-muted-foreground text-sm">When both parties swipe right, it's a match!</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-dark to-blue p-6 rounded-2xl text-white">
              <h4 className="font-bold text-lg mb-2">💡 Pro Tip</h4>
              <p className="text-sm opacity-90">
                This demo shows how our algorithm presents the most relevant opportunities first. 
                In the real app, your preferences and skills determine what jobs you see.
              </p>
            </div>
          </div>

          {/* Demo Component */}
          <div className="flex-1">
            <SwipeDemo />
          </div>
        </div>
      </div>
    </section>
  );
};

export default DemoSection;