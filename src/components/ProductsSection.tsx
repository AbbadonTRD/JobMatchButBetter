import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { MultiStepLoader } from '@/components/ui/multi-step-loader';
import { IconSquareRoundedX } from '@tabler/icons-react';
import { ScrollRevealContainer, ScrollRevealItem } from '@/components/ui/scroll-reveal';

const ProductsSection: React.FC = () => {
  const [loading, setLoading] = useState(false);

  const loadingStates = [
    { text: "Setting up notifications..." },
    { text: "Connecting to your profile..." },
    { text: "Syncing with partner companies..." },
    { text: "Enabling real-time alerts..." },
    { text: "You're all set!" },
  ];

  const products = [
    {
      title: "Smart Matching",
      description: "AI-powered apprenticeship recommendations based on your skills and interests",
      buttonLabel: "Start swiping",
      buttonLink: "/start-swiping",
      bgColor: "#42076d",
      textColor: "#eb9be9",
      buttonBg: "#eb9be9",
      buttonTextColor: "#42076d"
    },
    {
      title: "Instant Apply",
      description: "Swipe right to apply instantly—no cover letters required",
      buttonLabel: "See how it works",
      buttonLink: "/instant-apply",
      bgColor: "#84d6fb",
      textColor: "#102e75",
      buttonBg: "#102e75",
      buttonTextColor: "#84d6fb"
    },
    {
      title: "Real-Time Updates",
      description: "Get notified instantly when companies view your profile",
      buttonLabel: "Get notified",
      bgColor: "#284c14",
      textColor: "#c6eb87",
      buttonBg: "#c6eb87",
      buttonTextColor: "#284c14"
    },
    {
      title: "Profile Boost",
      description: "Stand out with AI-optimized profiles and highlight your strengths",
      buttonLabel: "Boost your profile",
      buttonLink: "/profile-boost",
      bgColor: "#fae8d2",
      textColor: "#da532a",
      buttonBg: "#da532a",
      buttonTextColor: "#fae8d2"
    }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 font-rational overflow-hidden">
      <MultiStepLoader loadingStates={loadingStates} loading={loading} duration={2000} loop={false} />
      
      {loading && (
        <button
          className="fixed top-4 right-4 text-black dark:text-white z-[120]"
          onClick={() => setLoading(false)}
        >
          <IconSquareRoundedX className="h-10 w-10" />
        </button>
      )}

      <div className="max-w-7xl mx-auto">
        {/* Bento Box Container */}
        <div className="bg-white rounded-[2rem] sm:rounded-[3rem] p-6 sm:p-8 md:p-12 shadow-lg">
          {/* Header with colored text */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-8 sm:mb-12 leading-tight font-rational">
            We've built the{' '}
            <span className="text-cow-orange">smartest apprenticeship matching</span>
            {' '}platform – so you can{' '}
            <span className="inline-block bg-cow-purple text-white px-2 py-0.5 md:px-4 md:py-1 rounded-xl">find your dream role faster</span>
            {' '}with{' '}
            <span className="inline-block bg-cow-blue text-cow-dark px-2 py-0.5 md:px-4 md:py-1 rounded-xl">less effort</span>
          </h2>

          {/* Products Grid */}
          <ScrollRevealContainer className="grid grid-cols-1 md:grid-cols-2 gap-6" staggerDelay={0.15}>
            {products.map((product, index) => (
              <ScrollRevealItem key={index}>
                <div 
                  style={{ 
                    backgroundColor: product.bgColor, 
                    color: product.textColor,
                    transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
                  }}
                  className="rounded-3xl p-8 min-h-[320px] flex flex-col justify-between hover:scale-[1.02] hover:-translate-y-1 transition-all duration-300 hover:shadow-xl"
                >
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold mb-4">{product.title}</h3>
                    <p className="text-lg mb-6 opacity-90">{product.description}</p>
                    
                    {product.buttonLabel === "Get notified" ? (
                      <Button 
                        onClick={() => setLoading(true)}
                        style={{ 
                          backgroundColor: product.buttonBg, 
                          color: product.buttonTextColor,
                          transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                        }}
                        className="px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:opacity-90 hover:scale-105"
                      >
                        {product.buttonLabel}
                      </Button>
                    ) : (
                      <Link to={product.buttonLink || "#"}>
                        <Button 
                          style={{ 
                            backgroundColor: product.buttonBg, 
                            color: product.buttonTextColor,
                            transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                          }}
                          className="px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:opacity-90 hover:scale-105"
                        >
                          {product.buttonLabel}
                        </Button>
                      </Link>
                    )}
                  </div>
                </div>
              </ScrollRevealItem>
            ))}
          </ScrollRevealContainer>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;