import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const ProductsSection: React.FC = () => {
  const products = [
    {
      title: "Smart Matching",
      description: "AI-powered job recommendations based on your skills and preferences",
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
      buttonLink: "/how-it-works",
      bgColor: "#84d6fb",
      textColor: "#102e75",
      buttonBg: "#102e75",
      buttonTextColor: "#84d6fb"
    },
    {
      title: "Real-Time Updates",
      description: "Get notified instantly when employers view your profile",
      buttonLabel: "Get started",
      buttonLink: "/get-started",
      bgColor: "#284c14",
      textColor: "#c6eb87",
      buttonBg: "#c6eb87",
      buttonTextColor: "#284c14"
    },
    {
      title: "Profile Boost",
      description: "Stand out with AI-optimized resumes and profile highlights",
      buttonLabel: "Boost your profile",
      buttonLink: "/boost-profile",
      bgColor: "#fae8d2",
      textColor: "#da532a",
      buttonBg: "#da532a",
      buttonTextColor: "#fae8d2"
    }
  ];

  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Bento Box Container */}
        <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-lg">
          {/* Header with colored text */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-12 leading-tight">
            We've built the{' '}
            <span className="text-cow-orange">smartest job matching</span>
            {' '}platform – so you can{' '}
            <span className="inline-block bg-cow-purple text-white px-4 py-1 rounded-xl">find jobs faster</span>
            {' '}with{' '}
            <span className="inline-block bg-cow-blue text-cow-dark px-4 py-1 rounded-xl">less effort</span>
          </h2>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {products.map((product, index) => (
              <div 
                key={index} 
                style={{ backgroundColor: product.bgColor, color: product.textColor }}
                className="rounded-3xl p-8 min-h-[320px] flex flex-col justify-between hover:scale-[1.02] transition-transform"
              >
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-4">{product.title}</h3>
                  <p className="text-lg mb-6 opacity-90">{product.description}</p>
                  
                  <Link to={product.buttonLink}>
                    <Button 
                      style={{ 
                        backgroundColor: product.buttonBg, 
                        color: product.buttonTextColor 
                      }}
                      className="px-6 py-3 rounded-xl font-semibold transition-all hover:opacity-90"
                    >
                      {product.buttonLabel}
                    </Button>
                  </Link>
                </div>
                
                {/* Product visual placeholder */}
                <div className="mt-6 h-32 opacity-30 rounded-2xl flex items-center justify-center">
                  <span className="text-sm font-medium">[Product Visual]</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;