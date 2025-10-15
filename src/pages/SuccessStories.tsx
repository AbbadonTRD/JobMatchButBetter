import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const SuccessStories: React.FC = () => {
  const navigate = useNavigate();
  
  return (
    <div className="min-h-screen bg-[#f5e6e8]">
      {/* Back Button */}
      <div className="fixed top-6 left-6 z-50">
        <button
          onClick={() => navigate('/start-swiping')}
          className="flex items-center gap-2 bg-white hover:bg-gray-50 text-gray-800 rounded-full px-6 py-3 font-semibold transition-colors shadow-lg"
        >
          <ArrowLeft size={20} />
          Back
        </button>
      </div>

      {/* Success Stories Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-black">Success Stories</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                name: "Sarah Chen", 
                role: "Software Engineer", 
                company: "Tech Startup Inc.", 
                story: "Found my dream job in just 3 days! The AI matching was incredibly accurate.",
                initial: "S",
                color: "bg-[#822d9e]"
              },
              { 
                name: "Michael Rodriguez", 
                role: "Data Scientist", 
                company: "DataCorp", 
                story: "JobMatch connected me with opportunities I didn't even know existed. Game changer!",
                initial: "M",
                color: "bg-[#822d9e]"
              },
              { 
                name: "Emily Thompson", 
                role: "Product Designer", 
                company: "Innovate Inc.", 
                story: "The swipe interface made job hunting actually fun. Landed an amazing role!",
                initial: "E",
                color: "bg-[#822d9e]"
              }
            ].map((story, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-md">
                <div className={`w-16 h-16 ${story.color} rounded-full mb-6 flex items-center justify-center text-white text-2xl font-bold`}>
                  {story.initial}
                </div>
                <h3 className="font-bold text-xl mb-2 text-black">{story.name}</h3>
                <p className="text-sm text-gray-600 mb-4">{story.role} at {story.company}</p>
                <p className="text-gray-700 italic leading-relaxed">"{story.story}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default SuccessStories;
