import React, { useState } from 'react';
import { IconClick, IconRocket, IconShieldCheck, IconSearch, IconFilter, IconBriefcase, IconBell, IconTrendingUp, IconCheckbox } from '@tabler/icons-react';
import FeaturesGrid from '@/components/ui/features-grid';
import GlobalJobsSection from '@/components/GlobalJobsSection';
import BackButton from '@/components/BackButton';
import { PointerHighlight } from '@/components/ui/pointer-highlight';
import { Spotlight } from '@/components/ui/spotlight-new';

const InstantApply: React.FC = () => {
  const [activeTab, setActiveTab] = useState('apply');

  const tabContent = {
    apply: [
      {
        title: "One-Tap Application",
        description: "Apply to jobs instantly with a single tap. No repetitive forms or lengthy applications required.",
        icon: <IconClick className="w-8 h-8" />,
      },
      {
        title: "Smart Autofill",
        description: "Your profile automatically fills application fields, saving you hours of manual data entry.",
        icon: <IconRocket className="w-8 h-8" />,
      },
      {
        title: "Secure & Private",
        description: "Your data is encrypted and only shared with employers you choose to apply to.",
        icon: <IconShieldCheck className="w-8 h-8" />,
      },
    ],
    search: [
      {
        title: "Advanced Filters",
        description: "Filter jobs by salary, location, remote options, experience level, and company size.",
        icon: <IconFilter className="w-8 h-8" />,
      },
      {
        title: "Smart Recommendations",
        description: "AI-powered job suggestions based on your skills, experience, and career goals.",
        icon: <IconSearch className="w-8 h-8" />,
      },
      {
        title: "Company Insights",
        description: "Get detailed information about company culture, benefits, and employee reviews.",
        icon: <IconBriefcase className="w-8 h-8" />,
      },
    ],
    track: [
      {
        title: "Real-Time Updates",
        description: "Get instant notifications when employers view your application or respond to your profile.",
        icon: <IconBell className="w-8 h-8" />,
      },
      {
        title: "Application Analytics",
        description: "Track your application success rate and get insights on how to improve your profile.",
        icon: <IconTrendingUp className="w-8 h-8" />,
      },
      {
        title: "Interview Scheduler",
        description: "Manage all your interviews in one place with automatic calendar integration.",
        icon: <IconCheckbox className="w-8 h-8" />,
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col relative font-rational" style={{ backgroundColor: '#0e0f2d' }}>
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <Spotlight 
          gradientFirst="radial-gradient(68.54% 68.72% at 55.02% 31.46%, hsla(210, 100%, 85%, .04) 0, hsla(210, 100%, 55%, .01) 50%, hsla(210, 100%, 45%, 0) 80%)"
          gradientSecond="radial-gradient(50% 50% at 50% 50%, hsla(210, 100%, 85%, .03) 0, hsla(210, 100%, 55%, .01) 80%, transparent 100%)"
          gradientThird="radial-gradient(50% 50% at 50% 50%, hsla(210, 100%, 85%, .02) 0, hsla(210, 100%, 45%, .01) 80%, transparent 100%)"
          duration={15}
        />
      </div>
      <BackButton variant="light" />

      <div className="w-full max-w-6xl mx-auto flex-1 flex items-center justify-center pt-80 pb-20 px-4">
        <div 
          className="rounded-[3rem] p-4"
          style={{ 
            backgroundColor: '#18193b',
          }}
        >
          <div 
            className="rounded-[2.5rem] relative overflow-hidden"
            style={{ 
              backgroundColor: '#0d0e21',
            }}
          >
            {/* Tabs - Now inside the outline */}
            <div 
              className="flex gap-8 px-8 pt-8 pb-5 sticky top-0 z-20"
              style={{ backgroundColor: '#0d0e21' }}
            >
              {['Apply', 'Search', 'Track'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab.toLowerCase())}
                  className={`text-base font-semibold font-rational px-3 py-2 relative ${
                    activeTab === tab.toLowerCase() 
                      ? 'text-white' 
                      : 'text-gray-500 hover:text-gray-400'
                  }`}
                  style={{ transition: 'color 0.2s ease' }}
                >
                  {tab}
                  {activeTab === tab.toLowerCase() && (
                    <div 
                      className="absolute bottom-0 left-0 right-0 h-0.5" 
                      style={{ backgroundColor: '#18193b' }}
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Content */}
            <div className="px-10 pt-20 mb-12 relative overflow-hidden rounded-[2.5rem]">
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight tracking-tight relative z-10 font-rational">
                Instant job<br />
                <PointerHighlight rectangleClassName="border-white/50" pointerClassName="text-white">
                  <span>applications</span>
                </PointerHighlight> are here
              </h1>
              <p className="text-gray-400 text-lg relative z-10 font-rational">
                Apply to any job, hassle-free
              </p>
            </div>

            {/* Features Grid */}
            <FeaturesGrid features={tabContent[activeTab as keyof typeof tabContent]} />
          </div>
        </div>
      </div>

      {/* Globe Section */}
      <GlobalJobsSection />
    </div>
  );
};

export default InstantApply;
