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
    <footer className="relative bg-[#000000]">
      {/* Cave-in transition (match reference): a wide pink rounded capsule that dips into black */}
      <div className="relative bg-cow-pink h-24 sm:h-28">
        <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-0 w-[calc(100%-2.5rem)] sm:w-[calc(100%-4rem)] max-w-6xl h-24 sm:h-28 bg-cow-pink rounded-b-[56px] shadow-[0_24px_80px_rgba(0,0,0,0.45)]" />
      </div>

      <div className="relative -mt-10 sm:-mt-12 bg-[#000000]">
        {/* Main Footer Content */}
        <div className="text-white pt-8 sm:pt-10 pb-5 px-4 sm:px-6">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
              {/* Company Info */}
              <div className="lg:col-span-4">
                {/* Logo */}
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-base font-bold text-white/80">JobMatch</span>
                </div>

                <p className="text-xs text-white/50 leading-relaxed mb-5 max-w-[280px]">
                  JobMatch helps you find your dream apprenticeship with AI-powered matching. Just swipe, match, and start your career.
                </p>

                {/* Social Icons */}
                <div className="flex items-center gap-2">
                  {['X', 'Discord', 'GitHub', 'LinkedIn'].map((icon, i) => (
                    <a
                      key={i}
                      href="#"
                      className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors text-xs"
                    >
                      <span className="text-white/70">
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
                {/* About Column */}
                <div>
                  <h4 className="text-xs font-semibold text-white mb-3">About</h4>
                  <ul className="space-y-2">
                    {footerLinks.about.map((link) => (
                      <li key={link.label}>
                        <a href={link.href} className="text-xs text-white/50 hover:text-white transition-colors">
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Products Column */}
                <div>
                  <h4 className="text-xs font-semibold text-white mb-3">Products</h4>
                  <ul className="space-y-2">
                    {footerLinks.products.map((link) => (
                      <li key={link.label}>
                        <a href={link.href} className="text-xs text-white/50 hover:text-white transition-colors">
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Help Column */}
                <div>
                  <h4 className="text-xs font-semibold text-white mb-3">Help</h4>
                  <ul className="space-y-2">
                    {footerLinks.help.map((link) => (
                      <li key={link.label}>
                        <a href={link.href} className="text-xs text-white/50 hover:text-white transition-colors">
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

      {/* Scrolling Marquee Text */}
      <div className="bg-[#000000] overflow-hidden py-4 border-t border-white/5">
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
          <span className="text-5xl sm:text-6xl md:text-7xl font-bold text-white tracking-tight">
            {repeatedText}
          </span>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;