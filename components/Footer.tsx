'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Link from 'next/link';

export default function Footer() {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });
  
  return (
    <footer
      ref={ref}
      className="relative py-16 px-4 border-t border-gray-800"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-8"
        >
          {/* Organization Info */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-light mb-4">General Arts Foundation</h3>
            <p className="text-gray-400 leading-relaxed mb-6 max-w-md">
              A Georgia-based 501(c)(3) nonprofit organization advancing arts through 
              technology, education, and community engagement.
            </p>
            
            <div className="mb-6">
              <p className="text-sm text-gray-500 mb-2">
                501(c)(3) Tax-Exempt Status Pending
              </p>
              <p className="text-sm text-gray-500">
                EIN: Applied for
              </p>
            </div>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-gray-400 hover:text-white transition p-2 border border-gray-700 rounded-full hover:border-gray-500"
                aria-label="Facebook"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition p-2 border border-gray-700 rounded-full hover:border-gray-500"
                aria-label="Instagram"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.618 5.367 11.986 11.988 11.986s11.987-5.368 11.987-11.986C24.014 5.367 18.635.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.596-3.205-1.533L12.017 8.68l6.772 6.775c-.757.937-1.908 1.533-3.205 1.533H8.449z" />
                </svg>
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition p-2 border border-gray-700 rounded-full hover:border-gray-500"
                aria-label="LinkedIn"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition p-2 border border-gray-700 rounded-full hover:border-gray-500"
                aria-label="YouTube"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="font-medium mb-4">Programs</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <button
                  onClick={() => document.getElementById('programs')?.scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-white transition"
                >
                  Exhibitions & Tech-Arts
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('programs')?.scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-white transition"
                >
                  Educational Programs
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('programs')?.scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-white transition"
                >
                  Community Outreach
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('programs')?.scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-white transition"
                >
                  Research & Development
                </button>
              </li>
            </ul>
          </div>
          
          {/* Resources */}
          <div>
            <h4 className="font-medium mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/AIarts" className="hover:text-white transition">
                  AIarts Platform
                </Link>
              </li>
              <li>
                <Link href="/MVP" className="hover:text-white transition">
                  3D Virtual Gallery
                </Link>
              </li>
              <li>
                <button className="hover:text-white transition">
                  Annual Reports
                </button>
              </li>
              <li>
                <button className="hover:text-white transition">
                  Impact Stories
                </button>
              </li>
            </ul>
          </div>
        </motion.div>
        
        {/* Contact Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.2 }}
          className="mt-12 pt-8 border-t border-gray-800"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-gray-400">
            <div>
              <h5 className="font-medium text-white mb-2">Contact</h5>
              <p>info@generalartsfoundation.org</p>
              <p>(555) 123-4567</p>
            </div>
            <div>
              <h5 className="font-medium text-white mb-2">Location</h5>
              <p>Atlanta, Georgia</p>
              <p>Serving communities statewide</p>
            </div>
            <div>
              <h5 className="font-medium text-white mb-2">Hours</h5>
              <p>Mon-Fri: 9:00 AM - 6:00 PM</p>
              <p>Sat: By appointment</p>
            </div>
          </div>
        </motion.div>
        
        {/* Legal Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.4 }}
          className="mt-8 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500"
        >
          <p>
            © 2025 General Arts Foundation. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <button className="hover:text-gray-300 transition">Privacy Policy</button>
            <button className="hover:text-gray-300 transition">Terms of Service</button>
            <button className="hover:text-gray-300 transition">Accessibility</button>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}