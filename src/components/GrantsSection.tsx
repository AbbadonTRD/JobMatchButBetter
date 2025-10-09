import React from 'react';
import { Button } from '@/components/ui/button';

const GrantsSection: React.FC = () => {
  return (
    <section className="py-20 px-6 pb-32 relative overflow-hidden">
      {/* Curved footer cave-in */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-cow-dark" style={{
        borderTopLeftRadius: '120px',
        borderTopRightRadius: '120px'
      }}></div>
      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Icon placeholder */}
        <div className="w-20 h-20 mx-auto mb-8 bg-cow-dark rounded-2xl flex items-center justify-center">
          <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>

        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-cow-dark mb-6">
          Grants
        </h2>
        
        <p className="text-lg md:text-xl text-cow-dark/80 mb-8 max-w-2xl mx-auto leading-relaxed">
          The CoW DAO Grants Program funds mission-aligned projects and people working on MEV protection, trading innovation, and ecosystem development.
        </p>

        <Button className="bg-cow-dark text-white hover:bg-cow-dark/90 px-8 py-6 text-lg rounded-xl font-semibold">
          Explore grants
        </Button>
      </div>
    </section>
  );
};

export default GrantsSection;
