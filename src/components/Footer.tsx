import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';

const Footer: React.FC = () => {
  const { t } = useLanguage();

  const footerLinks = {
    about: [
      { labelKey: 'footer.team', href: '#team' },
      { labelKey: 'footer.careers', href: '#' },
      { labelKey: 'footer.legal', href: '#' },
    ],
    products: [
      { labelKey: 'footer.jobMatching', href: '#products' },
      { labelKey: 'footer.aiRecommendations', href: '#features' },
      { labelKey: 'footer.instantApply', href: '#' },
    ],
    help: [
      { labelKey: 'footer.docs', href: '#' },
      { labelKey: 'footer.faq', href: '#' },
      { labelKey: 'footer.contact', href: '#' },
    ],
  };

  const marqueeText = "INNOVATION • MATCHING • CAREERS • FUTURE • SWIPE • CONNECT • ";
  const repeatedText = marqueeText.repeat(8);

  return (
    <footer className="relative">
      <div className="bg-footer pt-40 sm:pt-20">
        <div className="absolute top-0 left-0 right-0 z-10 px-3 sm:px-5">
          <div className="max-w-6xl mx-auto h-36 sm:h-16 bg-cow-pink rounded-b-[48px] sm:rounded-b-[36px]" />
        </div>

        <div className="relative z-0 text-footer-foreground pt-8 sm:pt-6 pb-6 px-6 sm:px-6">
          <div className="max-w-5xl mx-auto">
            <div className="flex flex-col lg:grid lg:grid-cols-12 gap-10 lg:gap-7 mb-7">
              <div className="lg:col-span-4">
                <div className="flex items-center gap-3 mb-5 sm:mb-3">
                  <svg viewBox="0 0 32 32" className="w-10 h-10 sm:w-6 sm:h-6 text-footer-foreground" fill="currentColor">
                    <path d="M16 4C10 4 6 8 6 14v6c0 4 2 6 4 7v1c0 1.5 1.5 2 3 2h6c1.5 0 3-.5 3-2v-1c2-1 4-3 4-7v-6c0-6-4-10-10-10zm-4 12a2 2 0 110-4 2 2 0 010 4zm8 0a2 2 0 110-4 2 2 0 010 4zm-4 6c-1.5 0-3-1-3-2h6c0 1-1.5 2-3 2z"/>
                    <path d="M6 10c-1 0-2-1-2-3s1-3 2-3c0 2 0 4 0 6zm20 0c1 0 2-1 2-3s-1-3-2-3c0 2 0 4 0 6z"/>
                  </svg>
                  <span className="text-xl sm:text-sm font-bold tracking-tight text-footer-foreground">JobMatch</span>
                </div>

                <p className="text-base sm:text-[11px] leading-relaxed mb-6 sm:mb-4 text-footer-foreground/70">
                  {t('footer.description')}
                </p>

                <div className="flex items-center gap-3 sm:gap-2 mb-8 sm:mb-0">
                  {[
                    { icon: 'X', symbol: '𝕏' },
                    { icon: 'Discord', symbol: '💬' },
                    { icon: 'GitHub', symbol: '⌘' },
                    { icon: 'Chat', symbol: '💭' },
                    { icon: 'Bolt', symbol: '⚡' },
                  ].map((item, i) => (
                    <a
                      key={i}
                      href="#"
                      className="w-12 h-12 sm:w-7 sm:h-7 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/15 transition-colors"
                    >
                      <span className="text-lg sm:text-[11px] text-footer-foreground/80">
                        {item.symbol}
                      </span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <h4 className="text-base sm:text-[11px] font-semibold mb-4 sm:mb-3 text-footer-foreground">{t('footer.about')}</h4>
                  <ul className="space-y-3 sm:space-y-2">
                    {footerLinks.about.map((link) => (
                      <li key={link.labelKey}>
                        <a href={link.href} className="text-base sm:text-[11px] text-footer-foreground/65 hover:text-footer-foreground transition-colors">
                          {t(link.labelKey)}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-base sm:text-[11px] font-semibold mb-4 sm:mb-3 text-footer-foreground">{t('footer.products')}</h4>
                  <ul className="space-y-3 sm:space-y-2">
                    {footerLinks.products.map((link) => (
                      <li key={link.labelKey}>
                        <a href={link.href} className="text-base sm:text-[11px] text-footer-foreground/65 hover:text-footer-foreground transition-colors">
                          {t(link.labelKey)}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-base sm:text-[11px] font-semibold mb-4 sm:mb-3 text-footer-foreground">{t('footer.help')}</h4>
                  <ul className="space-y-3 sm:space-y-2">
                    {footerLinks.help.map((link) => (
                      <li key={link.labelKey}>
                        <a href={link.href} className="text-base sm:text-[11px] text-footer-foreground/65 hover:text-footer-foreground transition-colors">
                          {t(link.labelKey)}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-footer overflow-hidden py-3 border-t border-white/5">
        <motion.div
          className="flex whitespace-nowrap"
          animate={{ x: [0, -2000] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 25,
              ease: "linear",
            },
          }}
        >
          <span className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-footer-foreground">
            {repeatedText}
          </span>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
