import React from 'react';
import { TextHoverEffect } from '@/components/ui/text-hover-effect';

const Footer: React.FC = () => {
  return (
    <footer className="bg-cow-dark text-white py-16 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Dream Text Hover Effect */}
        <div className="h-[20rem] flex items-center justify-center mb-12">
          <TextHoverEffect text="DREAM" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-2xl">
                🐄
              </div>
              <h3 className="text-2xl font-bold">CoW DAO</h3>
            </div>
            <p className="text-lg leading-relaxed mb-6 text-gray-300">
              Building the most user-protective products in DeFi so you can do more with less worry.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-cow-purple rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 hover:-translate-y-1 hover:shadow-lg" style={{ transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)' }}>
                📧
              </a>
              <a href="#" className="w-10 h-10 bg-cow-blue rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 hover:-translate-y-1 hover:shadow-lg" style={{ transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)' }}>
                🐦
              </a>
              <a href="#" className="w-10 h-10 bg-cow-green rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 hover:-translate-y-1 hover:shadow-lg" style={{ transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)' }}>
                💼
              </a>
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-xl font-semibold mb-6">Products</h4>
            <ul className="space-y-3 text-gray-300">
              <li><a href="#" className="transition-all duration-200 hover:text-cow-purple hover:translate-x-1 inline-block" style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}>CoW Swap</a></li>
              <li><a href="#" className="transition-all duration-200 hover:text-cow-blue hover:translate-x-1 inline-block" style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}>CoW Protocol</a></li>
              <li><a href="#" className="transition-all duration-200 hover:text-cow-green hover:translate-x-1 inline-block" style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}>CoW AMM</a></li>
              <li><a href="#" className="transition-all duration-200 hover:text-cow-orange hover:translate-x-1 inline-block" style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}>MEV Blocker</a></li>
            </ul>
          </div>

          {/* Community */}
          <div>
            <h4 className="text-xl font-semibold mb-6">Community</h4>
            <ul className="space-y-3 text-gray-300">
              <li><a href="#" className="transition-all duration-200 hover:text-cow-purple hover:translate-x-1 inline-block" style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}>Discord</a></li>
              <li><a href="#" className="transition-all duration-200 hover:text-cow-blue hover:translate-x-1 inline-block" style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}>Forum</a></li>
              <li><a href="#" className="transition-all duration-200 hover:text-cow-green hover:translate-x-1 inline-block" style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}>Snapshot</a></li>
              <li><a href="#" className="transition-all duration-200 hover:text-cow-orange hover:translate-x-1 inline-block" style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}>Learn</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-lg mb-4 md:mb-0 text-gray-300">
            © 2024 CoW DAO. All rights reserved.
          </p>
          <div className="flex items-center space-x-6">
            <span className="text-sm text-gray-400">Built by the CoWmunity</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;