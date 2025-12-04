import React from 'react';
import { Button } from '@/components/ui/button';

const Navigation: React.FC = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const navHeight = 80; // Account for fixed nav height
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - navHeight,
        behavior: 'smooth',
      });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-cow-dark text-white px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center space-x-4 cursor-pointer"
        >
          <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
            <span className="text-cow-dark font-bold text-sm">🐄</span>
          </div>
          <span className="text-xl font-bold">CoW DAO</span>
        </button>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center space-x-8">
          <button 
            onClick={() => scrollToSection('team')}
            className="text-white transition-all duration-300 hover:text-gray-300 hover:translate-y-[-1px]"
            style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
          >
            Team
          </button>
          
          <button 
            onClick={() => scrollToSection('products')}
            className="text-white transition-all duration-300 hover:text-gray-300 hover:translate-y-[-1px]"
            style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
          >
            Products
          </button>
          
          <button 
            onClick={() => scrollToSection('features')}
            className="text-white transition-all duration-300 hover:text-gray-300 hover:translate-y-[-1px]"
            style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
          >
            Features
          </button>

          <button 
            onClick={() => scrollToSection('waitlist')}
            className="text-white transition-all duration-300 hover:text-gray-300 hover:translate-y-[-1px]"
            style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
          >
            Waitlist
          </button>
        </div>

        {/* CTA Button */}
        <div className="flex items-center space-x-4">
          <Button 
            onClick={() => scrollToSection('waitlist')}
            className="bg-cow-green text-white transition-all duration-300 hover:bg-green-700 hover:scale-105 hover:-translate-y-0.5"
            style={{ transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)' }}
            size="sm"
          >
            Join Waitlist →
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;