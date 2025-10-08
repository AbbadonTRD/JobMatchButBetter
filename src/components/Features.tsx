import React from 'react';
import { IphoneMockup } from "@/components/ui/iphone-mockup";

const Features = () => {
  const FontMonoHeader = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
    <h2 className={`text-3xl sm:text-4xl font-bold tracking-tight ${className}`} style={{ fontFamily: "'Roboto Mono', monospace" }}>
      {children}
    </h2>
  );

  return (
    <section className="bg-cow-pink text-gray-900 py-20 sm:py-28 pb-32 overflow-hidden relative" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Curved footer cave-in */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-black" style={{
        borderTopLeftRadius: '120px',
        borderTopRightRadius: '120px'
      }}></div>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 sm:mb-24">
          <p className="font-semibold text-sm text-green-600 tracking-widest uppercase">FEATURES</p>
          <FontMonoHeader className="mt-4">Powerful Features</FontMonoHeader>
        </div>

        <div className="flex flex-col gap-20 sm:gap-28">

          {/* Feature 1: Smart Job Matching (with Swipe) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="flex justify-center lg:justify-start">
              <IphoneMockup>
                <div className="w-full h-full bg-white p-4 flex flex-col justify-between">
                  {/* Card Stack for Swiping */}
                  <div className="relative flex-grow flex items-center justify-center">
                    <div className="absolute w-[90%] h-[90%] bg-white border-2 border-stone-200 rounded-2xl -rotate-6 transform"></div>
                    <div className="absolute w-[95%] h-[95%] bg-white border-2 border-stone-200 rounded-2xl rotate-3 transform"></div>
                    <div className="absolute w-full h-full bg-white border-2 border-stone-300 rounded-2xl p-4 flex flex-col">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center text-xl">🚀</div>
                        <div>
                          <h4 className="font-bold text-sm">Tech Startup Inc.</h4>
                          <p className="text-xs text-stone-500">San Francisco, CA</p>
                        </div>
                      </div>
                      <p className="text-lg font-bold mb-2">Senior Frontend Developer</p>
                      <div className="flex gap-2 mb-auto">
                        <span className="bg-stone-200 text-stone-800 text-xs font-semibold px-2 py-1 rounded">React</span>
                        <span className="bg-stone-200 text-stone-800 text-xs font-semibold px-2 py-1 rounded">TypeScript</span>
                      </div>
                      <div className="w-full text-center bg-green-100 border-2 border-green-300 py-2 rounded-lg">
                        <p className="text-xl font-bold text-green-700">95% Match</p>
                      </div>
                    </div>
                  </div>
                  {/* Swipe Buttons */}
                  <div className="flex justify-around items-center pt-4 flex-shrink-0">
                    <button className="w-16 h-16 bg-white border-2 border-stone-300 text-red-500 rounded-full flex items-center justify-center text-3xl font-bold hover:bg-red-50 transition">✕</button>
                    <button className="w-16 h-16 bg-green-500 border-2 border-green-600 text-white rounded-full flex items-center justify-center text-3xl font-bold hover:bg-green-600 transition">♥</button>
                  </div>
                </div>
              </IphoneMockup>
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
                <div className="w-full h-full bg-white flex flex-col items-center justify-center p-6 text-center">
                  <div className="w-24 h-24 border-4 border-green-500 rounded-full flex items-center justify-center mb-6">
                    <span className="text-5xl text-green-500">✓</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Application Sent!</h3>
                  <p className="text-stone-600 text-base mb-6">Your resume has been sent to<br/><strong className="font-semibold text-black">Tech Startup Inc.</strong></p>
                  <button className="w-full bg-green-500 text-white font-bold py-3 rounded-md hover:bg-green-600 transition-colors">View Status</button>
                </div>
              </IphoneMockup>
            </div>
          </div>

          {/* Feature 3: Real-time Notifications */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="flex justify-center lg:justify-start">
              <IphoneMockup>
                <div className="w-full h-full bg-white overflow-hidden">
                  <div className="pt-6 pb-4 px-4 bg-white/80 backdrop-blur-sm sticky top-0 border-b border-stone-200 z-10">
                    <h3 className="font-bold text-xl">Notifications</h3>
                  </div>
                  <div className="p-3 space-y-3">
                    <div className="bg-white p-3 rounded-lg flex gap-3 items-center border-2 border-stone-200">
                      <div className="w-8 h-8 bg-blue-500 text-white text-base rounded-md flex-shrink-0 flex items-center justify-center">💼</div>
                      <p className="font-semibold text-sm">New Job Match: <span className="font-normal text-stone-600">Google</span></p>
                    </div>
                    <div className="bg-white p-3 rounded-lg flex gap-3 items-center border-2 border-stone-200">
                      <div className="w-8 h-8 bg-green-500 text-white text-base rounded-md flex-shrink-0 flex items-center justify-center">📅</div>
                      <p className="font-semibold text-sm">Interview Request: <span className="font-normal text-stone-600">Microsoft</span></p>
                    </div>
                    <div className="bg-white p-3 rounded-lg flex gap-3 items-center border-2 border-stone-200">
                      <div className="w-8 h-8 bg-yellow-500 text-white text-base rounded-md flex-shrink-0 flex items-center justify-center">📄</div>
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
