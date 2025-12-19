import React from 'react';
import { Link } from 'react-router-dom';
import { FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import protocolWorkflow from '@/assets/protocol-workflow.png';
import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { useLanguage } from '@/contexts/LanguageContext';

const MetricsSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 bg-cow-pink">
      <div className="max-w-5xl mx-auto">
        <ScrollReveal variant="slideUp">
          <div className="bg-[#fafafa] rounded-3xl overflow-hidden shadow-sm border border-gray-100/80 transition-all duration-300 hover:shadow-lg hover:border-gray-200/80">
              <div className="px-6 sm:px-14 lg:px-20 py-16 sm:py-20 lg:py-24">
                <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gray-400 mb-4 text-center">{t('metrics.howItWorks')}</p>
                
                <h3 className="text-3xl sm:text-4xl md:text-5xl font-semibold mb-6 text-gray-900 text-center leading-[1.15] tracking-tight max-w-2xl mx-auto">
                  {t('metrics.title')}
                </h3>
                
                <p className="text-gray-500 max-w-lg mx-auto mb-14 text-center text-base sm:text-lg">
                  {t('metrics.description')}
                </p>
                
                <div className="rounded-2xl overflow-hidden border border-gray-100">
                  <img 
                    src={protocolWorkflow} 
                    alt="How JobMatch works" 
                    className="w-full"
                  />
                </div>

                <div className="flex justify-center mt-8">
                  <Link to="/project-structure">
                    <Button variant="outline" className="gap-2 border-gray-200 hover:bg-gray-100 text-gray-700">
                      <FileText className="w-4 h-4" />
                      View Our Documentation
                    </Button>
                  </Link>
                </div>

              </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default MetricsSection;
