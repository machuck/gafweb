'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useState } from 'react';

const exhibitions = [
  {
    id: 1,
    title: 'Virtual Gallery MVP',
    date: 'Available Now',
    location: 'Online Virtual Space',
    type: '3D Virtual',
    description: 'Immersive 3D virtual art gallery with advanced navigation and mobile support',
    status: 'current',
    image: '/artworks/xie-caomin-spiral.webp',
    link: 'https://splendorous-paletas-5c377d.netlify.app/index.html'
  },
  {
    id: 2,
    title: 'Digital Renaissance',
    date: 'March 15 - June 20, 2025',
    location: 'GAF Gallery Space',
    type: 'Physical + VR',
    description: 'Classical masterpieces reimagined through AI and projection mapping',
    status: 'upcoming',
    image: '/artworks/xie-caomin-spiral.webp'
  },
  {
    id: 3,
    title: 'Community Voices',
    date: 'February 1 - March 10, 2025',
    location: 'Online + Local Schools',
    type: 'Hybrid',
    description: 'Student artwork celebrating cultural diversity through technology',
    status: 'upcoming',
    image: '/artworks/xie-caomin-spiral.webp'
  },
  {
    id: 4,
    title: 'Interactive Landscapes',
    date: 'January 12 - February 28, 2025',
    location: 'Public Installation',
    type: 'Interactive',
    description: 'Touch-responsive art installations in downtown spaces',
    status: 'current',
    image: '/artworks/xie-caomin-spiral.webp'
  }
];

const events = [
  {
    id: 1,
    title: 'AI Art Workshop',
    date: 'January 25, 2025',
    time: '2:00 PM - 5:00 PM',
    type: 'Workshop',
    capacity: '20 participants',
    price: 'Free'
  },
  {
    id: 2,
    title: 'Tech-Arts Certification Info Session',
    date: 'February 5, 2025',
    time: '7:00 PM - 8:30 PM',
    type: 'Information',
    capacity: 'Unlimited',
    price: 'Free'
  },
  {
    id: 3,
    title: 'Artist Residency Applications Open',
    date: 'March 1, 2025',
    time: 'Online',
    type: 'Application',
    capacity: '10 residents',
    price: 'Stipend provided'
  }
];

export default function ExhibitionsSection() {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });
  
  const [activeTab, setActiveTab] = useState<'exhibitions' | 'events'>('exhibitions');
  
  return (
    <section
      ref={ref}
      id="exhibitions"
      className="relative py-20 px-4"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-light mb-4">Exhibitions & Events</h2>
          <p className="text-xl text-gray-400">Discover our latest showcases and upcoming opportunities</p>
        </motion.div>
        
        {/* Tab Navigation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.2 }}
          className="flex justify-center mb-12"
        >
          <div className="flex bg-gray-900 rounded-full p-1">
            <button
              onClick={() => setActiveTab('exhibitions')}
              className={`px-6 py-3 rounded-full transition-all ${
                activeTab === 'exhibitions'
                  ? 'bg-white text-black'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Exhibitions
            </button>
            <button
              onClick={() => setActiveTab('events')}
              className={`px-6 py-3 rounded-full transition-all ${
                activeTab === 'events'
                  ? 'bg-white text-black'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Events
            </button>
          </div>
        </motion.div>
        
        {/* Exhibitions Tab */}
        {activeTab === 'exhibitions' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {exhibitions.map((exhibition, index) => (
              <motion.div
                key={exhibition.id}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="group cursor-pointer"
                onClick={() => {
                  if (exhibition.link) {
                    window.open(exhibition.link, '_blank');
                  } else {
                    // Open exhibition modal
                  }
                }}
              >
                <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-lg overflow-hidden hover:border-gray-600 transition-all duration-300">
                  <div className="h-48 bg-gradient-to-br from-gray-800 to-gray-900 relative overflow-hidden">
                    <div className="absolute top-4 right-4">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        exhibition.status === 'current' 
                          ? 'bg-green-600 text-green-100' 
                          : 'bg-blue-600 text-blue-100'
                      }`}>
                        {exhibition.status === 'current' ? 'Now Showing' : 'Coming Soon'}
                      </span>
                    </div>
                    <div className="absolute bottom-4 left-4">
                      <span className="px-2 py-1 bg-black/70 text-white text-xs rounded">
                        {exhibition.type}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-light mb-2">{exhibition.title}</h3>
                    <p className="text-gray-400 text-sm mb-2">{exhibition.date}</p>
                    <p className="text-gray-400 text-sm mb-4">{exhibition.location}</p>
                    <p className="text-gray-300 text-sm leading-relaxed mb-4">
                      {exhibition.description}
                    </p>
                    <button className="text-white hover:text-gray-300 transition text-sm">
                      {exhibition.link ? 'Visit Gallery →' : 'Learn More →'}
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
        
        {/* Events Tab */}
        {activeTab === 'events' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            {events.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: -50 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-lg p-6 hover:border-gray-600 transition-all duration-300 cursor-pointer"
                onClick={() => {/* Open event registration modal */}}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between">
                  <div className="flex-grow">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-light">{event.title}</h3>
                      <span className="px-2 py-1 bg-gray-800 text-gray-300 text-xs rounded">
                        {event.type}
                      </span>
                    </div>
                    <div className="flex flex-col md:flex-row md:items-center gap-4 text-gray-400 text-sm">
                      <span>{event.date}</span>
                      <span>{event.time}</span>
                      <span>{event.capacity}</span>
                      <span className="text-green-400">{event.price}</span>
                    </div>
                  </div>
                  <button className="bg-white text-black px-6 py-2 rounded-full hover:bg-gray-200 transition mt-4 md:mt-0">
                    Register
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}