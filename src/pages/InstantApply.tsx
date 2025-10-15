import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import FeaturesGrid from '@/components/ui/features-grid';

const InstantApply: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('apply');

  return (
    <div className="min-h-screen py-12 px-4" style={{ backgroundColor: '#0e0f2d' }}>
      {/* Back button */}
      <div className="max-w-6xl mx-auto mb-8">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-white/70 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="text-sm font-medium">Back to Home</span>
        </button>
      </div>

      <div className="w-full max-w-6xl mx-auto">
        <div 
          className="rounded-[2.5rem] p-3"
          style={{ 
            backgroundColor: '#18193b',
          }}
        >
          <div 
            className="rounded-[2rem] p-10"
            style={{ 
              backgroundColor: '#0d0e21',
            }}
          >
            {/* Tabs */}
            <div className="flex gap-10 mb-12 pb-6 border-b border-white/10">
              {['Apply', 'Search', 'Track'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab.toLowerCase())}
                  className={`text-base font-semibold transition-colors ${
                    activeTab === tab.toLowerCase() 
                      ? 'text-white' 
                      : 'text-gray-500 hover:text-gray-400'
                  }`}
                  style={{ fontFamily: 'Rational, sans-serif' }}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Content */}
            <div className="mb-12">
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight tracking-tight" style={{ fontFamily: 'Rational, sans-serif' }}>
                Instant job<br />applications are here
              </h1>
              <p className="text-gray-400 text-lg" style={{ fontFamily: 'Rational, sans-serif' }}>
                Apply to any job, hassle-free
              </p>
            </div>

            {/* Features Grid */}
            <FeaturesGrid />
          </div>
        </div>
      </div>
    </div>
  );
};

export default InstantApply;
