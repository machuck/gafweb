'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Link from 'next/link';

export default function FeaturedSection() {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });
  
  return (
    <section
      ref={ref}
      id="featured"
      className="relative min-h-[80vh] py-20 px-4"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-light mb-4">Featured Projects</h2>
          <p className="text-xl text-gray-400">Experience our signature platforms</p>
        </motion.div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* AIarts Platform */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
            className="group"
          >
            <Link href="/AIarts" className="block">
              <div className="relative h-96 bg-gradient-to-br from-purple-900/30 to-blue-900/30 rounded-lg overflow-hidden border border-gray-800 hover:border-purple-500/50 transition-all duration-300">
                <div className="absolute inset-0 bg-black/40"></div>
                <div className="relative z-10 p-8 h-full flex flex-col justify-end">
                  <div className="mb-4">
                    <span className="px-3 py-1 bg-purple-600/30 text-purple-200 text-xs rounded-full">
                      AI/ML Platform
                    </span>
                  </div>
                  <h3 className="text-3xl font-light mb-4">AIarts Platform</h3>
                  <p className="text-gray-300 mb-6 leading-relaxed">
                    Vision-Language Models for artistic analysis and creative inspiration. 
                    Compare and explore artworks with AI-powered insights.
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-purple-300 text-sm">Launch Platform →</span>
                    <div className="flex space-x-2">
                      <span className="px-2 py-1 bg-gray-800 text-gray-300 text-xs rounded">VLM</span>
                      <span className="px-2 py-1 bg-gray-800 text-gray-300 text-xs rounded">Streamlit</span>
                      <span className="px-2 py-1 bg-gray-800 text-gray-300 text-xs rounded">MLX</span>
                    </div>
                  </div>
                </div>
                
                {/* Animated background pattern */}
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute top-10 left-10 w-20 h-20 border border-purple-400 rounded-full animate-pulse"></div>
                  <div className="absolute bottom-20 right-10 w-16 h-16 border border-blue-400 rounded-full animate-pulse delay-75"></div>
                  <div className="absolute top-1/2 left-1/2 w-12 h-12 border border-cyan-400 rounded-full animate-pulse delay-150"></div>
                </div>
              </div>
            </Link>
          </motion.div>
          
          {/* MVP Virtual Gallery */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.4 }}
            className="group"
          >
            <Link href="/MVP" className="block">
              <div className="relative h-96 bg-gradient-to-br from-orange-900/30 to-red-900/30 rounded-lg overflow-hidden border border-gray-800 hover:border-orange-500/50 transition-all duration-300">
                <div className="absolute inset-0 bg-black/40"></div>
                <div className="relative z-10 p-8 h-full flex flex-col justify-end">
                  <div className="mb-4">
                    <span className="px-3 py-1 bg-orange-600/30 text-orange-200 text-xs rounded-full">
                      3D Experience
                    </span>
                  </div>
                  <h3 className="text-3xl font-light mb-4">Virtual Gallery</h3>
                  <p className="text-gray-300 mb-6 leading-relaxed">
                    Immersive 3D virtual art gallery with advanced navigation, 
                    mobile gyroscope support, and persistent artwork collections.
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-orange-300 text-sm">Enter Gallery →</span>
                    <div className="flex space-x-2">
                      <span className="px-2 py-1 bg-gray-800 text-gray-300 text-xs rounded">Babylon.js</span>
                      <span className="px-2 py-1 bg-gray-800 text-gray-300 text-xs rounded">WebGL</span>
                      <span className="px-2 py-1 bg-gray-800 text-gray-300 text-xs rounded">PWA</span>
                    </div>
                  </div>
                </div>
                
                {/* Animated background pattern */}
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute top-16 right-16 w-24 h-1 bg-orange-400 animate-pulse"></div>
                  <div className="absolute bottom-32 left-16 w-1 h-24 bg-red-400 animate-pulse delay-75"></div>
                  <div className="absolute top-1/3 left-1/3 w-16 h-1 bg-yellow-400 animate-pulse delay-150"></div>
                  <div className="absolute bottom-1/3 right-1/3 w-1 h-16 bg-orange-400 animate-pulse delay-300"></div>
                </div>
              </div>
            </Link>
          </motion.div>
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-gray-400 max-w-2xl mx-auto">
            These platforms showcase our commitment to bridging traditional arts with 
            emerging technologies, providing innovative tools for artists, educators, and art enthusiasts.
          </p>
        </motion.div>
      </div>
    </section>
  );
}