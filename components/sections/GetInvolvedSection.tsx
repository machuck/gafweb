'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const involvementOptions = [
  {
    id: 'donate',
    title: 'Donate',
    subtitle: 'Support Our Mission',
    description: 'Your contribution directly funds free programs, scholarships, and community outreach initiatives.',
    action: 'Make a Donation',
    icon: '💝',
    benefits: [
      'Tax-deductible receipt',
      'Monthly impact updates',
      'Donor recognition',
      'Annual report access'
    ]
  },
  {
    id: 'volunteer',
    title: 'Volunteer',
    subtitle: 'Join Our Team',
    description: 'Share your skills in arts, technology, education, or administration to help expand our reach.',
    action: 'Apply to Volunteer',
    icon: '❤️',
    benefits: [
      'Flexible scheduling',
      'Skills-based matching',
      'Professional development',
      'Community networking'
    ]
  },
  {
    id: 'partner',
    title: 'Partner',
    subtitle: 'Collaborate with Us',
    description: 'Organizations can partner through sponsorships, venue sharing, or educational collaborations.',
    action: 'Explore Partnerships',
    icon: '🤝',
    benefits: [
      'Brand visibility',
      'Community impact',
      'Employee engagement',
      'CSR opportunities'
    ]
  }
];

export default function GetInvolvedSection() {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });
  
  return (
    <section
      ref={ref}
      id="get-involved"
      className="relative min-h-[70vh] py-20 px-4"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-light mb-4">Get Involved</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Join us in bridging the gap between traditional arts and emerging technologies
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
          {involvementOptions.map((option, index) => (
            <motion.div
              key={option.id}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="group"
            >
              <div className="h-full bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-lg p-4 md:p-8 hover:border-gray-600 transition-all duration-300">
                <div className="text-center mb-6">
                  <div className="text-4xl mb-4">{option.icon}</div>
                  <h3 className="text-xl md:text-2xl font-light mb-2">{option.title}</h3>
                  <p className="text-gray-400 text-sm uppercase tracking-wider mb-4">
                    {option.subtitle}
                  </p>
                </div>
                
                <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-6 text-center">
                  {option.description}
                </p>
                
                <div className="space-y-2 mb-8">
                  {option.benefits.map((benefit, i) => (
                    <div key={i} className="flex items-center text-sm text-gray-400">
                      <span className="w-2 h-2 bg-white rounded-full mr-3"></span>
                      {benefit}
                    </div>
                  ))}
                </div>
                
                <div className="text-center">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {/* Open appropriate modal based on option.id */}}
                    className={`w-full py-3 px-6 rounded-full font-medium transition-all ${
                      option.id === 'donate'
                        ? 'bg-white text-black hover:bg-gray-200'
                        : 'border border-white text-white hover:bg-white hover:text-black'
                    }`}
                  >
                    {option.action}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Call-to-Action Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-gray-900/80 to-gray-800/80 backdrop-blur-sm border border-gray-700 rounded-lg p-4 md:p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-light mb-4">Ready to Get Started?</h3>
            <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-6 max-w-2xl mx-auto">
              Whether you're an artist, technologist, educator, or simply passionate about 
              the intersection of arts and technology, there's a place for you at GAF.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {/* Open newsletter signup */}}
                className="bg-white text-black hover:bg-gray-200 transition px-6 py-3 rounded-full font-medium"
              >
                Subscribe to Newsletter
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {/* Scroll to contact or open contact modal */}}
                className="border border-white text-white hover:bg-white hover:text-black transition px-6 py-3 rounded-full font-medium"
              >
                Contact Us
              </motion.button>
            </div>
          </div>
        </motion.div>
        
        {/* Newsletter Signup Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.8 }}
          id="about"
          className="mt-16 max-w-2xl mx-auto text-center"
        >
          <h3 className="text-xl md:text-2xl font-light mb-4">Stay Connected</h3>
          <p className="text-gray-400 mb-6">
            Get updates on exhibitions, workshops, and opportunities delivered to your inbox.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 bg-gray-900 border border-gray-700 rounded-full px-6 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-gray-500"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-black hover:bg-gray-200 transition px-8 py-3 rounded-full font-medium"
            >
              Subscribe
            </motion.button>
          </div>
          
          <p className="text-xs text-gray-500 mt-4">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </motion.div>
      </div>
    </section>
  );
}