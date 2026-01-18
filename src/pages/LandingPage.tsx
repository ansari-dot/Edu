import React from 'react';
import { ImageSlider } from '../components/ImageSlider';
import { StatsSection } from '../components/StatsSection';
import { FeaturesSection } from '../components/FeaturesSection';
import { HowItWorksSection } from '../components/HowItWorksSection';
import { TopUniversitiesSection } from '../components/TopUniversitiesSection';
import { WhyChooseUsSection } from '../components/WhyChooseUsSection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { CTASection } from '../components/CTASection';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { motion } from 'framer-motion';
export function LandingPage() {
  return <motion.div initial={{
    opacity: 0
  }} animate={{
    opacity: 1
  }} exit={{
    opacity: 0
  }} className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <ImageSlider />
        <StatsSection />
        <HowItWorksSection />
        <FeaturesSection />
        <TopUniversitiesSection />
        <WhyChooseUsSection />
        <TestimonialsSection />
        <CTASection />
      </main>

      <Footer />
    </motion.div>;
}