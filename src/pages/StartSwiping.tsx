import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import heroIllustration from '@/assets/hero-illustration.png';
import protocolWorkflow from '@/assets/protocol-workflow.png';

const StartSwiping: React.FC = () => {
  const navigate = useNavigate();
  
  return (
    <div className="min-h-screen bg-[#f5e6e8]">
      {/* Back Button */}
      <div className="fixed top-6 left-6 z-50">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 bg-white hover:bg-gray-50 text-gray-800 rounded-full px-6 py-3 font-semibold transition-colors shadow-lg"
        >
          <ArrowLeft size={20} />
          Back to Home
        </button>
      </div>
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
            <a 
              href="#start-building"
              className="bg-[#822d9e] hover:bg-[#f996ee] text-white rounded-full px-10 py-4 text-lg font-semibold transition-colors inline-block"
            >
              Start building
            </a>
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
                  <div className="text-4xl md:text-5xl font-bold mb-2 text-[#66018e]">15K+</div>
                  <div className="text-sm text-black">active job listings</div>
                </div>
                <div>
                  <div className="text-4xl md:text-5xl font-bold mb-2 text-[#66018e]">#1</div>
                  <div className="text-sm text-black">AI-powered job matching platform</div>
                </div>
                <div>
                  <div className="text-4xl md:text-5xl font-bold mb-2 text-[#66018e]">500K+</div>
                  <div className="text-sm text-black">successful job matches</div>
                </div>
              </div>

              {/* View Metrics Link */}
              <div className="text-center">
                <a 
                  href="#success-stories"
                  className="inline-flex items-center gap-1 text-sm font-medium text-black hover:underline"
                >
                  View all success stories ↗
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
                The smartest way to find<br />your perfect job match
              </h3>
              <p className="text-gray-700 max-w-2xl mx-auto mb-8">
                JobMatch uses advanced AI algorithms and intuitive swipe mechanics to connect talented professionals with their dream opportunities, ensuring the best fit for both candidates and employers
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

      {/* Success Stories Section */}
      <section id="success-stories" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-black">Success Stories</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Sarah Chen", role: "Software Engineer", company: "Tech Startup Inc.", story: "Found my dream job in just 3 days! The AI matching was incredibly accurate." },
              { name: "Michael Rodriguez", role: "Data Scientist", company: "DataCorp", story: "JobMatch connected me with opportunities I didn't even know existed. Game changer!" },
              { name: "Emily Thompson", role: "Product Designer", company: "Innovate Inc.", story: "The swipe interface made job hunting actually fun. Landed an amazing role!" }
            ].map((story, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="w-12 h-12 bg-[#822d9e] rounded-full mb-4 flex items-center justify-center text-white text-xl font-bold">
                  {story.name[0]}
                </div>
                <h3 className="font-bold text-lg mb-1 text-black">{story.name}</h3>
                <p className="text-sm text-gray-600 mb-3">{story.role} at {story.company}</p>
                <p className="text-gray-700 italic">"{story.story}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Start Building Section */}
      <section id="start-building" className="py-20 px-6 bg-[#822d9e]">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">Start Building Your Career Today</h2>
          <p className="text-xl mb-10 text-white max-w-2xl mx-auto">
            Join thousands of professionals who have found their perfect match with JobMatch's AI-powered platform
          </p>
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              { title: "Create Profile", desc: "Set up your professional profile in minutes" },
              { title: "Start Swiping", desc: "Browse and swipe through personalized job matches" },
              { title: "Get Hired", desc: "Connect with employers and land your dream job" }
            ].map((step, index) => (
              <div key={index} className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
                <div className="w-12 h-12 bg-white rounded-full mb-4 mx-auto flex items-center justify-center text-[#822d9e] text-xl font-bold">
                  {index + 1}
                </div>
                <h3 className="font-bold text-lg mb-2 text-white">{step.title}</h3>
                <p className="text-white/80">{step.desc}</p>
              </div>
            ))}
          </div>
          <button 
            onClick={() => navigate('/')}
            className="bg-white text-[#822d9e] hover:bg-gray-100 rounded-full px-10 py-4 text-lg font-semibold transition-colors"
          >
            Get Started Now
          </button>
        </div>
      </section>
    </div>
  );
};

export default StartSwiping;
