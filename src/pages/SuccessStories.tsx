import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { AnimatedTestimonials } from '@/components/ui/animated-testimonials';

const SuccessStories: React.FC = () => {
  const navigate = useNavigate();
  
  const testimonials = [
    {
      quote:
        "Found my dream job in just 3 days! The AI matching was incredibly accurate and connected me with opportunities I didn't even know existed.",
      name: "Sarah Chen",
      designation: "Software Engineer at Tech Startup Inc.",
      src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      quote:
        "JobMatch connected me with opportunities I didn't even know existed. The platform's flexibility and AI-powered matching is a complete game changer!",
      name: "Michael Rodriguez",
      designation: "Data Scientist at DataCorp",
      src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      quote:
        "The swipe interface made job hunting actually fun. I landed an amazing role that perfectly matches my skills and career goals.",
      name: "Emily Thompson",
      designation: "Product Designer at Innovate Inc.",
      src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      quote:
        "Outstanding platform with robust features. The personalized job recommendations saved me countless hours of searching.",
      name: "James Kim",
      designation: "Engineering Lead at DataPro",
      src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      quote:
        "The match quality has been phenomenal for my career growth. Highly recommend to anyone looking to advance their professional journey.",
      name: "Lisa Anderson",
      designation: "Marketing Manager at FutureNet",
      src: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
  ];
  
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
      <section className="pt-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-black">Success Stories</h2>
          <p className="text-center text-gray-600 mb-8 max-w-2xl mx-auto">
            Real stories from professionals who found their perfect match with JobMatch
          </p>
        </div>
        <AnimatedTestimonials testimonials={testimonials} autoplay={true} />
      </section>
    </div>
  );
};

export default SuccessStories;
