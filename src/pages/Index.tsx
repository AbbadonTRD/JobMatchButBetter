import React, { lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import { Button } from "@/components/ui/button";
import { FileText } from "lucide-react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { useLanguage } from "@/contexts/LanguageContext";
import teamIlia from "@/assets/team-ilia.png";
import teamTiago from "@/assets/team-tiago.png";
import teamNiam from "@/assets/team-niam.png";

// Lazy load below-the-fold components
const AnimatedTestimonials = lazy(() => import("@/components/ui/animated-testimonials").then(m => ({ default: m.AnimatedTestimonials })));
const ProductsSection = lazy(() => import("@/components/ProductsSection"));
const InnovationSection = lazy(() => import("@/components/InnovationSection"));
const GovernanceSection = lazy(() => import("@/components/GovernanceSection"));
const Features = lazy(() => import("@/components/Features"));
const MetricsSection = lazy(() => import("@/components/MetricsSection"));
const WaitlistSection = lazy(() => import("@/components/WaitlistSection"));
const Footer = lazy(() => import("@/components/Footer"));

const SectionLoader = () => (
  <div className="min-h-[200px] flex items-center justify-center">
    <div className="w-8 h-8 border-2 border-black/20 border-t-black rounded-full animate-spin" />
  </div>
);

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
          <Suspense fallback={<SectionLoader />}>
            <AnimatedTestimonials testimonials={testimonials} autoplay={true} />
          </Suspense>
        </ScrollReveal>
      </section>

      <Suspense fallback={<SectionLoader />}>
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
        
        {/* Documentation Link */}
        <div className="flex justify-center py-8 bg-cow-pink">
          <Link to="/project-structure">
            <Button variant="outline" className="gap-2 border-black/20 hover:bg-black/5 text-black">
              <FileText className="w-4 h-4" />
              View Our Documentation
            </Button>
          </Link>
        </div>
        
        <ScrollReveal variant="fade">
          <WaitlistSection />
        </ScrollReveal>

        <Footer />
      </Suspense>
    </div>
  );
};

export default Index;
