import React from 'react';
import { useNavigate } from 'react-router-dom';
import BackButton from '@/components/BackButton';
import {
  DraggableCardBody,
  DraggableCardContainer,
} from "@/components/ui/draggable-card";
import profileResume from '@/assets/profile-resume.jpg';
import profilePhoto from '@/assets/profile-photo.jpg';
import profileSkills from '@/assets/profile-skills.jpg';
import profileExperience from '@/assets/profile-experience.jpg';
import profileAchievements from '@/assets/profile-achievements.jpg';

const ProfileBoost: React.FC = () => {
  const navigate = useNavigate();
  
  return (
    <div className="w-full min-h-screen bg-[#fae8d2] font-rational overflow-x-hidden">
      <BackButton variant="dark" />
      
      {/* Large Draggable Area Container */}
      <div style={{ minHeight: '200vh' }} className="relative w-full overflow-x-hidden">
        <DraggableCardContainer className="w-full h-full overflow-x-hidden">
        
        {/* Hero Section */}
        <section className="min-h-screen flex items-center px-6 md:px-12 py-20 relative z-10 pointer-events-none">
          <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div className="pointer-events-auto">
              <h2 className="text-[#da532a] text-xl font-semibold mb-4 pb-2 border-b-2 border-[#da532a] inline-block">
                Profile Boost
              </h2>
              <h1 className="text-5xl md:text-6xl font-bold mb-8 leading-tight text-[#da532a] mt-8">
                Stand out from<br />the crowd
              </h1>
              <p className="text-lg md:text-xl mb-10 text-[#da532a] max-w-xl leading-relaxed">
                Optimize your profile with AI-powered insights and recommendations to increase your match rate and land your dream job faster
              </p>
              <button 
                onClick={() => {
                  navigate('/');
                  setTimeout(() => {
                    const waitlistSection = document.getElementById('waitlist');
                    if (waitlistSection) {
                      waitlistSection.scrollIntoView({ behavior: 'smooth' });
                    }
                  }, 100);
                }}
                className="bg-[#da532a] text-[#fae8d2] rounded-xl px-6 py-3 font-semibold transition-all hover:opacity-90"
              >
                Get started
              </button>
            </div>
          </div>
        </section>

        {/* Instructional Text */}
        <div className="px-6 relative py-10 md:py-20 pointer-events-none">
          <p className="mx-auto max-w-2xl text-center text-xl md:text-3xl font-black text-[#da532a]/40 z-0">
            Explore AI-powered profile enhancements. Drag the cards to discover how we boost your visibility.
          </p>
        </div>

        {/* Draggable Cards - Positioned Absolutely */}
        {[
          {
            title: "AI Resume Optimizer",
            description: "Get your resume ATS-ready with keyword optimization",
            image: profileResume,
            className: "absolute top-[20vh] left-[15%] md:left-[20%] rotate-[-5deg]",
          },
          {
            title: "Professional Photo Guide",
            description: "Learn what makes a standout profile picture",
            image: profilePhoto,
            className: "absolute top-[35vh] left-[10%] md:left-[25%] rotate-[-7deg]",
          },
          {
            title: "Skills Showcase",
            description: "Highlight your technical and soft skills effectively",
            image: profileSkills,
            className: "absolute top-[15vh] left-[45%] md:left-[40%] rotate-[8deg]",
          },
          {
            title: "Experience Amplifier",
            description: "Make your work history stand out to recruiters",
            image: profileExperience,
            className: "absolute top-[30vh] right-[10%] md:left-[55%] rotate-[10deg]",
          },
          {
            title: "Achievement Tracker",
            description: "Quantify your impact with data-driven results",
            image: profileAchievements,
            className: "absolute top-[22vh] right-[20%] md:right-[35%] rotate-[2deg]",
          },
        ].map((item, index) => (
          <DraggableCardBody key={index} className={`${item.className} bg-white border border-[#da532a]/20 w-56 md:w-80`}>
            <img
              src={item.image}
              alt={item.title}
              className="pointer-events-none relative z-10 h-32 md:h-64 w-full object-cover rounded-lg mb-2 md:mb-4"
            />
            <h3 className="text-center text-base md:text-xl font-bold text-[#da532a] mb-1 md:mb-2">
              {item.title}
            </h3>
            <p className="text-center text-xs md:text-sm text-[#da532a]/70">
              {item.description}
            </p>
          </DraggableCardBody>
        ))}

        </DraggableCardContainer>
      </div>

      {/* How It Works Section */}
      <section className="py-20 px-6 relative z-20">
        <div className="max-w-7xl mx-auto">
          {/* Icon */}
          <div className="flex justify-center mb-8">
            <div className="w-20 h-20 bg-[#da532a] rounded-2xl flex items-center justify-center">
              <svg className="w-12 h-12 text-[#fae8d2]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z"/>
              </svg>
            </div>
          </div>

          {/* Headline */}
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-6 text-[#da532a]">
            Finally, AI-powered profile optimization built for job seekers
          </h2>
          
          {/* Subtitle */}
          <p className="text-center text-lg md:text-xl text-[#da532a]/80 mb-16 max-w-3xl mx-auto">
            JobMatch uses advanced AI to analyze and enhance your profile, ensuring you stand out to recruiters and match with better opportunities
          </p>

          {/* Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                number: "1.",
                title: "Upload Your Profile",
                description: "Share your current resume and profile information with our secure AI analyzer",
                icon: "upload"
              },
              {
                number: "2.",
                title: "AI Analysis",
                description: "Our algorithm scans for keywords, gaps, and optimization opportunities across 50+ data points",
                icon: "brain"
              },
              {
                number: "3.",
                title: "Get Recommendations",
                description: "Receive personalized suggestions to improve your profile score and increase match rate by up to 3x",
                icon: "target"
              },
              {
                number: "4.",
                title: "Track Your Success",
                description: "Monitor profile views, match rates, and recruiter engagement in real-time with detailed analytics",
                icon: "chart"
              }
            ].map((step, index) => (
              <div 
                key={index}
                className="rounded-3xl p-8 min-h-[400px] flex flex-col justify-between hover:scale-[1.02] transition-transform"
                style={{
                  background: 'linear-gradient(135deg, #fef3e8 0%, #fce8d5 100%)',
                  border: '1px solid rgba(218, 83, 42, 0.1)'
                }}
              >
                <div>
                  <div className="text-[#da532a] font-bold text-xl mb-4">{step.number}</div>
                  <h3 className="text-[#da532a] font-bold text-xl mb-3">{step.title}</h3>
                  <p className="text-[#da532a]/80 text-base leading-relaxed">{step.description}</p>
                </div>
                
                {/* Icon Illustration */}
                <div className="mt-8 flex justify-center items-center h-32">
                  {step.icon === "upload" && (
                    <div className="relative">
                      <div className="w-24 h-24 bg-[#da532a]/10 rounded-2xl flex items-center justify-center">
                        <svg className="w-16 h-16 text-[#da532a]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                        </svg>
                      </div>
                    </div>
                  )}
                  {step.icon === "brain" && (
                    <div className="relative">
                      <div className="w-24 h-24 bg-[#da532a]/10 rounded-full flex items-center justify-center">
                        <div className="w-20 h-20 bg-[#da532a]/20 rounded-full flex items-center justify-center">
                          <svg className="w-12 h-12 text-[#da532a]" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                          </svg>
                        </div>
                      </div>
                    </div>
                  )}
                  {step.icon === "target" && (
                    <div className="relative">
                      <div className="w-24 h-24 border-4 border-[#da532a]/20 rounded-full flex items-center justify-center">
                        <div className="w-16 h-16 border-4 border-[#da532a]/40 rounded-full flex items-center justify-center">
                          <div className="w-8 h-8 bg-[#da532a] rounded-full"></div>
                        </div>
                      </div>
                    </div>
                  )}
                  {step.icon === "chart" && (
                    <div className="flex items-end justify-center gap-2 h-24">
                      <div className="w-8 h-12 bg-[#da532a]/30 rounded-t"></div>
                      <div className="w-8 h-20 bg-[#da532a]/50 rounded-t"></div>
                      <div className="w-8 h-24 bg-[#da532a] rounded-t"></div>
                      <div className="w-8 h-16 bg-[#da532a]/70 rounded-t"></div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProfileBoost;
