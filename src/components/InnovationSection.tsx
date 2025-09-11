import React from 'react';
import { Button } from '@/components/ui/button';

const InnovationSection: React.FC = () => {
  return (
    <section className="py-20 px-6 bg-gray-50">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-cow-dark mb-8">Innovation in action</h2>
        
        <p className="text-xl text-gray-600 leading-relaxed mb-12">
          CoW DAO is famous for pioneering technology at the forefront of intents, MEV protection, and more.
        </p>
        
        <p className="text-lg text-gray-600 leading-relaxed mb-12">
          Whether you're a crypto beginner or an Ethereum OG, you can learn more about these important topics 
          in the CoW DAO Knowledge Base.
        </p>
        
        <Button className="bg-cow-blue text-white hover:bg-blue-600 px-8 py-4 rounded-xl font-semibold text-lg">
          Learn more
        </Button>
      </div>
    </section>
  );
};

export default InnovationSection;