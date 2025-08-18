'use client';

import { motion, useScroll, useTransform } from 'framer-motion';

export default function SimpleTestBackground() {
  const { scrollYProgress } = useScroll();
  
  // Simplified animation transforms
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-black">
      {/* Base prominent layer */}
      <motion.div 
        className="absolute inset-0 bg-center bg-no-repeat bg-cover"
        style={{
          backgroundImage: 'url(/artworks/xie-caomin-spiral.webp)',
          opacity: 0.85,
          filter: 'contrast(1.3) brightness(0.8)',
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
          opacity: 0.35,
          filter: 'contrast(1.4) brightness(0.6) sepia(100%) saturate(200%) hue-rotate(350deg)',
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
          opacity: 0.25,
          filter: 'contrast(1.5) brightness(0.5) sepia(100%) saturate(200%) hue-rotate(180deg)',
          mixBlendMode: 'overlay',
        }}
      />
      
      {/* Scroll-responsive layer */}
      <motion.div
        style={{ 
          rotate,
          opacity: useTransform(scrollYProgress, [0, 1], [0.15, 0.4])
        }}
        className="absolute inset-0 bg-center bg-no-repeat bg-cover"
      >
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: 'url(/artworks/xie-caomin-spiral.webp)',
            backgroundSize: '160% 160%',
            backgroundPosition: 'center',
            filter: 'invert(0.1) contrast(1.8) brightness(0.4)',
            mixBlendMode: 'color-dodge',
          }}
        />
      </motion.div>
      
      {/* Subtle vignette */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.15) 70%, rgba(0,0,0,0.5) 100%)'
        }}
      />
      
      {/* Debug info */}
      <div className="fixed bottom-4 left-4 text-white text-xs bg-black/50 p-2 rounded z-50">
        Background: TikTok-style red/turquoise rotating animations
      </div>
    </div>
  );
}