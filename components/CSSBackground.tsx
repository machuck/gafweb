'use client';

import { motion, useScroll, useTransform } from 'framer-motion';

export default function CSSBackground() {
  const { scrollYProgress } = useScroll();
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.5]);
  
  return (
    <div className="fixed inset-0 -z-10 bg-black overflow-hidden">
      {/* Base animated patterns */}
      <motion.div
        style={{ rotate, scale }}
        className="absolute inset-0 opacity-30"
      >
        {/* Spiral pattern inspired by Xie Caomin */}
        <div 
          className="w-full h-full"
          style={{
            background: `
              radial-gradient(circle at 30% 30%, rgba(70, 80, 90, 0.3) 2px, transparent 2px),
              radial-gradient(circle at 70% 70%, rgba(90, 100, 110, 0.2) 1px, transparent 1px),
              radial-gradient(circle at 20% 80%, rgba(60, 70, 80, 0.25) 3px, transparent 3px),
              radial-gradient(circle at 80% 20%, rgba(80, 90, 100, 0.15) 2px, transparent 2px)
            `,
            backgroundSize: '100px 100px, 150px 150px, 200px 200px, 120px 120px',
            backgroundPosition: '0 0, 50px 50px, 25px 25px, 75px 75px'
          }}
        />
      </motion.div>
      
      {/* Rotating geometric shapes */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 opacity-20"
      >
        <div 
          className="w-full h-full"
          style={{
            background: `
              conic-gradient(from 0deg at 50% 50%, 
                transparent 0deg, 
                rgba(100, 110, 120, 0.1) 30deg, 
                transparent 60deg,
                rgba(80, 90, 100, 0.15) 90deg,
                transparent 120deg,
                rgba(120, 130, 140, 0.08) 150deg,
                transparent 180deg,
                rgba(90, 100, 110, 0.12) 210deg,
                transparent 240deg,
                rgba(110, 120, 130, 0.1) 270deg,
                transparent 300deg,
                rgba(70, 80, 90, 0.18) 330deg,
                transparent 360deg
              )
            `
          }}
        />
      </motion.div>
      
      {/* Scroll-responsive overlay */}
      <motion.div
        style={{ 
          opacity: useTransform(scrollYProgress, [0, 0.5, 1], [0.1, 0.3, 0.1]),
          scale: useTransform(scrollYProgress, [0, 1], [1, 1.2])
        }}
        className="absolute inset-0"
      >
        <div 
          className="w-full h-full"
          style={{
            background: `
              repeating-linear-gradient(
                45deg,
                transparent 0px,
                rgba(100, 110, 120, 0.05) 2px,
                transparent 4px,
                transparent 20px
              ),
              repeating-linear-gradient(
                -45deg,
                transparent 0px,
                rgba(80, 90, 100, 0.08) 1px,
                transparent 3px,
                transparent 25px
              )
            `
          }}
        />
      </motion.div>
      
      {/* Animated noise/grain effect */}
      <motion.div
        animate={{ 
          opacity: [0.02, 0.05, 0.02],
          scale: [1, 1.01, 1] 
        }}
        transition={{ 
          duration: 4, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        className="absolute inset-0"
        style={{
          background: `
            url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.4'/%3E%3C/svg%3E")
          `,
          mixBlendMode: 'overlay'
        }}
      />
      
      {/* Vignette effect */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.8) 100%)'
        }}
      />
    </div>
  );
}