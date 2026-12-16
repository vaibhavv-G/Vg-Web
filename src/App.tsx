/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useCallback, useEffect, useState} from 'react';
import {SectionId} from './data/agencyData';
import {Navbar} from './components/Navbar';
import {Footer} from './components/Footer';
import {FloatingWhatsApp} from './components/FloatingWhatsApp';
import {HeroSection} from './sections/HeroSection';
import {AboutSection} from './sections/AboutSection';
import {ServicesSection} from './sections/ServicesSection';
import {PortfolioSection} from './sections/PortfolioSection';
import {PricingSection} from './sections/PricingSection';
import {FaqSection} from './sections/FaqSection';
import {ContactSection} from './sections/ContactSection';

const SECTION_IDS: SectionId[] = [
  'home',
  'about',
  'services',
  'portfolio',
  'pricing',
  'faq',
  'contact',
];

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [selectedPackage, setSelectedPackage] = useState<string>('PROFESSIONAL (₹2,499)');

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );

    if (elements.length === 0) return;

    const visibleSections = new Set<SectionId>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.id as SectionId;
          if (entry.isIntersecting) {
            visibleSections.add(id);
          } else {
            visibleSections.delete(id);
          }
        });

        const firstVisible = SECTION_IDS.find((id) => visibleSections.has(id));
        if (firstVisible) {
          setActiveSection(firstVisible);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const handleSelectPackageForContact = useCallback((packageLabel: string) => {
    setSelectedPackage(packageLabel);
    const contactElement = document.getElementById('contact');
    if (contactElement) {
      contactElement.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#090909] text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[#8B2FE8] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar activeSection={activeSection} />

      <main id="main-content" className="flex-1">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <PortfolioSection />
        <PricingSection onSelectPackageForContact={handleSelectPackageForContact} />
        <FaqSection />
        <ContactSection preselectedPackage={selectedPackage} />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
