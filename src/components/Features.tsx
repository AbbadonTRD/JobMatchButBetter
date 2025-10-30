import { IphoneMockup } from "@/components/ui/iphone-mockup";
import { SwipableJobCards } from "./SwipableJobCards";
import { InteractiveNotifications } from "./InteractiveNotifications";
import React, { useState } from "react";

const Features = () => {
  const [showStatusModal, setShowStatusModal] = useState(false);

  return (
    <section className="bg-[#f1e2ec] text-gray-900 py-20 sm:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 sm:mb-24">
          <p className="font-semibold text-sm text-green-600 tracking-widest uppercase">FUNKTIONEN</p>
          <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight">Starke Funktionen</h1>
        </div>

        <div className="flex flex-col gap-20 sm:gap-28">
          {/* Feature 1: Smart Job Matching */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="flex justify-center lg:justify-start">
              <IphoneMockup withHomeIndicator={false}>
                <SwipableJobCards />
              </IphoneMockup>
            </div>
            <div className="text-center lg:text-left">
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Intelligentes Matching</h2>
              <p className="mt-4 text-lg text-stone-700">
                Unsere KI analysiert deine Fähigkeiten, Interessen und Präferenzen, um dir die relevantesten Lehrstellen
                mit Match-Prozenten anzuzeigen.
              </p>
              <a
                href="#"
                className="mt-8 inline-block bg-black text-white font-bold px-8 py-3 rounded-md hover:bg-stone-800 transition-colors"
              >
                Jetzt loslegen
              </a>
            </div>
          </div>

          {/* Feature 2: Instant Applications */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="text-center lg:text-right order-2 lg:order-1">
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Sofort-Bewerbungen</h2>
              <p className="mt-4 text-lg text-stone-700">
                Wenn du mit einer Lehrstelle matchst, wird dein Lebenslauf automatisch an den Betrieb gesendet. Keine
                mühsamen Bewerbungsschreiben mehr.
              </p>
              <a
                href="#"
                className="mt-8 inline-block bg-black text-white font-bold px-8 py-3 rounded-md hover:bg-stone-800 transition-colors"
              >
                Jetzt loslegen
              </a>
            </div>
            <div className="flex justify-center lg:justify-end order-1 lg:order-2">
              <IphoneMockup withHomeIndicator={false}>
                <div className="w-full h-full bg-white flex flex-col items-center justify-center pt-8 pb-4 px-6 text-center">
                  <div className="w-24 h-24 border-4 border-green-500 rounded-full flex items-center justify-center mb-6">
                    <span className="text-5xl text-green-500">✓</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Bewerbung gesendet!</h3>
                  <p className="text-stone-600 text-base mb-6">
                    Deine Bewerbung wurde an
                    <br />
                    <strong className="font-semibold text-black">Tech Startup Inc.</strong> gesendet.
                  </p>
                  <button
                    onClick={() => setShowStatusModal(true)}
                    className="w-full bg-green-500 text-white font-bold py-3 rounded-md hover:bg-green-600 transition-colors"
                  >
                    Status ansehen
                  </button>

                  {showStatusModal && (
                    <div
                      className="absolute inset-0 bg-white flex flex-col items-center justify-center p-6 text-center z-20"
                      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                    >
                      <h3 className="text-2xl font-bold mb-3">Bewerbungsstatus</h3>
                      <p className="text-stone-600 text-base mb-6">
                        Deine Bewerbung bei <strong className="font-semibold text-black">Tech Startup Inc.</strong> wird
                        geprüft.
                      </p>
                      <ul className="text-left space-y-2 text-sm w-full max-w-[200px]">
                        <li className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 bg-green-500 rounded-full"></span>Eingereicht:{" "}
                          <span className="text-stone-500">Jetzt</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 bg-yellow-500 rounded-full"></span>Gesehen:{" "}
                          <span className="text-stone-500">Ausstehend</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 bg-blue-500 rounded-full"></span>Gespräch:{" "}
                          <span className="text-stone-500">Noch nicht</span>
                        </li>
                      </ul>
                      <button
                        onClick={() => setShowStatusModal(false)}
                        className="mt-8 w-full bg-black text-white font-bold py-3 rounded-md hover:bg-stone-800 transition-colors"
                      >
                        Schliessen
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
              <IphoneMockup withHomeIndicator={false}>
                <InteractiveNotifications />
              </IphoneMockup>
            </div>
            <div className="text-center lg:text-left">
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Echtzeit-Meldungen</h2>
              <p className="mt-4 text-lg text-stone-700">
                Bleib auf dem Laufenden mit sofortigen Benachrichtigungen über neue Lehrstellen-Matches, Status-Updates
                und Einladungen zu Gesprächen.
              </p>
              <a
                href="#"
                className="mt-8 inline-block bg-black text-white font-bold px-8 py-3 rounded-md hover:bg-stone-800 transition-colors"
              >
                Jetzt loslegen
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
