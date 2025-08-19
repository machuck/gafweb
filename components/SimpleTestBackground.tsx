'use client';

import { motion, useScroll, useTransform } from 'framer-motion';

export default function SimpleTestBackground() {
  const { scrollYProgress } = useScroll();
  
  // Simplified animation transforms
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-black pointer-events-none">
      {/* Base prominent layer - increased opacity */}
      <motion.div 
        className="absolute inset-0 bg-center bg-no-repeat bg-cover"
        style={{
          backgroundImage: 'url(/artworks/xie-caomin-spiral.webp)',
          opacity: 0.95, // Increased from 0.85
          filter: 'contrast(1.3) brightness(0.9)', // Slightly brighter
          scale,
        }}
      />
      
      {/* Simple rotating layer with red tint - TikTok style */}
      <motion.div 
        className="absolute inset-0 bg-center bg-no-repeat bg-cover"
        animate={{ rotate: 360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        style={{
          backgroundImage: 'url(/artworks/xie-caomin-spiral.webp)',
          backgroundSize: '110% 110%',
          opacity: 0.45, // Increased from 0.35
          filter: 'contrast(1.4) brightness(0.7) sepia(100%) saturate(200%) hue-rotate(350deg)', // Brighter
          mixBlendMode: 'multiply',
        }}
      />
      
      {/* Counter-rotating layer with cyan/turquoise tint */}
      <motion.div 
        className="absolute inset-0 bg-center bg-no-repeat bg-cover"
        animate={{ rotate: -360 }}
        transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
        style={{
          backgroundImage: 'url(/artworks/xie-caomin-spiral.webp)',
          backgroundSize: '130% 130%',
          opacity: 0.35, // Increased from 0.25
          filter: 'contrast(1.5) brightness(0.6) sepia(100%) saturate(200%) hue-rotate(180deg)', // Brighter
          mixBlendMode: 'overlay',
        }}
      />
      
      {/* Scroll-responsive layer */}
      <motion.div
        style={{ 
          rotate,
          opacity: useTransform(scrollYProgress, [0, 1], [0.2, 0.5]) // Increased from 0.15, 0.4
        }}
        className="absolute inset-0 bg-center bg-no-repeat bg-cover"
      >
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: 'url(/artworks/xie-caomin-spiral.webp)',
            backgroundSize: '160% 160%',
            backgroundPosition: 'center',
            filter: 'invert(0.1) contrast(1.8) brightness(0.5)', // Brighter
            mixBlendMode: 'color-dodge',
          }}
        />
      </motion.div>
      
      {/* Reduced vignette for more background visibility */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.1) 75%, rgba(0,0,0,0.3) 100%)' // Reduced darkness
        }}
      />
      
      {/* Virtual Exhibition Gallery Link - Move outside animated layers */}
    </div>
  );
}

// Virtual Exhibition Link - Completely separate from background layers
export function VirtualExhibitionLink() {
  return (
    <div 
      className="fixed bottom-4 right-4 z-[9999] pointer-events-auto"
      style={{ 
        position: 'fixed',
        zIndex: 9999,
        pointerEvents: 'auto'
      }}
    >
      <a 
        href="https://splendorous-paletas-5c377d.netlify.app/index.html"
        target="_blank"
        rel="noopener noreferrer"
        className="relative inline-block pointer-events-auto cursor-pointer group"
        style={{ 
          pointerEvents: 'auto',
          cursor: 'pointer',
          zIndex: 9999
        }}
      >
        {/* Black background with rounded corners - Mobile-optimized touch target */}
        <div className="bg-black bg-opacity-80 px-3 py-3 md:px-4 md:py-2 rounded-lg backdrop-blur-sm border border-green-500/30 hover:border-green-400/50 transition-all duration-300 min-w-[44px] min-h-[44px] flex items-center justify-center">
          {/* Flashing green dot */}
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 md:w-2 md:h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-white text-xs md:text-sm font-bold tracking-wide group-hover:text-green-400 transition-colors duration-300 whitespace-nowrap">
              VIRTUAL GALLERY
            </span>
          </div>
        </div>
      </a>
    </div>
  );
}