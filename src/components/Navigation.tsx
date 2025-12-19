import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Menu, X, LayoutGrid } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Navigation: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const navigate = useNavigate();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const navHeight = 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - navHeight,
        behavior: 'smooth',
      });
    }
    setIsMobileMenuOpen(false);
    setOpenDropdown(null);
  };

  const navLinks = [
    { 
      label: 'About', 
      id: 'about',
      hasDropdown: true,
      items: [
        { label: 'Team', id: 'team' },
        { label: 'Waitlist', id: 'waitlist' },
      ]
    },
    { 
      label: 'Products', 
      id: 'products',
      hasDropdown: true,
      items: [
        { label: 'All Products', id: 'products' },
        { label: 'Features', id: 'features' },
      ]
    },
    { 
      label: 'Learn', 
      id: 'learn',
      hasDropdown: true,
      items: [
        { label: 'How It Works', id: 'products' },
        { label: 'Features', id: 'features' },
        { label: 'Projektstruktur', id: 'project-structure', isLink: true },
      ]
    },
  ];

  return (
    <>
      {/* Floating navbar container */}
      <div className="fixed top-0 left-0 right-0 z-50 p-3 sm:p-4">
        <nav className="max-w-7xl mx-auto bg-[#21191a] rounded-full px-4 sm:px-6 py-2.5 flex items-center shadow-lg">
          {/* Grid Icon */}
          <button className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center mr-3 hover:bg-white/20 transition-colors">
            <LayoutGrid className="w-4 h-4 text-white/70" />
          </button>

          {/* Logo */}
          <button 
            onClick={() => {
              window.scrollTo({ top: 0, behavior: 'smooth' });
              setIsMobileMenuOpen(false);
            }}
            className="flex items-center gap-2 cursor-pointer group mr-6"
          >
            {/* Icon */}
            <div className="w-7 h-7 flex items-center justify-center">
              <svg viewBox="0 0 32 32" className="w-7 h-7 text-white" fill="currentColor">
                <path d="M16 4C10 4 6 8 6 14v6c0 4 2 6 4 7v1c0 1.5 1.5 2 3 2h6c1.5 0 3-.5 3-2v-1c2-1 4-3 4-7v-6c0-6-4-10-10-10zm-4 12a2 2 0 110-4 2 2 0 010 4zm8 0a2 2 0 110-4 2 2 0 010 4zm-4 6c-1.5 0-3-1-3-2h6c0 1-1.5 2-3 2z"/>
                <path d="M6 10c-1 0-2-1-2-3s1-3 2-3c0 2 0 4 0 6zm20 0c1 0 2-1 2-3s-1-3-2-3c0 2 0 4 0 6z"/>
              </svg>
            </div>
            <span className="text-base font-bold text-white tracking-tight">
              JobMatch
            </span>
          </button>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <div 
                key={link.id}
                className="relative"
                onMouseEnter={() => setOpenDropdown(link.id)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button 
                  className="flex items-center gap-1 text-sm font-medium text-white/80 hover:text-white px-3 py-1.5 rounded-full hover:bg-white/10 transition-colors"
                >
                  {link.label}
                  {link.hasDropdown && (
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${openDropdown === link.id ? 'rotate-180' : ''}`} />
                  )}
                </button>

                {/* Dropdown */}
                <AnimatePresence>
                  {link.hasDropdown && openDropdown === link.id && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-full left-0 mt-2 w-44 bg-cow-dark border border-white/10 rounded-xl shadow-xl overflow-hidden"
                    >
                      {link.items?.map((item: any) => (
                        <button
                          key={item.id}
                          onClick={() => {
                            if (item.isLink) {
                              navigate(`/${item.id}`);
                              setOpenDropdown(null);
                            } else {
                              scrollToSection(item.id);
                            }
                          }}
                          className="w-full text-left px-4 py-2.5 text-sm text-white/80 hover:text-white hover:bg-white/10 transition-colors"
                        >
                          {item.label}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Spacer */}
          <div className="flex-1" />

          {/* Desktop CTA Buttons */}
          <div className="hidden md:flex items-center gap-2">
            <button 
              onClick={() => scrollToSection('features')}
              className="px-4 py-1.5 text-sm font-medium bg-[#284c14] text-[#c6eb87] rounded-full transition-colors hover:bg-white hover:text-black"
            >
              Try Demo ↗
            </button>
            <button 
              onClick={() => scrollToSection('waitlist')}
              className="px-4 py-1.5 text-sm font-medium bg-[#84d6fb] text-[#102e75] rounded-full transition-colors hover:bg-white hover:text-black"
            >
              Join Waitlist ↗
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-full transition-colors hover:bg-white/10"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5 text-white" />
            ) : (
              <Menu className="w-5 h-5 text-white" />
            )}
          </button>
        </nav>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/50 z-40 md:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Mobile Menu */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-0 right-0 bottom-0 w-[280px] bg-cow-dark z-40 md:hidden pt-20 px-4"
            >
              <nav className="flex flex-col gap-1">
                {navLinks.map((link, index) => (
                  <div key={link.id}>
                    <motion.button
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + index * 0.05, duration: 0.3 }}
                      onClick={() => link.hasDropdown 
                        ? setOpenDropdown(openDropdown === link.id ? null : link.id)
                        : scrollToSection(link.id)
                      }
                      className="w-full flex items-center justify-between text-white text-base font-medium py-3 px-4 rounded-lg text-left transition-colors hover:bg-white/10"
                    >
                      {link.label}
                      {link.hasDropdown && (
                        <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${openDropdown === link.id ? 'rotate-180' : ''}`} />
                      )}
                    </motion.button>
                    
                    {/* Mobile Dropdown Items */}
                    <AnimatePresence>
                      {link.hasDropdown && openDropdown === link.id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          {link.items?.map((item) => (
                            <button
                              key={item.id}
                              onClick={() => scrollToSection(item.id)}
                              className="w-full text-left pl-8 pr-4 py-2 text-sm text-white/60 hover:text-white transition-colors"
                            >
                              {item.label}
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;