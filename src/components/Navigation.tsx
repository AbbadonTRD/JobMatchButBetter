import React from 'react';
import { Button } from '@/components/ui/button';

const Navigation: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-cow-dark text-white px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-4">
          <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
            <span className="text-cow-dark font-bold text-sm">🐄</span>
          </div>
          <span className="text-xl font-bold">CoW DAO</span>
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center space-x-8">
          <div className="relative group">
            <button className="flex items-center space-x-1 text-white hover:text-gray-300 transition-colors">
              <span>About</span>
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
          
          <div className="relative group">
            <button className="flex items-center space-x-1 text-white hover:text-gray-300 transition-colors">
              <span>Products</span>
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
          
          <div className="relative group">
            <button className="flex items-center space-x-1 text-white hover:text-gray-300 transition-colors">
              <span>Learn</span>
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex items-center space-x-4">
          <Button 
            className="bg-cow-green text-white hover:bg-green-700 transition-all"
            size="sm"
          >
            LP on CoW AMM →
          </Button>
          <Button 
            className="bg-cow-blue text-white hover:bg-blue-600 transition-all"
            size="sm"
          >
            Trade on CoW Swap →
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;