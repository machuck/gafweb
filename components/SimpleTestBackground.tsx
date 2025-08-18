'use client';

import { motion, useScroll, useTransform } from 'framer-motion';

export default function SimpleTestBackground() {
  const { scrollYProgress } = useScroll();
  
  // Simplified animation transforms
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-black">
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
      
      {/* Virtual Exhibition Gallery Link */}
      <div className="fixed bottom-4 left-4 z-50">
        <button 
          onClick={() => alert('Virtual Exhibition Gallery coming soon!\n\nThe 3D gallery will be deployed as a separate site.\nFor now, you can run it locally from the MVP directory.')}
          className="block bg-black/70 hover:bg-black/90 backdrop-blur-sm border border-gray-600/50 hover:border-gray-400 rounded-lg px-4 py-3 transition-all duration-300 group cursor-pointer"
        >
          <div className="flex items-center space-x-3">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <div>
              <div className="text-white text-sm font-medium group-hover:text-gray-100">
                Virtual Exhibition
              </div>
              <div className="text-gray-400 text-xs group-hover:text-gray-300">
                3D Gallery Experience →
              </div>
            </div>
          </div>
        </button>
      </div>
    </div>
  );
}