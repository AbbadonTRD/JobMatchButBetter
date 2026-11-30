import { IphoneMockup } from "@/components/ui/iphone-mockup";
import { SwipableJobCards } from "./SwipableJobCards";
import { InteractiveNotifications } from "./InteractiveNotifications";
import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { Check } from 'lucide-react';

const OVERLAY_STORAGE_KEY = 'features-interactive-overlay-seen';

const Features = () => {
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [showInteractiveOverlay, setShowInteractiveOverlay] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setShowInteractiveOverlay(true);
            localStorage.setItem(OVERLAY_STORAGE_KEY, 'true');
            observer.disconnect();
          }
        });
      },
      {
        threshold: 0.01,
        rootMargin: "0px 0px -30% 0px",
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (showInteractiveOverlay) {
      const timer = setTimeout(() => {
        setShowInteractiveOverlay(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [showInteractiveOverlay]);

  const scrollToWaitlist = () => {
    const element = document.getElementById('waitlist');
    if (element) {
      const navHeight = 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - navHeight,
        behavior: 'smooth',
      });
    }
  };

  return (
    <>
      {/* Interactive Overlay */}
      {createPortal(
        <AnimatePresence>
          {showInteractiveOverlay && (
            <motion.div
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="fixed inset-0 z-[1000] grid place-items-center bg-black/45"
              onClick={() => setShowInteractiveOverlay(false)}
            >
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="px-5 py-3 rounded-full bg-black/35"
              >
                <span className="text-sm sm:text-base font-medium tracking-wide text-white/90">
                  {t('features.swipeToExplore')}
                </span>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}

      <section ref={sectionRef} className="bg-[#f1e2ec] text-gray-900 py-20 sm:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal variant="slideUp" className="text-center mb-16 sm:mb-24">
          <p className="font-semibold text-sm text-green-600 tracking-widest uppercase">{t('features.label')}</p>
          <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight">{t('features.title')}</h1>
        </ScrollReveal>

        <div className="flex flex-col gap-20 sm:gap-28">
          {/* Feature 1: Smart Job Matching */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <ScrollReveal variant="slideRight" className="flex justify-center lg:justify-start">
              <IphoneMockup>
                <SwipableJobCards />
              </IphoneMockup>
            </ScrollReveal>
            <ScrollReveal variant="slideLeft" className="text-center lg:text-left">
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">{t('features.smartMatching')}</h2>
              <p className="mt-4 text-lg text-stone-600">
                {t('features.smartMatchingDesc')}
              </p>
              <button
                onClick={scrollToWaitlist}
                className="mt-8 inline-block bg-black text-white font-bold px-8 py-3 rounded-md transition-all duration-300 hover:bg-stone-800 hover:scale-105 hover:-translate-y-0.5"
                style={{ transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)' }}
              >
                {t('features.getStarted')}
              </button>
            </ScrollReveal>
          </div>

          {/* Feature 2: Instant Applications */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <ScrollReveal variant="slideLeft" className="text-center lg:text-right order-2 lg:order-1">
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">{t('features.instantApply')}</h2>
              <p className="mt-4 text-lg text-stone-600">
                {t('features.instantApplyDesc')}
              </p>
              <button
                onClick={scrollToWaitlist}
                className="mt-8 inline-block bg-black text-white font-bold px-8 py-3 rounded-md transition-all duration-300 hover:bg-stone-800 hover:scale-105 hover:-translate-y-0.5"
                style={{ transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)' }}
              >
                {t('features.getStarted')}
              </button>
            </ScrollReveal>
            <ScrollReveal variant="slideRight" className="flex justify-center lg:justify-end order-1 lg:order-2">
              <IphoneMockup>
                <div className="w-full h-full bg-white flex flex-col items-center justify-center pt-8 pb-4 px-6 text-center">
                  <div className="w-24 h-24 border-4 border-green-500 rounded-full flex items-center justify-center mb-6">
                    <Check className="w-12 h-12 text-green-500" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{t('features.applicationSent')}</h3>
                  <p className="text-stone-600 text-base mb-6">
                    {t('features.resumeSent')}
                    <br />
                    <strong className="font-semibold text-black">Yousty</strong>
                  </p>
                  <button
                    onClick={() => setShowStatusModal(true)}
                    className="w-full bg-green-500 text-white font-bold py-3 rounded-md transition-all duration-300 hover:bg-green-600 hover:scale-[1.02]"
                    style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
                  >
                    {t('features.viewStatus')}
                  </button>

                  {showStatusModal && (
                    <div className="absolute inset-0 bg-white flex flex-col items-center justify-center p-6 text-center z-20">
                      <h3 className="text-2xl font-bold mb-3">{t('features.applicationStatus')}</h3>
                      <p className="text-stone-600 text-base mb-6">
                        {t('features.underReview')}
                      </p>
                      <ul className="text-left space-y-2 text-sm w-full max-w-[220px]">
                        <li className="flex items-center justify-between gap-2">
                          <span className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 bg-green-500 rounded-full flex-shrink-0"></span>
                            {t('features.submitted')}
                          </span>
                          <span className="text-stone-500">{t('features.justNow')}</span>
                        </li>
                        <li className="flex items-center justify-between gap-2">
                          <span className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 bg-yellow-500 rounded-full flex-shrink-0"></span>
                            {t('features.viewed')}
                          </span>
                          <span className="text-stone-500">{t('features.pending')}</span>
                        </li>
                        <li className="flex items-center justify-between gap-2">
                          <span className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 bg-blue-500 rounded-full flex-shrink-0"></span>
                            {t('features.interview')}
                          </span>
                          <span className="text-stone-500">{t('features.notYet')}</span>
                        </li>
                      </ul>
                      <button
                        onClick={() => setShowStatusModal(false)}
                        className="mt-8 w-full bg-black text-white font-bold py-3 rounded-md transition-all duration-300 hover:bg-stone-800 hover:scale-[1.02]"
                        style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
                      >
                        {t('features.close')}
                      </button>
                    </div>
                  )}
                </div>
              </IphoneMockup>
            </ScrollReveal>
          </div>

          {/* Feature 3: Real-time Notifications */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <ScrollReveal variant="slideRight" className="flex justify-center lg:justify-start">
              <IphoneMockup>
                <InteractiveNotifications />
              </IphoneMockup>
            </ScrollReveal>
            <ScrollReveal variant="slideLeft" className="text-center lg:text-left">
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">{t('features.realTime')}</h2>
              <p className="mt-4 text-lg text-stone-600">
                {t('features.realTimeDesc')}
              </p>
              <button
                onClick={scrollToWaitlist}
                className="mt-8 inline-block bg-black text-white font-bold px-8 py-3 rounded-md transition-all duration-300 hover:bg-stone-800 hover:scale-105 hover:-translate-y-0.5"
                style={{ transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)' }}
              >
                {t('features.getStarted')}
              </button>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
    </>
  );
};

export default Features;
