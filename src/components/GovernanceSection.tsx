import React from 'react';
import { Button } from '@/components/ui/button';

const GovernanceSection: React.FC = () => {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-cow-dark mb-8 text-center">Governance</h2>
        
        <p className="text-lg text-gray-600 leading-relaxed mb-12 text-center">
          Anyone can join CoW DAO by holding{' '}
          <a href="#" className="text-cow-blue underline">COW tokens</a>. 
          Tokenholders contribute to CoW DAO's mission by participating in "CoWmunity" discussions on Discord, 
          by adding proposals to the CoW DAO Forum, and by voting on governance actions in Snapshot.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
          <Button className="bg-purple-600 text-white hover:bg-purple-700 px-6 py-3 rounded-xl font-semibold">
            Discord
          </Button>
          <Button className="bg-cow-green text-white hover:bg-green-700 px-6 py-3 rounded-xl font-semibold">
            Forum
          </Button>
          <Button className="bg-cow-orange text-white hover:opacity-90 px-6 py-3 rounded-xl font-semibold">
            Snapshot
          </Button>
        </div>
      </div>
    </section>
  );
};

export default GovernanceSection;