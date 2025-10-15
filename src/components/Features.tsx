import { IphoneMockup } from "@/components/ui/iphone-mockup";
import { SwipableJobCards } from "./SwipableJobCards";
import { TextHoverEffect } from "@/components/ui/text-hover-effect";
import React, { useState } from 'react';

// --- SVG Icon Components ---
const BriefcaseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-white">
    <path d="M12.378 1.602a.75.75 0 00-.756 0L3 6.632l9 5.25 9-5.25-8.622-5.03zM21.75 7.93l-9 5.25v9l8.628-5.032a.75.75 0 00.372-.648V7.93zM11.25 22.18v-9l-9-5.25v8.57a.75.75 0 00.372.648l8.628 5.032z" />
  </svg>
);

const CalendarDaysIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-white">
    <path fillRule="evenodd" d="M6.75 2.25A.75.75 0 017.5 3v1.5h9V3A.75.75 0 0118 2.25s.75 0 .75.75v1.5a.75.75 0 01-.75.75H7.5A.75.75 0 016.75 6V3.75A.75.75 0 016.75 2.25zM4.125 7.5h15.75a.375.375 0 01.375.375v11.25a.375.375 0 01-.375.375H4.125a.375.375 0 01-.375-.375V7.875A.375.375 0 014.125 7.5z" clipRule="evenodd" />
  </svg>
);

const DocumentTextIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-white">
    <path fillRule="evenodd" d="M5.625 1.5c-1.036 0-1.875.84-1.875 1.875v17.25c0 1.035.84 1.875 1.875 1.875h12.75c1.035 0 1.875-.84 1.875-1.875V12.75A3.75 3.75 0 0016.5 9h-1.875a.375.375 0 01-.375-.375V6.75A3.75 3.75 0 009 3H5.625zM12.75 3.161c.263 0 .514.05.742.144l4.338 2.169a.75.75 0 01.258.258l2.17 4.338c.093.188.143.39.143.599v5.823a1.875 1.875 0 01-1.875 1.875H5.625a.375.375 0 01-.375-.375V3.375c0-.207.168-.375.375-.375h7.125c.163 0 .323.017.476.05v-.044z" clipRule="evenodd" />
  </svg>
);

const FontMonoHeader = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <h2 className={`font-mono text-3xl sm:text-4xl font-bold tracking-tight ${className}`} style={{ fontFamily: "'Roboto Mono', monospace" }}>
    {children}
  </h2>
);

