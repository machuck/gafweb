'use client';

import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import dynamic from 'next/dynamic';
import Navigation from '@/components/Navigation';
import HeroSection from '@/components/sections/HeroSection';
import MissionSection from '@/components/sections/MissionSection';
import ProgramsSection from '@/components/sections/ProgramsSection';
import FeaturedSection from '@/components/sections/FeaturedSection';
import ExhibitionsSection from '@/components/sections/ExhibitionsSection';
import ImpactSection from '@/components/sections/ImpactSection';
import GetInvolvedSection from '@/components/sections/GetInvolvedSection';
import Footer from '@/components/Footer';

// Import simple image background for testing
import SimpleImageBackground from '@/components/SimpleImageBackground';
import SimpleTestBackground, { VirtualExhibitionLink } from '@/components/SimpleTestBackground';

// Dynamic import for WebGL to avoid SSR issues (fallback)
const WebGLBackground = dynamic(() => import('@/components/WebGLBackground'), {
  ssr: false,
  loading: () => <div className="fixed inset-0 bg-black -z-10" />
});

export default function Home() {
  const { scrollY } = useScroll();
  const backgroundOpacity = useTransform(scrollY, [0, 300], [1, 0.3]);
  
  return (
    <main className="relative min-h-screen text-white">
      {/* Simple test background - no motion */}
      <SimpleTestBackground />
      
      {/* WebGL Background with Xie Caomin artwork (disabled for debugging) */}
      {/* <WebGLBackground /> */}
      
      {/* Fixed Navigation */}
      <Navigation />
      
      {/* Main Content Sections */}
      <div className="relative z-10">
        {/* Section 1: Hero - 100vh */}
        <HeroSection />
        
        {/* Section 2: Mission - 70vh */}
        <MissionSection />
        
        {/* Section 3: Four Programs - 100vh */}
        <ProgramsSection />
        
        {/* Section 4: Featured Projects (AIarts & MVP) - 80vh */}
        <FeaturedSection />
        
        {/* Section 5: Exhibitions/Events - auto height */}
        <ExhibitionsSection />
        
        {/* Section 6: Impact Numbers - 60vh */}
        <ImpactSection />
        
        {/* Section 7: Get Involved - 70vh */}
        <GetInvolvedSection />
        
        {/* Section 8: Footer - auto height */}
        <Footer />
      </div>
      
      {/* Modals will be rendered here via Portal */}
      <div id="modal-root" />
      
      {/* Virtual Exhibition Link - completely separate from background layers */}
      <VirtualExhibitionLink />
    </main>
  );
}
