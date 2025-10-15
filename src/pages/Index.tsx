import React from 'react';
import Hero from '@/components/Hero';
import ProductsSection from '@/components/ProductsSection';
import InnovationSection from '@/components/InnovationSection';
import GovernanceSection from '@/components/GovernanceSection';
import Features from '@/components/Features';
import WaitlistSection from '@/components/WaitlistSection';

const Index = () => {
  return (
    <div className="min-h-screen bg-cow-pink font-rational">
      <Hero />
      <ProductsSection />
      <InnovationSection />
      <GovernanceSection />
      <Features />
      <WaitlistSection />
    </div>
  );
};

export default Index;
