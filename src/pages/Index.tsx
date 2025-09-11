import React from 'react';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import HowItWorks from '@/components/HowItWorks';
import DemoSection from '@/components/DemoSection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background font-rational">
      <Hero />
      <Features />
      <HowItWorks />
      <DemoSection />
      <Footer />
    </div>
  );
};

export default Index;
