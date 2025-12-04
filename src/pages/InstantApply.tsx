import React, { useState, useMemo } from 'react';
import { IconClick, IconRocket, IconShieldCheck, IconSearch, IconFilter, IconBriefcase, IconBell, IconTrendingUp, IconCheckbox } from '@tabler/icons-react';
import FeaturesGrid from '@/components/ui/features-grid';
import GlobalJobsSection from '@/components/GlobalJobsSection';
import BackButton from '@/components/BackButton';
import { PointerHighlight } from '@/components/ui/pointer-highlight';
import { Meteors } from '@/components/ui/meteors';
import { Spotlight } from '@/components/ui/spotlight-new';
import { useThemeColor } from '@/hooks/use-theme-color';

const InstantApply: React.FC = () => {
  useThemeColor('#0e0f2d');
  const [activeTab, setActiveTab] = useState('apply');

  const tabContent = useMemo(() => ({
    apply: [
      {
        title: "One-Tap Application",
        description: "Apply to apprenticeships instantly with a single tap. No repetitive forms or lengthy applications required.",
        icon: <IconClick className="w-8 h-8" />,
      },
      {
        title: "Smart Autofill",
        description: "Your profile automatically fills application fields, saving you hours of manual data entry.",
        icon: <IconRocket className="w-8 h-8" />,
      },
      {
        title: "Secure & Private",
        description: "Your data is encrypted and only shared with companies you choose to apply to.",
        icon: <IconShieldCheck className="w-8 h-8" />,
      },
    ],
    search: [
      {
        title: "Advanced Filters",
        description: "Filter apprenticeships by location, field, company size, and training options.",
        icon: <IconFilter className="w-8 h-8" />,
      },
      {
        title: "Smart Recommendations",
        description: "AI-powered apprenticeship suggestions based on your skills, interests, and career goals.",
        icon: <IconSearch className="w-8 h-8" />,
      },
      {
        title: "Company Insights",
        description: "Get detailed information about company culture, training programs, and apprentice reviews.",
        icon: <IconBriefcase className="w-8 h-8" />,
      },
    ],
    track: [
      {
        title: "Real-Time Updates",
        description: "Get instant notifications when companies view your application or respond to your profile.",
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
  }), []);

  return (
    <div className="min-h-screen flex flex-col relative font-rational overflow-x-hidden" style={{ backgroundColor: '#0e0f2d' }}>
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <Spotlight />
      </div>
      <BackButton variant="light" />

      <div className="w-full max-w-6xl mx-auto flex-1 flex items-center justify-center pt-24 sm:pt-32 md:pt-40 pb-12 sm:pb-20 px-3 sm:px-4">
        <div 
          className="rounded-2xl sm:rounded-[2.5rem] md:rounded-[3rem] p-2 sm:p-3 md:p-4 w-full"
          style={{ 
            backgroundColor: '#18193b',
          }}
        >
          <div 
            className="rounded-xl sm:rounded-[2rem] md:rounded-[2.5rem] relative overflow-hidden"
            style={{ 
              backgroundColor: '#0d0e21',
            }}
          >
            {/* Tabs - Now inside the outline */}
            <div 
              className="flex gap-2 sm:gap-4 md:gap-8 px-4 sm:px-6 md:px-8 pt-4 sm:pt-6 md:pt-8 pb-3 sm:pb-5"
              style={{ backgroundColor: '#0d0e21' }}
            >
              {['Apply', 'Search', 'Track'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab.toLowerCase())}
                  className={`text-sm sm:text-base font-semibold transition-colors font-rational px-2 sm:px-3 py-1.5 sm:py-2 relative ${
                    activeTab === tab.toLowerCase() 
                      ? 'text-white' 
                      : 'text-gray-500 hover:text-gray-400'
                  }`}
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
            <div className="px-4 sm:px-6 md:px-10 pt-8 sm:pt-12 md:pt-20 mb-6 sm:mb-8 md:mb-12 relative overflow-hidden rounded-xl sm:rounded-[2rem] md:rounded-[2.5rem]">
              <div className="absolute inset-0 overflow-hidden rounded-xl sm:rounded-[2rem] md:rounded-[2.5rem]">
                <Meteors number={40} />
              </div>
              <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 leading-tight tracking-tight relative z-10 font-rational">
                Instant apprenticeship<br />
                <PointerHighlight rectangleClassName="border-white/50" pointerClassName="text-white">
                  <span>applications</span>
                </PointerHighlight> are here
              </h1>
              <p className="text-gray-400 text-base sm:text-lg relative z-10 font-rational">
                Apply to any apprenticeship, hassle-free
              </p>
            </div>

            {/* Features Grid */}
            <div className="transition-opacity duration-200">
              <FeaturesGrid features={tabContent[activeTab as keyof typeof tabContent]} />
            </div>
          </div>
        </div>
      </div>

      {/* Globe Section */}
      <GlobalJobsSection />
    </div>
  );
};

export default InstantApply;
