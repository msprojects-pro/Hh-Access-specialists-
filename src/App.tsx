/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { GallerySection } from './components/GallerySection';
import { AboutContactSection } from './components/AboutContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>('Driveways');

  const scrollToSection = useCallback((selector: string) => {
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleQuoteClick = useCallback(() => {
    scrollToSection('#contact');
    setTimeout(() => {
      const nameInput = document.getElementById('enquiry-full-name');
      if (nameInput) nameInput.focus({ preventScroll: true });
    }, 450);
  }, [scrollToSection]);

  const handleServiceSelect = useCallback(
    (serviceOption: string) => {
      setSelectedService(serviceOption);
      scrollToSection('#contact');
      setTimeout(() => {
        const nameInput = document.getElementById('enquiry-full-name');
        if (nameInput) nameInput.focus({ preventScroll: true });
      }, 450);
    },
    [scrollToSection]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F7F7F2] text-[#252B27]">
        <Navbar onQuoteClick={handleQuoteClick} />
        <main className="flex-1">
          <HeroSection
            onQuoteClick={handleQuoteClick}
            onExploreWorkClick={() => scrollToSection('#our-work')}
          />
          <ServicesSection onSelectService={handleServiceSelect} />
          <GallerySection onEnquireProject={handleServiceSelect} />
          <AboutContactSection selectedService={selectedService} />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
