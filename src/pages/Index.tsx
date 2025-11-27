import React from "react";
import Hero from "@/components/Hero";
import { AnimatedTestimonials } from "@/components/ui/animated-testimonials";
import ProductsSection from "@/components/ProductsSection";
import InnovationSection from "@/components/InnovationSection";
import GovernanceSection from "@/components/GovernanceSection";
import Features from "@/components/Features";
import WaitlistSection from "@/components/WaitlistSection";
import teamIlia from "@/assets/team-ilia.png";
import teamTiago from "@/assets/team-tiago.png";
import teamNiam from "@/assets/team-niam.png";

const Index = () => {
  const testimonials = [
    {
      quote: "I dont really know what were building im just here for the Muettermilchglace",
      name: "Ilia Drovossekov",
      designation: "Digital Business Developer at Santis Training AG",
      src: teamIlia,
    },
    {
      quote: "We Came up with the Idea to get Apprenticeships the easy way. I made my Apprentice Pregnant",
      name: "Tiago Cevallos de Carvalho",
      designation: "Digital Business Developer at Swisscom (Schweiz) AG.",
      src: teamTiago,
    },
    {
      quote: "I want to stay anonymous pls dont ask me anything",
      name: "Niam Würth",
      designation: "Digital Business Developer at Yousty AG.",
      src: teamNiam,
    },
  ];

  return (
    <div className="min-h-screen bg-cow-pink font-rational">
      <Hero />

      {/* Success Stories Section */}
      <section className="pt-20 bg-[#f1e2ec] overflow-hidden">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-5xl md:text-7xl font-bold text-center mb-4 text-black">The Team Behind</h2>
          <p className="text-center text-gray-600 mb-8 max-w-2xl mx-auto">
            Meet the passionate team of Digital Business Developers driving innovation at JobMatch
          </p>
        </div>
        <AnimatedTestimonials testimonials={testimonials} autoplay={true} />
      </section>

      <ProductsSection />
      <InnovationSection />
      <GovernanceSection />
      <Features />
      <WaitlistSection />
    </div>
  );
};

export default Index;
