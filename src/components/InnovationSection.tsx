import React, { useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { PdfModal } from '@/components/PdfModal';

const InnovationSection: React.FC = () => {
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  
  // Parallax for decorative elements
  const circle1Y = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const circle2Y = useTransform(scrollYProgress, [0, 1], [0, 150]);

  const handleLearnMore = () => {
    // Check if mobile device
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    
    if (isMobile) {
      // On mobile, open PDF in new tab for better viewing experience
      window.open('/documents/JobMatch-App_Projektantrag_v1.10.pdf', '_blank');
    } else {
      // On desktop, show modal
      setIsPdfModalOpen(true);
    }
  };

  return (
    <>
      <PdfModal
        isOpen={isPdfModalOpen}
        onClose={() => setIsPdfModalOpen(false)}
        pdfUrl="/documents/JobMatch-App_Projektantrag_v1.10.pdf"
        title="JobMatch-App Projektantrag"
      />
    <section className="py-20 px-4 sm:px-6 font-rational relative overflow-hidden">
      {/* Parallax background decorations */}
      <motion.div 
        className="absolute -top-20 -right-20 w-[300px] h-[300px] rounded-full opacity-10 pointer-events-none"
        style={{ 
          background: 'radial-gradient(circle, hsl(270 60% 70%) 0%, transparent 70%)',
          y: circle1Y,
        }}
      />
      <motion.div 
        className="absolute -bottom-20 -left-20 w-[250px] h-[250px] rounded-full opacity-10 pointer-events-none"
        style={{ 
          background: 'radial-gradient(circle, hsl(194 75% 65%) 0%, transparent 70%)',
          y: circle2Y,
        }}
      />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Icon placeholder */}
        <div className="w-20 h-20 mx-auto mb-8 bg-cow-dark rounded-2xl flex items-center justify-center">
          <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
        </div>

        <h2 className="text-3xl sm:text-5xl md:text-7xl font-bold text-cow-dark mb-6 break-words">
          Apprenticeship search, reimagined
        </h2>
        
        <p className="text-lg md:text-xl text-cow-dark/80 mb-8 max-w-2xl mx-auto leading-relaxed">
          We're pioneering a new way to find apprenticeships—combining AI matching with an intuitive swipe interface. Whether you're looking for your first role or exploring career options, discover how we make finding the perfect apprenticeship effortless.
        </p>

        <Button 
          className="bg-cow-dark text-white hover:bg-cow-dark/90 px-8 py-6 text-lg rounded-xl font-semibold"
          onClick={handleLearnMore}
        >
          Learn more
        </Button>
      </div>
    </section>
    </>
  );
};

export default InnovationSection;