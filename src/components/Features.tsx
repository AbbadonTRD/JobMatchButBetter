import { IphoneMockup } from "@/components/ui/iphone-mockup";
import { SwipableJobCards } from "./SwipableJobCards";
import { InteractiveNotifications } from "./InteractiveNotifications";
import React, { useState } from "react";

const Features = () => {
  const [showStatusModal, setShowStatusModal] = useState(false);

  return (
    <section className="bg-stone-100 text-gray-900 py-20 sm:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 sm:mb-24">
          <p className="font-semibold text-sm text-green-600 tracking-widest uppercase">FEATURES</p>
          <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight">Powerful Features</h1>
        </div>

        <div className="flex flex-col gap-20 sm:gap-28">
          {/* Feature 1: Smart Job Matching */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="flex justify-center lg:justify-start">
              {/* --- FIX APPLIED HERE --- */}
              <IphoneMockup withHomeIndicator={false}>
                <SwipableJobCards />
              </IphoneMockup>
            </div>
            <div className="text-center lg:text-left">
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Smart Job Matching</h2>
              <p className="mt-4 text-lg text-stone-600">
                Our AI analyzes your skills, experience, and preferences to show you the most relevant apprenticeship
                opportunities with match percentages.
              </p>
              <a
                href="#"
                className="mt-8 inline-block bg-black text-white font-bold px-8 py-3 rounded-md hover:bg-stone-800 transition-colors"
              >
                Get Started
              </a>
            </div>
          </div>

          {/* Feature 2: Instant Applications */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="text-center lg:text-right order-2 lg:order-1">
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Instant Applications</h2>
              <p className="mt-4 text-lg text-stone-600">
                When you match with an apprenticeship, your tailored resume is automatically sent to the employer. No
                more manual applications or cover letters.
              </p>
              <a
                href="#"
                className="mt-8 inline-block bg-black text-white font-bold px-8 py-3 rounded-md hover:bg-stone-800 transition-colors"
              >
                Get Started
              </a>
            </div>
            <div className="flex justify-center lg:justify-end order-1 lg:order-2">
              {/* --- FIX APPLIED HERE --- */}
              <IphoneMockup withHomeIndicator={false}>
                <div className="w-full h-full bg-white flex flex-col items-center justify-center pt-8 pb-4 px-6 text-center">
                  <div className="w-24 h-24 border-4 border-green-500 rounded-full flex items-center justify-center mb-6">
                    <span className="text-5xl text-green-500">✓</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Application Sent!</h3>
                  <p className="text-stone-600 text-base mb-6">
                    Your resume has been sent to
                    <br />
                    <strong className="font-semibold text-black">Tech Startup Inc.</strong>
                  </p>
                  <button
                    onClick={() => setShowStatusModal(true)}
                    className="w-full bg-green-500 text-white font-bold py-3 rounded-md hover:bg-green-600 transition-colors"
                  >
                    View Status
                  </button>

                  {showStatusModal && (
                    <div className="absolute inset-0 bg-white flex flex-col items-center justify-center p-6 text-center z-20">
                      <h3 className="text-2xl font-bold mb-3">Application Status</h3>
                      <p className="text-stone-600 text-base mb-6">
                        Your application for <strong className="font-semibold text-black">Tech Startup Inc.</strong> is
                        currently under review.
                      </p>
                      <ul className="text-left space-y-2 text-sm w-full max-w-[200px]">
                        <li className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 bg-green-500 rounded-full"></span>Submitted:{" "}
                          <span className="text-stone-500">Just now</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 bg-yellow-500 rounded-full"></span>Viewed by employer:{" "}
                          <span className="text-stone-500">Pending</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 bg-blue-500 rounded-full"></span>Interview scheduled:{" "}
                          <span className="text-stone-500">Not yet</span>
                        </li>
                      </ul>
                      <button
                        onClick={() => setShowStatusModal(false)}
                        className="mt-8 w-full bg-black text-white font-bold py-3 rounded-md hover:bg-stone-800 transition-colors"
                      >
                        Close
                      </button>
                    </div>
                  )}
                </div>
              </IphoneMockup>
            </div>
          </div>

          {/* Feature 3: Real-time Notifications */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="flex justify-center lg:justify-start">
              {/* --- FIX APPLIED HERE --- */}
              <IphoneMockup withHomeIndicator={false}>
                <InteractiveNotifications />
              </IphoneMockup>
            </div>
            <div className="text-center lg:text-left">
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Real-time Notifications</h2>
              <p className="mt-4 text-lg text-stone-600">
                Stay updated with instant notifications about new apprenticeship matches, application status updates,
                and interview requests.
              </p>
              <a
                href="#"
                className="mt-8 inline-block bg-black text-white font-bold px-8 py-3 rounded-md hover:bg-stone-800 transition-colors"
              >
                Get Started
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
