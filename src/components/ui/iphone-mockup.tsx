import React from 'react';

interface IphoneMockupProps {
  children: React.ReactNode;
}

export const IphoneMockup: React.FC<IphoneMockupProps> = ({ children }) => {
  return (
    <div className="relative mx-auto" style={{ width: '320px', height: '650px' }}>
      {/* Phone Frame */}
      <div className="absolute inset-0 bg-gray-900 rounded-[3rem] shadow-2xl p-3">
        {/* Phone Screen */}
        <div className="relative w-full h-full bg-white rounded-[2.5rem] overflow-hidden">
          {/* Notch */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-gray-900 rounded-b-3xl z-50"></div>
          
          {/* Content */}
          <div className="w-full h-full">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};
