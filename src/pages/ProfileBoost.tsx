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
    <div className="min-h-screen bg-[#fae8d2] font-rational">
      <BackButton variant="dark" />
      
      {/* Hero Section */}
      <section className="min-h-screen flex items-center px-6 md:px-12 py-20">
        <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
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
              onClick={() => navigate('/instant-apply')}
              className="bg-[#da532a] text-[#fae8d2] rounded-xl px-6 py-3 font-semibold transition-all hover:opacity-90"
            >
              Get started
            </button>
          </div>
        </div>
      </section>

      {/* Draggable Cards Section */}
      <section className="py-20 px-6">
        <DraggableCardContainer className="relative flex min-h-screen w-full items-center justify-center overflow-clip bg-[#fae8d2]">
          <p className="absolute top-1/2 mx-auto max-w-2xl -translate-y-3/4 text-center text-2xl font-black text-[#da532a]/40 md:text-4xl">
            Explore AI-powered profile enhancements. Drag the cards to discover how we boost your visibility.
          </p>
          {[
            {
              title: "AI Resume Optimizer",
              description: "Get your resume ATS-ready with keyword optimization",
              image: profileResume,
              className: "absolute top-10 left-[20%] rotate-[-5deg]",
            },
            {
              title: "Professional Photo Guide",
              description: "Learn what makes a standout profile picture",
              image: profilePhoto,
              className: "absolute top-40 left-[25%] rotate-[-7deg]",
            },
            {
              title: "Skills Showcase",
              description: "Highlight your technical and soft skills effectively",
              image: profileSkills,
              className: "absolute top-5 left-[40%] rotate-[8deg]",
            },
            {
              title: "Experience Amplifier",
              description: "Make your work history stand out to recruiters",
              image: profileExperience,
              className: "absolute top-32 left-[55%] rotate-[10deg]",
            },
            {
              title: "Achievement Tracker",
              description: "Quantify your impact with data-driven results",
              image: profileAchievements,
              className: "absolute top-20 right-[35%] rotate-[2deg]",
            },
          ].map((item, index) => (
            <DraggableCardBody key={index} className={`${item.className} bg-white border-2 border-[#da532a]/20`}>
              <img
                src={item.image}
                alt={item.title}
                className="pointer-events-none relative z-10 h-64 w-full object-cover rounded-lg mb-4"
              />
              <h3 className="text-center text-xl font-bold text-[#da532a] mb-2">
                {item.title}
              </h3>
              <p className="text-center text-sm text-[#da532a]/70">
                {item.description}
              </p>
            </DraggableCardBody>
          ))}
        </DraggableCardContainer>
      </section>
    </div>
  );
};

export default ProfileBoost;
