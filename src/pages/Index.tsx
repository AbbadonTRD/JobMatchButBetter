import React from "react";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import { AnimatedTestimonials } from "@/components/ui/animated-testimonials";
import ProductsSection from "@/components/ProductsSection";
import InnovationSection from "@/components/InnovationSection";
import GovernanceSection from "@/components/GovernanceSection";
import Features from "@/components/Features";
import MetricsSection from "@/components/MetricsSection";
import WaitlistSection from "@/components/WaitlistSection";
import Footer from "@/components/Footer";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { useLanguage } from "@/contexts/LanguageContext";
import teamIlia from "@/assets/team-ilia.png";
import teamTiago from "@/assets/team-tiago.png";
import teamNiam from "@/assets/team-niam.png";

const Index = () => {
  const { t } = useLanguage();
  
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
    <div className="min-h-screen bg-cow-pink font-rational overflow-x-hidden">
      <Navigation />
      <Hero />

      {/* Team Section */}
      <section id="team" className="pt-20 bg-cow-pink overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <ScrollReveal variant="slideUp">
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold text-center mb-4 text-black">{t('team.title')}</h2>
          </ScrollReveal>
          <ScrollReveal variant="slideUp" delay={0.1}>
            <p className="text-center text-gray-600 mb-8 max-w-2xl mx-auto">
              {t('team.subtitle')}
            </p>
          </ScrollReveal>
        </div>
        <ScrollReveal variant="scale" delay={0.2}>
          <AnimatedTestimonials testimonials={testimonials} autoplay={true} />
        </ScrollReveal>
      </section>

      <ScrollReveal variant="slideUp">
        <div id="products">
          <ProductsSection />
        </div>
      </ScrollReveal>
      
      <ScrollReveal variant="slideUp">
        <InnovationSection />
      </ScrollReveal>
      
      <ScrollReveal variant="slideUp">
        <GovernanceSection />
      </ScrollReveal>
      
      <ScrollReveal variant="slideUp">
        <div id="features">
          <Features />
        </div>
      </ScrollReveal>

      <MetricsSection />
      
      <ScrollReveal variant="fade">
        <WaitlistSection />
      </ScrollReveal>

      <Footer />
    </div>
  );
};

export default Index;
