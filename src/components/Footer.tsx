import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const footerLinks = {
    about: [
      { label: 'Team', href: '#team' },
      { label: 'Careers', href: '#' },
      { label: 'Brand Kit', href: '#' },
      { label: 'Legal', href: '#' },
    ],
    products: [
      { label: 'Job Matching', href: '#products' },
      { label: 'AI Recommendations', href: '#features' },
      { label: 'Profile Boost', href: '#' },
      { label: 'Instant Apply', href: '#' },
    ],
    help: [
      { label: 'Docs', href: '#' },
      { label: 'FAQ', href: '#' },
      { label: 'Contact', href: '#' },
      { label: 'Support', href: '#' },
    ],
  };

  // Create the scrolling text - repeated for seamless loop
  const marqueeText = "INNOVATION • MATCHING • CAREERS • FUTURE • ";
  const repeatedText = marqueeText.repeat(10);

  return (
    <footer className="relative">
      {/* Curved transition from pink to dark */}
      <div className="relative h-24 sm:h-32 bg-cow-pink">
        <svg
          className="absolute bottom-0 left-0 w-full h-full"
          viewBox="0 0 1440 128"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            d="M0 128L1440 128L1440 0C1440 0 1080 128 720 128C360 128 0 0 0 0L0 128Z"
            className="fill-cow-dark"
          />
        </svg>
      </div>

      {/* Main Footer Content */}
      <div className="bg-cow-dark text-white pt-12 sm:pt-16 pb-8 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
            {/* Company Info */}
            <div className="lg:col-span-5">
              {/* Logo */}
              <div className="flex items-center gap-2 mb-6">
                <svg viewBox="0 0 32 32" className="w-8 h-8 text-white/80" fill="currentColor">
                  <path d="M16 4C10 4 6 8 6 14v6c0 4 2 6 4 7v1c0 1.5 1.5 2 3 2h6c1.5 0 3-.5 3-2v-1c2-1 4-3 4-7v-6c0-6-4-10-10-10zm-4 12a2 2 0 110-4 2 2 0 010 4zm8 0a2 2 0 110-4 2 2 0 010 4zm-4 6c-1.5 0-3-1-3-2h6c0 1-1.5 2-3 2z"/>
                  <path d="M6 10c-1 0-2-1-2-3s1-3 2-3c0 2 0 4 0 6zm20 0c1 0 2-1 2-3s-1-3-2-3c0 2 0 4 0 6z"/>
                </svg>
                <span className="text-lg font-bold text-white/80">CoW DAO</span>
              </div>

              <p className="text-white/60 leading-relaxed mb-8 max-w-sm">
                CoW DAO is an open collective of developers, market makers, and community contributors on a mission to protect users from the dangers of DeFi.
              </p>

              {/* Social Icons */}
              <div className="flex items-center gap-3">
                {['X', 'Discord', 'GitHub', 'Medium', 'Zap'].map((icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                  >
                    <span className="text-white/80 text-sm">
                      {icon === 'X' && '𝕏'}
                      {icon === 'Discord' && '💬'}
                      {icon === 'GitHub' && '⌘'}
                      {icon === 'Medium' && 'M'}
                      {icon === 'Zap' && '⚡'}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            {/* Links Grid */}
            <div className="lg:col-span-7 grid grid-cols-3 gap-8">
              {/* About Column */}
              <div>
                <h4 className="text-sm font-semibold text-white mb-4">About</h4>
                <ul className="space-y-3">
                  {footerLinks.about.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm text-white/60 hover:text-white transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Products Column */}
              <div>
                <h4 className="text-sm font-semibold text-white mb-4">Products</h4>
                <ul className="space-y-3">
                  {footerLinks.products.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm text-white/60 hover:text-white transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Help Column */}
              <div>
                <h4 className="text-sm font-semibold text-white mb-4">Help</h4>
                <ul className="space-y-3">
                  {footerLinks.help.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm text-white/60 hover:text-white transition-colors"
                      >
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

      {/* Scrolling Marquee Text */}
      <div className="bg-cow-dark overflow-hidden py-8 border-t border-white/5">
        <motion.div
          className="flex whitespace-nowrap"
          animate={{ x: [0, -2000] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 30,
              ease: "linear",
            },
          }}
        >
          <span className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold text-white tracking-tight">
            {repeatedText}
          </span>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;