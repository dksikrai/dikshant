'use client';

import React from 'react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import HeroSection from '@/components/sections/HeroSection.jsx';
import StatsSection from '@/components/sections/StatsSection.jsx';
import WorkWithMeSection from '@/components/sections/WorkWithMeSection.jsx';
import ServicesSection from '@/components/sections/ServicesSection.jsx';
import AboutSection from '@/components/sections/AboutSection.jsx';
import ClientProjectsSection from '@/components/sections/ClientProjectsSection.jsx';
import EngagementSection from '@/components/sections/EngagementSection.jsx';
import CareerSection from '@/components/sections/CareerSection.jsx';
import FAQSection from '@/components/sections/FAQSection.jsx';
import ContactSection from '@/components/sections/ContactSection.jsx';

// Decorative only: mount after first paint, desktop-class devices only (keeps LCP/TBT clean).
const useDeferredDecor = () => {
  const [ready, setReady] = React.useState(false);
  React.useEffect(() => {
    if (window.matchMedia('(max-width: 1023px)').matches) return undefined;
    const idle = window.requestIdleCallback || ((cb) => setTimeout(cb, 1500));
    const cancel = window.cancelIdleCallback || clearTimeout;
    const id = idle(() => setReady(true), { timeout: 3000 });
    return () => cancel(id);
  }, []);
  return ready;
};

/**
 * Every section is server-rendered into the HTML (no lazy loading), so crawlers and
 * no-JS visitors receive the full page content in the first response.
 */
const HomePage = () => {
  const showDecor = useDeferredDecor();
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[10000] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>

      <Header />

      <main id="main" tabIndex={-1} className="flex-grow relative z-10 focus:outline-none">
        <HeroSection />
        <StatsSection />
        <WorkWithMeSection />
        <ServicesSection />
        <AboutSection />
        <ClientProjectsSection />
        <EngagementSection />
        <CareerSection />
        <FAQSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
};

export default HomePage;
