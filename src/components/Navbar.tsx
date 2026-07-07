import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <motion.nav 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 2.2, ease: 'easeOut' }}
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-6xl transition-all duration-300 rounded-full ${
          scrolled 
            ? 'glassmorphism py-3 px-6 bg-[#050816]/30 backdrop-blur-md shadow-glass border-white/5' 
            : 'py-5 px-6 bg-transparent border-transparent'
        }`}
      >
        <div className="flex justify-between items-center">
          {/* Logo */}
          <a href="#home" className="text-xl font-display font-black tracking-wider text-white">
            RY<span className="text-accent font-display">.</span>
          </a>

          {/* Desktop Nav Items */}
          <ul className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <li key={item.name}>
                <a 
                  href={item.href}
                  className="text-sm font-medium text-textMain/75 hover:text-white transition-colors duration-200 uppercase tracking-widest font-mono"
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>

          {/* Action button */}
          <div className="hidden md:block">
            <a 
              href="#contact" 
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest font-mono border border-accent/25 text-accent hover:bg-accent/10 transition-all duration-300 hover:scale-105"
            >
              Let's Talk <ArrowUpRight size={14} />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white/85 hover:text-white"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-20 left-[5%] w-[90%] z-40 glassmorphism rounded-2xl py-6 px-4 md:hidden border-white/5 bg-[#050816]/95 backdrop-blur-xl"
          >
            <ul className="flex flex-col items-center space-y-5">
              {navItems.map((item) => (
                <li key={item.name}>
                  <a 
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-base font-semibold text-textMain/75 hover:text-white transition-colors duration-200 uppercase tracking-widest font-mono"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
              <li className="w-full pt-4 border-t border-white/5 text-center">
                <a 
                  href="#contact" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex items-center gap-1.5 px-6 py-2 rounded-full text-sm font-semibold uppercase tracking-widest font-mono border border-accent text-accent hover:bg-accent/10 transition-all"
                >
                  Let's Talk <ArrowUpRight size={16} />
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
