import React from 'react';
import { motion } from 'framer-motion';
import { HeroSection } from '@/components/home/HeroSection';
import { CompanySection } from '@/components/home/CompanySection';
import { AboutSection } from '@/components/home/AboutSection';
import { WhyUsSection } from '@/components/home/WhyUsSection';
import { TrustSection } from '@/components/home/TrustSection';
import { SubscribeSection } from '@/components/home/SubscribeSection';

export const HomePage: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <HeroSection />
      <CompanySection />
      <AboutSection />
      <WhyUsSection />
      <TrustSection />
      <SubscribeSection />
    </motion.div>
  );
};