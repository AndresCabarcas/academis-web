import React from 'react';
import Hero from '../components/Hero';
import DashboardPreview from '../components/DashboardPreview';
import Features from '../components/Features';
import Benefits from '../components/Benefits';
import Testimonials from '../components/Testimonials';
import Pricing from '../components/Pricing';
import FAQ from '../components/FAQ';
import Contact from '../components/Contact';

export default function Home() {
    return (
        <>
            <Hero />
            <DashboardPreview />
            <Features />
            <Benefits />
            <Testimonials />
            <Pricing />
            <FAQ />
            <Contact />
        </>
    );
}
