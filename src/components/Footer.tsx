import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const footerLinks = {
    about: [
      { label: 'Team', href: '#team' },
      { label: 'Careers', href: '#' },
      { label: 'Legal', href: '#' },
    ],
    products: [
      { label: 'Job Matching', href: '#products' },
      { label: 'AI Recommendations', href: '#features' },
      { label: 'Instant Apply', href: '#' },
    ],
    help: [
      { label: 'Docs', href: '#' },
      { label: 'FAQ', href: '#' },
      { label: 'Contact', href: '#' },
    ],
  };

  // Scrolling text
  const marqueeText = "INNOVATION • MATCHING • CAREERS • FUTURE • SWIPE • CONNECT • ";
  const repeatedText = marqueeText.repeat(8);

  return (
    <footer className="relative bg-footer text-footer-foreground">
      {/* Cave-in transition (smaller, like reference) */}
      <div className="relative bg-cow-pink h-20 sm:h-24">
        <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-0 w-[calc(100%-3rem)] sm:w-[calc(100%-5rem)] max-w-6xl h-20 sm:h-24 bg-cow-pink rounded-b-[44px]" />
      </div>

      <div className="relative -mt-8 sm:-mt-10 bg-footer">
        {/* Main Footer Content (smaller) */}
        <div className="pt-6 sm:pt-7 pb-4 px-4 sm:px-6">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 mb-7">
              {/* Company Info */}
              <div className="lg:col-span-4">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-sm font-semibold tracking-tight text-footer-foreground/90">JobMatch</span>
                </div>

                <p className="text-[11px] leading-relaxed mb-4 max-w-[280px] text-footer-foreground/70">
                  JobMatch helps you find your dream apprenticeship with AI-powered matching.
                </p>

                <div className="flex items-center gap-2">
                  {['X', 'Discord', 'GitHub', 'LinkedIn'].map((icon, i) => (
                    <a
                      key={i}
                      href="#"
                      className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/15 transition-colors text-[11px]"
                    >
                      <span className="text-footer-foreground/80">
                        {icon === 'X' && '𝕏'}
                        {icon === 'Discord' && '💬'}
                        {icon === 'GitHub' && '⌘'}
                        {icon === 'LinkedIn' && 'in'}
                      </span>
                    </a>
                  ))}
                </div>
              </div>

              {/* Links Grid */}
              <div className="lg:col-span-8 grid grid-cols-3 gap-6">
                <div>
                  <h4 className="text-[11px] font-semibold mb-3 text-footer-foreground">About</h4>
                  <ul className="space-y-2">
                    {footerLinks.about.map((link) => (
                      <li key={link.label}>
                        <a href={link.href} className="text-[11px] text-footer-foreground/65 hover:text-footer-foreground transition-colors">
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-[11px] font-semibold mb-3 text-footer-foreground">Products</h4>
                  <ul className="space-y-2">
                    {footerLinks.products.map((link) => (
                      <li key={link.label}>
                        <a href={link.href} className="text-[11px] text-footer-foreground/65 hover:text-footer-foreground transition-colors">
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-[11px] font-semibold mb-3 text-footer-foreground">Help</h4>
                  <ul className="space-y-2">
                    {footerLinks.help.map((link) => (
                      <li key={link.label}>
                        <a href={link.href} className="text-[11px] text-footer-foreground/65 hover:text-footer-foreground transition-colors">
                          {link.label}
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

      {/* Scrolling Marquee Text (slightly smaller) */}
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