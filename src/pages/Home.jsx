import React, { useState } from 'react';
import Hero from '../components/Hero';
import DashboardPreview from '../components/DashboardPreview';
import Features from '../components/Features';
import Benefits from '../components/Benefits';
import Testimonials from '../components/Testimonials';
import Pricing from '../components/Pricing';
import FAQ from '../components/FAQ';
import Contact from '../components/Contact';

export default function Home() {
  const [selectedPlan, setSelectedPlan] = useState('Pro');

  return (
    <>
      <Hero />
      <DashboardPreview />
      <Features />
      <Benefits />
      <Testimonials />
      <Pricing onSelectPlan={setSelectedPlan} />
      <FAQ />
      <Contact selectedPlan={selectedPlan} />
    </>
  );
}
