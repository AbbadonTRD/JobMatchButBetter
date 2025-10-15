import React from 'react';

interface IphoneMockupProps {
  children: React.ReactNode;
}

export const IphoneMockup: React.FC<IphoneMockupProps> = ({ children }) => {
  return (
    <div className="relative mx-auto border-gray-800 bg-gray-800 border-[14px] rounded-[2.5rem] h-[600px] w-[280px] shadow-xl">
      {/* Notch */}
      <div className="w-[124px] h-[22px] bg-gray-800 top-0 rounded-b-[1rem] left-1/2 -translate-x-1/2 absolute"></div>
      
      {/* Volume buttons */}
      <div className="h-[32px] w-[3px] bg-gray-800 absolute -left-[17px] top-[72px] rounded-l-lg"></div>
      <div className="h-[46px] w-[3px] bg-gray-800 absolute -left-[17px] top-[124px] rounded-l-lg"></div>
      <div className="h-[46px] w-[3px] bg-gray-800 absolute -left-[17px] top-[178px] rounded-l-lg"></div>
      
      {/* Power button */}
      <div className="h-[64px] w-[3px] bg-gray-800 absolute -right-[17px] top-[142px] rounded-r-lg"></div>
      
      {/* The inner screen where your app content goes - no home indicator here */}
      <div className="relative rounded-[2rem] overflow-hidden w-[252px] h-[572px] bg-white">
        {children}
      </div>
    </div>
  );
};
