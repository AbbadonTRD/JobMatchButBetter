import React from 'react';
import Hero from '@/components/Hero';
import ProductsSection from '@/components/ProductsSection';
import InstantApplySection from '@/components/InstantApplySection';
import InnovationSection from '@/components/InnovationSection';
import GovernanceSection from '@/components/GovernanceSection';
import Features from '@/components/Features';

const Index = () => {
  return (
    <div className="min-h-screen bg-cow-pink font-rational">
      <Hero />
      <ProductsSection />
      <InstantApplySection />
      <InnovationSection />
      <GovernanceSection />
      <Features />
    </div>
  );
};

export default Index;
