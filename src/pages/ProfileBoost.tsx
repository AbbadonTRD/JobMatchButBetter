import React from 'react';
import { useNavigate } from 'react-router-dom';
import BackButton from '@/components/BackButton';
import {
  DraggableCardBody,
  DraggableCardContainer,
} from "@/components/ui/draggable-card";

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
        <DraggableCardContainer className="relative flex min-h-screen w-full items-center justify-center overflow-clip">
          <p className="absolute top-1/2 mx-auto max-w-sm -translate-y-3/4 text-center text-2xl font-black text-[#da532a]/40 md:text-4xl">
            Drag and explore your profile enhancements
          </p>
          {[
            {
              title: "Skills Highlight",
              image: "https://images.unsplash.com/photo-1732310216648-603c0255c000?q=80&w=3540&auto=format&fit=crop",
              className: "absolute top-10 left-[20%] rotate-[-5deg]",
            },
            {
              title: "Experience Boost",
              image: "https://images.unsplash.com/photo-1697909623564-3dae17f6c20b?q=80&w=2667&auto=format&fit=crop",
              className: "absolute top-40 left-[25%] rotate-[-7deg]",
            },
            {
              title: "Resume Tips",
              image: "https://images.unsplash.com/photo-1501854140801-50d01698950b?q=80&w=2600&auto=format&fit=crop",
              className: "absolute top-5 left-[40%] rotate-[8deg]",
            },
            {
              title: "Profile Photo",
              image: "https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?q=80&w=3648&auto=format&fit=crop",
              className: "absolute top-32 left-[55%] rotate-[10deg]",
            },
            {
              title: "Achievements",
              image: "https://images.unsplash.com/photo-1421789665209-c9b2a435e3dc?q=80&w=3542&auto=format&fit=crop",
              className: "absolute top-20 right-[35%] rotate-[2deg]",
            },
          ].map((item, index) => (
            <DraggableCardBody key={index} className={item.className}>
              <img
                src={item.image}
                alt={item.title}
                className="pointer-events-none relative z-10 h-80 w-80 object-cover rounded-lg"
              />
              <h3 className="mt-4 text-center text-2xl font-bold text-[#da532a]">
                {item.title}
              </h3>
            </DraggableCardBody>
          ))}
        </DraggableCardContainer>
      </section>
    </div>
  );
};

export default ProfileBoost;
