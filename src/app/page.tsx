'use client';

import React from 'react';
import Header from '@/components/Header';
import HeroSection from './components/HeroSection';
import FeaturesBento from './components/FeaturesBento';
import SecuritySection from './components/SecuritySection';
import BankingModules from './components/BankingModules';
import FAQSection from './components/FAQSection';
import CTASection from './components/CTASection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1 flex flex-col">
        <HeroSection />
        <FeaturesBento />
        <SecuritySection />
        <BankingModules />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
