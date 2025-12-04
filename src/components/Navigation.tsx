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
            <button 
              className="flex items-center space-x-1 text-white transition-all duration-300 hover:text-gray-300 hover:translate-y-[-1px]"
              style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
            >
              <span>About</span>
              <svg className="w-4 h-4 transition-transform duration-300 group-hover:rotate-180" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
          
          <div className="relative group">
            <button 
              className="flex items-center space-x-1 text-white transition-all duration-300 hover:text-gray-300 hover:translate-y-[-1px]"
              style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
            >
              <span>Products</span>
              <svg className="w-4 h-4 transition-transform duration-300 group-hover:rotate-180" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
          
          <div className="relative group">
            <button 
              className="flex items-center space-x-1 text-white transition-all duration-300 hover:text-gray-300 hover:translate-y-[-1px]"
              style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
            >
              <span>Learn</span>
              <svg className="w-4 h-4 transition-transform duration-300 group-hover:rotate-180" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex items-center space-x-4">
          <Button 
            className="bg-cow-green text-white transition-all duration-300 hover:bg-green-700 hover:scale-105 hover:-translate-y-0.5"
            style={{ transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)' }}
            size="sm"
          >
            LP on CoW AMM →
          </Button>
          <Button 
            className="bg-cow-blue text-white transition-all duration-300 hover:bg-blue-600 hover:scale-105 hover:-translate-y-0.5"
            style={{ transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)' }}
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