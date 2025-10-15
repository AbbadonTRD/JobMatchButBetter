import React from 'react';
import { useNavigate } from 'react-router-dom';
import BackButton from '@/components/BackButton';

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
              className="bg-[#da532a] hover:opacity-90 text-[#fae8d2] rounded-full px-10 py-4 text-lg font-semibold transition-all"
            >
              Get started
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProfileBoost;
