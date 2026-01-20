import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#footer' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out px-6 md:px-12 py-4 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent text-white'
        }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="relative z-50 flex items-center gap-2 group">
          <div className={`flex flex-col ${scrolled ? 'text-dark-900' : 'text-white'}`}>
            <span className="font-serif text-2xl tracking-wider leading-none">HUSH</span>
            <span className="text-[12px] uppercase tracking-[0.3em] opacity-80 leading-none mt-1">Beauty Studio</span>
          </div>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm uppercase tracking-widest hover:text-gold-400 transition-colors ${scrolled ? 'text-dark-900' : 'text-white/90'
                }`}
            >
              {link.name}
            </a>
          ))}
          <a
            href="#reservation"
            className={`px-6 py-2 border transition-all duration-300 text-sm uppercase tracking-widest hover:bg-gold-500 hover:border-gold-500 hover:text-white ${scrolled
              ? 'border-dark-900 text-dark-900'
              : 'border-white text-white'
              }`}
          >
            Book Now
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden relative z-50 p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X className={scrolled || mobileMenuOpen ? 'text-dark-900' : 'text-white'} />
          ) : (
            <Menu className={scrolled ? 'text-dark-900' : 'text-white'} />
          )}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-white z-40 flex flex-col items-center justify-center space-y-8"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-2xl font-serif text-dark-900 hover:text-gold-500 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a
              href="#reservation"
              className="px-8 py-3 bg-dark-900 text-white text-sm uppercase tracking-widest hover:bg-gold-500 transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Book Appointment
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
