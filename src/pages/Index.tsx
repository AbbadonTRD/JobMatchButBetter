import React from 'react';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import ProductsSection from '@/components/ProductsSection';
import InnovationSection from '@/components/InnovationSection';
import GovernanceSection from '@/components/GovernanceSection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-cow-pink font-rational">
      <Navigation />
      <Hero />
      <ProductsSection />
      <InnovationSection />
      <GovernanceSection />
      <Footer />
    </div>
  );
};

export default Index;
