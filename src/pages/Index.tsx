import React from 'react';
import Hero from '@/components/Hero';
import { AnimatedTestimonials } from '@/components/ui/animated-testimonials';
import ProductsSection from '@/components/ProductsSection';
import InnovationSection from '@/components/InnovationSection';
import GovernanceSection from '@/components/GovernanceSection';
import Features from '@/components/Features';
import WaitlistSection from '@/components/WaitlistSection';

const Index = () => {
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
    <div className="min-h-screen bg-cow-pink font-rational">
      <Hero />
      
      {/* Success Stories Section */}
      <section className="pt-20 overflow-x-hidden bg-[#f5e6e8]">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-black">Success Stories</h2>
          <p className="text-center text-gray-600 mb-8 max-w-2xl mx-auto">
            Real stories from professionals who found their perfect match with JobMatch
          </p>
        </div>
        <div className="overflow-x-hidden">
          <AnimatedTestimonials testimonials={testimonials} autoplay={true} />
        </div>
      </section>

      <ProductsSection />
      <InnovationSection />
      <GovernanceSection />
      <Features />
      <WaitlistSection />
    </div>
  );
};

export default Index;
