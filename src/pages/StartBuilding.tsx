import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const StartBuilding: React.FC = () => {
  const navigate = useNavigate();
  
  return (
    <div className="min-h-screen bg-[#822d9e]">
      {/* Back Button */}
      <div className="fixed top-6 left-6 z-50">
        <button
          onClick={() => navigate('/start-swiping')}
          className="flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white rounded-full px-6 py-3 font-semibold transition-colors shadow-lg backdrop-blur-sm"
        >
          <ArrowLeft size={20} />
          Back
        </button>
      </div>

      {/* Start Building Section */}
      <section className="min-h-screen flex items-center justify-center py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">Start Building Your Career Today</h2>
          <p className="text-xl mb-16 text-white max-w-2xl mx-auto leading-relaxed">
            Join thousands of professionals who have found their perfect match with JobMatch's AI-powered platform
          </p>
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              { 
                number: "1",
                title: "Create Profile", 
                desc: "Set up your professional profile in minutes" 
              },
              { 
                number: "2",
                title: "Start Swiping", 
                desc: "Browse and swipe through personalized job matches" 
              },
              { 
                number: "3",
                title: "Get Hired", 
                desc: "Connect with employers and land your dream job" 
              }
            ].map((step, index) => (
              <div key={index} className="bg-white/10 rounded-2xl p-8 backdrop-blur-sm">
                <div className="w-16 h-16 bg-white rounded-full mb-6 mx-auto flex items-center justify-center text-[#822d9e] text-2xl font-bold">
                  {step.number}
                </div>
                <h3 className="font-bold text-xl mb-3 text-white">{step.title}</h3>
                <p className="text-white/90 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
          <div className="bg-white/10 rounded-2xl px-8 py-6 backdrop-blur-sm">
            <p className="text-white text-xl font-semibold">
              🚧 Currently in Development
            </p>
            <p className="text-white/80 mt-2">
              We're building something amazing. Stay tuned!
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default StartBuilding;
