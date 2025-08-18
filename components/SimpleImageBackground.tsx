'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useState } from 'react';

export default function SimpleImageBackground() {
  const { scrollYProgress } = useScroll();
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  
  // Transform values for animation
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.5]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 0.4, 0.8]);
  
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-gray-900">
      {/* Dark fallback background in case images don't load */}
      
      {/* Actual Xie Caomin Image Background */}
      <motion.div
        style={{ rotate, scale, opacity }}
        className="absolute inset-0"
      >
        {/* Multiple layers of the same image for spiral effect - increased visibility */}
        <div 
          className="absolute inset-0 bg-center bg-no-repeat bg-cover opacity-60"
          style={{
            backgroundImage: 'url(/artworks/xie-caomin-spiral.webp)',
            filter: 'contrast(1.3) brightness(0.8)',
          }}
        />
        
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 bg-center bg-no-repeat bg-cover opacity-40"
          style={{
            backgroundImage: 'url(/artworks/xie-caomin-spiral.webp)',
            backgroundSize: '120% 120%',
            filter: 'contrast(1.4) brightness(0.6)',
          }}
        />
        
        <motion.div 
          animate={{ rotate: -360 }}
          transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 bg-center bg-no-repeat bg-cover opacity-30"
          style={{
            backgroundImage: 'url(/artworks/xie-caomin-spiral.webp)',
            backgroundSize: '150% 150%',
            filter: 'contrast(1.6) brightness(0.4)',
          }}
        />
      </motion.div>
      
      {/* Scroll-responsive overlay for dynamic effects */}
      <motion.div
        style={{ 
          rotate: useTransform(scrollYProgress, [0, 1], [0, 180]),
          opacity: useTransform(scrollYProgress, [0, 1], [0.1, 0.3])
        }}
        className="absolute inset-0"
      >
        <div 
          className="w-full h-full opacity-40"
          style={{
            backgroundImage: 'url(/artworks/xie-caomin-spiral.webp)',
            backgroundSize: '200% 200%',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            filter: 'invert(0.1) contrast(2) brightness(0.4)',
            mixBlendMode: 'overlay'
          }}
        />
      </motion.div>
      
      {/* Lighter vignette to darken edges */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.3) 80%, rgba(0,0,0,0.6) 100%)'
        }}
      />
      
      {/* Hidden img element to preload and check if image loads */}
      <img
        src="/artworks/xie-caomin-spiral.webp"
        alt=""
        className="hidden"
        onLoad={() => {
          setImageLoaded(true);
          console.log('✅ Xie Caomin artwork loaded successfully');
        }}
        onError={() => {
          setImageError(true);
          console.error('❌ Failed to load Xie Caomin artwork');
        }}
      />
      
      {/* Debug info */}
      {process.env.NODE_ENV === 'development' && (
        <div className="fixed bottom-4 left-4 text-white text-xs bg-black/50 p-2 rounded">
          Image: {imageLoaded ? '✅ Loaded' : imageError ? '❌ Error' : '⏳ Loading...'}
        </div>
      )}
    </div>
  );
}