const Features = () => {
  const [showStatusModal, setShowStatusModal] = useState(false);

  return (
    <section className="bg-cow-pink text-gray-900 py-20 sm:py-28 pb-96 overflow-hidden relative" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Curved footer cave-in with DREAM text */}
      <div className="absolute bottom-0 left-0 right-0 h-80 bg-black z-0 flex items-center justify-center pt-20" style={{
        borderTopLeftRadius: '120px',
        borderTopRightRadius: '120px'
      }}>
        <div className="h-full w-full max-w-6xl flex items-center justify-center">
          <TextHoverEffect text="DREAM" />
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 sm:mb-24">
          <p className="font-semibold text-sm text-green-600 tracking-widest uppercase">FEATURES</p>
          <FontMonoHeader className="mt-4">Powerful Features</FontMonoHeader>
        </div>
        <div className="flex flex-col gap-20 sm:gap-28">
          {/* Feature 1: Smart Job Matching */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="flex justify-center lg:justify-start">
              <IphoneMockup><SwipableJobCards /></IphoneMockup>
            </div>
            <div className="text-center lg:text-left">
              <FontMonoHeader>Smart Job Matching</FontMonoHeader>
              <p className="mt-4 text-lg text-stone-600">Our AI analyzes your skills, experience, and preferences to show you the most relevant job opportunities with match percentages.</p>
              <a href="#" className="mt-8 inline-block bg-black text-white font-bold px-8 py-3 rounded-md hover:bg-stone-800 transition-colors">Get Started</a>
            </div>
          </div>

          {/* Feature 2: Instant Applications */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="text-center lg:text-right order-2 lg:order-1">
              <FontMonoHeader>Instant Applications</FontMonoHeader>
              <p className="mt-4 text-lg text-stone-600">When you match with a job, your tailored resume is automatically sent to the employer. No more manual applications or cover letters.</p>
              <a href="#" className="mt-8 inline-block bg-black text-white font-bold px-8 py-3 rounded-md hover:bg-stone-800 transition-colors">Get Started</a>
            </div>
            <div className="flex justify-center lg:justify-end order-1 lg:order-2">
              <IphoneMockup>
                <div className="w-full h-full bg-white flex flex-col items-center justify-center pt-8 pb-4 px-6 text-center" style={{ fontFamily: "'Figtree', sans-serif" }}>
                  <div className="w-24 h-24 border-4 border-green-500 rounded-full flex items-center justify-center mb-6">
                    <span className="text-5xl text-green-500">✓</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Application Sent!</h3>
                  <p className="text-stone-600 text-base mb-6">Your resume has been sent to<br/><strong className="font-semibold text-black">Tech Startup Inc.</strong></p>
                  <button onClick={() => setShowStatusModal(true)} className="w-full bg-green-500 text-white font-bold py-3 rounded-md hover:bg-green-600 transition-colors">View Status</button>
                  {showStatusModal && (
                    <div className="absolute inset-0 bg-white flex flex-col items-center justify-center p-6 text-center z-20">
                      <h3 className="text-2xl font-bold mb-3">Application Status</h3>
                      <p className="text-stone-600 text-base mb-6">Your application for <strong className="font-semibold text-black">Tech Startup Inc.</strong> is currently under review.</p>
                      <ul className="text-left space-y-2 text-sm w-full max-w-[200px]">
                        <li className="flex items-center gap-2"><span className="w-2.5 h-2.5 bg-green-500 rounded-full"></span>Submitted: <span className="text-stone-500">Just now</span></li>
                        <li className="flex items-center gap-2"><span className="w-2.5 h-2.5 bg-yellow-500 rounded-full"></span>Viewed by employer: <span className="text-stone-500">Pending</span></li>
                        <li className="flex items-center gap-2"><span className="w-2.5 h-2.5 bg-blue-500 rounded-full"></span>Interview scheduled: <span className="text-stone-500">Not yet</span></li>
                      </ul>
                      <button onClick={() => setShowStatusModal(false)} className="mt-8 w-full bg-black text-white font-bold py-3 rounded-md hover:bg-stone-800 transition-colors">Close</button>
                    </div>
                  )}
                </div>
              </IphoneMockup>
            </div>
          </div>

          {/* Feature 3: Real-time Notifications */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="flex justify-center lg:justify-start">
              <IphoneMockup>
                <div className="w-full h-full bg-white overflow-hidden" style={{ fontFamily: "'Figtree', sans-serif" }}>
                  <div className="pt-8 pb-4 px-4 bg-white/80 backdrop-blur-sm sticky top-0 border-b border-stone-200 z-10">
                    <h3 className="font-bold text-xl">Notifications</h3>
                  </div>
                  <div className="p-3 space-y-3">
                    <div className="bg-white p-3 rounded-lg flex gap-3 items-center border-2 border-stone-200">
                      <div className="w-8 h-8 bg-blue-500 rounded-lg flex-shrink-0 flex items-center justify-center"><BriefcaseIcon /></div>
                      <p className="font-semibold text-sm">New Job Match: <span className="font-normal text-stone-600">Google</span></p>
                    </div>
                    <div className="bg-white p-3 rounded-lg flex gap-3 items-center border-2 border-stone-200">
                      <div className="w-8 h-8 bg-green-500 rounded-lg flex-shrink-0 flex items-center justify-center"><CalendarDaysIcon /></div>
                      <p className="font-semibold text-sm">Interview Request: <span className="font-normal text-stone-600">Microsoft</span></p>
                    </div>
                    <div className="bg-white p-3 rounded-lg flex gap-3 items-center border-2 border-stone-200">
                      <div className="w-8 h-8 bg-yellow-500 rounded-lg flex-shrink-0 flex items-center justify-center"><DocumentTextIcon /></div>
                      <p className="font-semibold text-sm">Application Viewed: <span className="font-normal text-stone-600">Apple</span></p>
                    </div>
                  </div>
                </div>
              </IphoneMockup>
            </div>
            <div className="text-center lg:text-left">
              <FontMonoHeader>Real-time Notifications</FontMonoHeader>
              <p className="mt-4 text-lg text-stone-600">Stay updated with instant notifications about new job matches, application status updates, and interview requests.</p>
              <a href="#" className="mt-8 inline-block bg-black text-white font-bold px-8 py-3 rounded-md hover:bg-stone-800 transition-colors">Get Started</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
