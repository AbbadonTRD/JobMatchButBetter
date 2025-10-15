import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Briefcase, Code, Palette, TrendingUp, Users, Zap, ArrowLeft } from 'lucide-react';

const InstantApply: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('apply');

  const jobCategories = [
    { icon: Code, label: 'Engineering' },
    { icon: Palette, label: 'Design' },
    { icon: TrendingUp, label: 'Marketing' },
    { icon: Users, label: 'Sales' },
    { icon: Briefcase, label: 'Product' },
    { icon: Zap, label: 'Operations' },
  ];

  return (
    <div className="min-h-screen py-12 px-4" style={{ backgroundColor: 'hsl(var(--apply-bg))' }}>
      {/* Back button */}
      <div className="max-w-4xl mx-auto mb-8">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-white hover:text-gray-300 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Home</span>
        </button>
      </div>

      <div className="max-w-4xl mx-auto">
        <div 
          className="rounded-3xl p-8 md:p-12"
          style={{ 
            backgroundColor: 'hsl(var(--apply-card-bg))',
            border: '2px solid hsl(var(--apply-card-border))'
          }}
        >
          {/* Tabs */}
          <div className="flex gap-6 mb-8 pb-6 border-b" style={{ borderColor: 'hsl(var(--apply-card-border))' }}>
            {['Apply', 'Search', 'Match'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab.toLowerCase())}
                className={`text-lg font-semibold transition-colors ${
                  activeTab === tab.toLowerCase() 
                    ? 'text-white' 
                    : 'text-gray-400 hover:text-gray-300'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Left side - Text content */}
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Instant job applications
              </h2>
              <p className="text-gray-300 text-lg mb-8">
                Apply to your dream job with one tap, hassle-free
              </p>
              
              <Button 
                className="w-full text-lg font-semibold py-6 rounded-2xl transition-all hover:scale-105"
                style={{ 
                  backgroundColor: 'hsl(var(--apply-button))',
                  color: 'hsl(var(--apply-bg))'
                }}
              >
                Apply now
              </Button>
            </div>

            {/* Right side - Job category icons */}
            <div className="grid grid-cols-3 gap-4">
              {jobCategories.map((category, index) => {
                const Icon = category.icon;
                const colors = [
                  'bg-blue-500',
                  'bg-red-500', 
                  'bg-purple-500',
                  'bg-cyan-500',
                  'bg-green-500',
                  'bg-indigo-500'
                ];
                
                return (
                  <div
                    key={index}
                    className={`${colors[index]} rounded-2xl p-6 flex items-center justify-center aspect-square transition-transform hover:scale-110`}
                  >
                    <Icon className="w-10 h-10 text-white" strokeWidth={2.5} />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InstantApply;
