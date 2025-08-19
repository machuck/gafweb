'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };
  
  return (
    <>
      {/* Corner-positioned Navigation inspired by Philip Popoff */}
      <nav className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
        {/* Logo - Top Left (Mobile-optimized) */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="absolute top-4 left-4 md:top-6 md:left-6 pointer-events-auto"
        >
          <button
            onClick={() => scrollToSection('hero')}
            className="text-white font-narrow-bold text-lg md:text-xl tracking-wider hover:text-gray-300 transition-colors duration-300 p-2 -m-2"
          >
            GAF
          </button>
        </motion.div>

        {/* Main Navigation - Top Right */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="absolute top-6 right-6 pointer-events-auto hidden md:flex space-x-8"
        >
          <button
            onClick={() => scrollToSection('mission')}
            className="text-gray-300 hover:text-white transition-colors duration-300 text-sm tracking-wide"
          >
            [mission]
          </button>
          <button
            onClick={() => scrollToSection('programs')}
            className="text-gray-300 hover:text-white transition-colors duration-300 text-sm tracking-wide"
          >
            [programs]
          </button>
          <button
            onClick={() => scrollToSection('exhibitions')}
            className="text-gray-300 hover:text-white transition-colors duration-300 text-sm tracking-wide"
          >
            [exhibitions]
          </button>
          <button
            onClick={() => scrollToSection('about')}
            className="text-gray-300 hover:text-white transition-colors duration-300 text-sm tracking-wide"
          >
            [about]
          </button>
        </motion.div>


        {/* CTA Buttons - Bottom Right */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="absolute bottom-6 right-6 pointer-events-auto hidden md:flex flex-col space-y-3"
        >
          <button
            onClick={() => {/* Open donation modal */}}
            className="text-white hover:text-gray-300 transition-colors duration-300 text-sm tracking-wide text-right"
          >
            [donate]
          </button>
          <button
            onClick={() => {/* Open auth modal */}}
            className="text-gray-300 hover:text-white transition-colors duration-300 text-sm tracking-wide text-right"
          >
            [sign in]
          </button>
        </motion.div>

        {/* Mobile menu button - Top Right on mobile (Touch-optimized) */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="absolute top-4 right-4 pointer-events-auto md:hidden"
        >
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-gray-300 hover:text-white transition-colors duration-300 text-sm tracking-wide p-2 -m-2 min-w-[44px] min-h-[44px] flex items-center justify-center"
          >
            [{mobileMenuOpen ? 'close' : 'menu'}]
          </button>
        </motion.div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-40 bg-black/95 backdrop-blur-md md:hidden pointer-events-auto"
        >
          <div className="flex flex-col items-center justify-center h-full space-y-8">
            <button
              onClick={() => scrollToSection('mission')}
              className="text-white text-xl font-light tracking-wide"
            >
              [mission]
            </button>
            <button
              onClick={() => scrollToSection('programs')}
              className="text-white text-xl font-light tracking-wide"
            >
              [programs]
            </button>
            <button
              onClick={() => scrollToSection('exhibitions')}
              className="text-white text-xl font-light tracking-wide"
            >
              [exhibitions]
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="text-white text-xl font-light tracking-wide"
            >
              [about]
            </button>
            <button
              onClick={() => {/* Open donation modal */}}
              className="text-white text-xl font-light tracking-wide mt-8"
            >
              [donate]
            </button>
            <button
              onClick={() => {/* Open auth modal */}}
              className="text-white text-xl font-light tracking-wide"
            >
              [sign in]
            </button>
          </div>
        </motion.div>
      )}
    </>
  );
}