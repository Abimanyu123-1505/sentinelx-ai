'use client';

import React from 'react';
import Hero from '@/components/landing/hero';
import Features from '@/components/landing/features';
import ThreatTimeline from '@/components/landing/threat-timeline';
import Pricing from '@/components/landing/pricing';
import Footer from '@/components/landing/footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--sx-bg-primary)] text-white overflow-x-hidden">
      <div className="cyber-grid" />
      <div className="particle-bg" />
      <Hero />
      <Features />
      <ThreatTimeline />
      <Pricing />
      <Footer />
    </main>
  );
}
