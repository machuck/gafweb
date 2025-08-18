'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function MissionSection() {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });
  
  return (
    <section
      ref={ref}
      id="mission"
      className="relative min-h-[70vh] flex items-center justify-center px-4"
    >
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1 }}
        className="max-w-4xl text-center bg-black/30 backdrop-blur-sm border border-gray-800/50 rounded-lg p-8 md:p-12"
      >
        <h2 className="text-3xl md:text-5xl font-light leading-relaxed text-gray-100">
          Advancing arts through{' '}
          <span className="text-white font-normal">technology</span>,{' '}
          <span className="text-white font-normal">education</span>, and{' '}
          <span className="text-white font-normal">community</span>
        </h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-8 text-lg text-gray-400 max-w-2xl mx-auto"
        >
          Bridging traditional artistry with cutting-edge innovation to create 
          transformative experiences and opportunities for artists and communities worldwide.
        </motion.p>
      </motion.div>
    </section>
  );
}