'use client';

import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useEffect } from 'react';

const impactStats = [
  {
    id: 'participants',
    value: 2000,
    label: 'Participants',
    suffix: '+',
    description: 'Artists and students reached through our programs'
  },
  {
    id: 'communities',
    value: 15,
    label: 'Communities',
    suffix: '+',
    description: 'Georgia communities with active GAF programs'
  },
  {
    id: 'artists',
    value: 50,
    label: 'Artists',
    suffix: '+',
    description: 'Professional artists supported and showcased'
  },
  {
    id: 'partners',
    value: 10,
    label: 'Partners',
    suffix: '+',
    description: 'Educational and cultural institutions collaborating'
  }
];

function AnimatedCounter({ value, suffix, inView }: { value: number; suffix: string; inView: boolean }) {
  const motionValue = useMotionValue(0);
  const rounded = useTransform(motionValue, latest => Math.round(latest));
  
  useEffect(() => {
    if (inView) {
      const controls = animate(motionValue, value, {
        duration: 2,
        ease: "easeOut"
      });
      
      return controls.stop;
    }
  }, [motionValue, value, inView]);
  
  return (
    <div className="text-4xl md:text-6xl font-light">
      <motion.span>{rounded}</motion.span>
      <span>{suffix}</span>
    </div>
  );
}

export default function ImpactSection() {
  const [ref, inView] = useInView({
    threshold: 0.5,
    triggerOnce: true,
  });
  
  return (
    <section
      ref={ref}
      id="impact"
      className="relative min-h-[60vh] py-20 px-4"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-light mb-4">Our Impact</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Measurable results from our commitment to advancing arts through technology
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {impactStats.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="text-center"
            >
              <motion.div
                className="mb-4"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <AnimatedCounter 
                  value={stat.value} 
                  suffix={stat.suffix} 
                  inView={inView} 
                />
                <h3 className="text-xl font-light mt-2 mb-4">{stat.label}</h3>
              </motion.div>
              <p className="text-gray-400 text-sm leading-relaxed max-w-xs mx-auto">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.8 }}
          className="text-center mt-16"
        >
          <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-lg p-8 max-w-3xl mx-auto">
            <h3 className="text-2xl font-light mb-4">Growing Impact</h3>
            <p className="text-gray-300 leading-relaxed">
              Since our founding, we've seen consistent growth in community engagement, 
              artist development, and technological innovation. Our programs have directly 
              contributed to job placement, skill development, and cultural enrichment 
              across Georgia communities.
            </p>
            <motion.div
              className="mt-6 flex justify-center"
              whileHover={{ scale: 1.02 }}
            >
              <button 
                onClick={() => {/* Open about/impact details modal */}}
                className="border border-white text-white hover:bg-white hover:text-black transition px-6 py-3 rounded-full"
              >
                View Impact Report
              </button>
            </motion.div>
          </div>
        </motion.div>
        
        {/* Visual background elements */}
        <div className="absolute inset-0 pointer-events-none opacity-5">
          <div className="absolute top-20 left-10 w-32 h-32 border border-white rounded-full"></div>
          <div className="absolute bottom-20 right-10 w-24 h-24 border border-white rounded-full"></div>
          <div className="absolute top-1/2 left-1/4 w-16 h-16 border border-white rounded-full"></div>
          <div className="absolute bottom-1/3 right-1/4 w-20 h-20 border border-white rounded-full"></div>
        </div>
      </div>
    </section>
  );
}