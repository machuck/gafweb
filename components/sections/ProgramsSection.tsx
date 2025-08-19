'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useState } from 'react';

const programs = [
  {
    id: 'exhibitions',
    title: 'Arts Exhibitions & Tech-Arts',
    subtitle: 'Immersive Experiences',
    description: 'Traditional galleries meet cutting-edge technology through projection mapping, VR/AR installations, and interactive multimedia experiences.',
    features: ['Projection Mapping', 'VR/AR Experiences', 'Interactive Installations', 'Digital Art Curation']
  },
  {
    id: 'education',
    title: 'Educational Programs',
    subtitle: 'Skills for the Future',
    description: 'Comprehensive workshops and certification programs teaching traditional arts skills alongside AI/ML applications and digital technologies.',
    features: ['Artist Development', 'Tech-Arts Certification', 'AI/ML for Creativity', 'Online Learning Platform']
  },
  {
    id: 'outreach',
    title: 'Community Outreach',
    subtitle: 'Art for Everyone',
    description: 'Free programs ensuring underserved communities have access to arts and technology education through schools and public partnerships.',
    features: ['Free Public Workshops', 'School Partnerships', 'Community Art Projects', 'Accessibility Focus']
  },
  {
    id: 'research',
    title: 'Research & Development',
    subtitle: 'Innovation Lab',
    description: 'Advancing the field through Vision-Language Models, digital preservation techniques, and open-source tool development.',
    features: ['VLM Platform Development', 'Digital Preservation', 'Arts Technology Innovation', 'Academic Collaboration']
  }
];

export default function ProgramsSection() {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });
  
  const [hoveredProgram, setHoveredProgram] = useState<string | null>(null);
  
  return (
    <section
      ref={ref}
      id="programs"
      className="relative min-h-screen py-20 px-4"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-light mb-4">Programs</h2>
          <p className="text-xl text-gray-400">Four integrated pathways to artistic innovation</p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {programs.map((program, index) => (
            <motion.div
              key={program.id}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="group relative"
              onMouseEnter={() => setHoveredProgram(program.id)}
              onMouseLeave={() => setHoveredProgram(null)}
            >
              <div className="h-80 bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-lg p-8 hover:border-gray-600 transition-all duration-300 cursor-pointer">
                <div className="flex flex-col h-full">
                  <div className="flex-grow">
                    <h3 className="text-xl md:text-2xl font-light mb-2">{program.title}</h3>
                    <p className="text-gray-400 text-sm md:text-sm mb-4 uppercase tracking-wider">
                      {program.subtitle}
                    </p>
                    <p className="text-gray-300 text-sm md:text-base mb-6 leading-relaxed">
                      {program.description}
                    </p>
                  </div>
                  
                  {hoveredProgram === program.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="border-t border-gray-700 pt-4"
                    >
                      <ul className="space-y-2">
                        {program.features.map((feature, i) => (
                          <li key={i} className="text-sm text-gray-400 flex items-center">
                            <span className="w-2 h-2 bg-white rounded-full mr-3"></span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                  
                  <div className="flex items-center justify-between mt-4">
                    <button className="text-white hover:text-gray-300 transition text-sm">
                      Learn More →
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}