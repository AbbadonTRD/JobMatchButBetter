import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const InstantApply: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('apply');

  return (
    <div className="min-h-screen py-12 px-4 flex items-center justify-center" style={{ backgroundColor: '#0e0f2d' }}>
      {/* Back button */}
      <div className="absolute top-8 left-8">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-white/70 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="text-sm">Back to Home</span>
        </button>
      </div>

      <div className="w-full max-w-2xl mx-auto">
        <div 
          className="rounded-[2rem] p-1"
          style={{ 
            backgroundColor: '#18193b',
          }}
        >
          <div 
            className="rounded-[1.8rem] p-8"
            style={{ 
              backgroundColor: '#0d0e21',
            }}
          >
            {/* Tabs */}
            <div className="flex gap-8 mb-12">
              {['Apply', 'Search', 'Track'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab.toLowerCase())}
                  className={`text-base font-medium transition-colors pb-1 ${
                    activeTab === tab.toLowerCase() 
                      ? 'text-white border-b-2 border-white' 
                      : 'text-gray-500 hover:text-gray-400'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Content */}
            <div className="mb-8">
              <h1 className="text-5xl font-bold text-white mb-6 leading-tight">
                Instant job<br />applications are here
              </h1>
              <p className="text-gray-400 text-lg">
                Apply to any job, hassle-free
              </p>
            </div>

            {/* Button */}
            <button 
              className="w-full py-4 rounded-2xl text-lg font-semibold transition-all hover:opacity-90"
              style={{ 
                backgroundColor: '#99e6ff',
                color: '#0e0f2d'
              }}
            >
              Apply now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InstantApply;
