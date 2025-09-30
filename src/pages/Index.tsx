import React from 'react';
import Hero from '@/components/Hero';
import ProductsSection from '@/components/ProductsSection';
import InnovationSection from '@/components/InnovationSection';
import GovernanceSection from '@/components/GovernanceSection';
import GrantsSection from '@/components/GrantsSection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-cow-pink font-rational">
      <Hero />
      <ProductsSection />
      <InnovationSection />
      <GovernanceSection />
      <GrantsSection />
      <Footer />
    </div>
  );
};

export default Index;
