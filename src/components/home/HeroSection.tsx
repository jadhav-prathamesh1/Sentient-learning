import React from 'react';
import { LottieAnimation } from '@/components/common/LottieAnimation';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gray-50">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(0,0,0,0.15) 1px, transparent 0)`,
          backgroundSize: '20px 20px'
        }} />
      </div>

      {/* Full-page Lottie background */}
      <div className="absolute inset-0 w-full h-full z-0 pointer-events-none">
        <LottieAnimation
          animationPath="/animations/heros.json"
          className="w-full h-full object-cover"
        />
      </div>
    </section>
  );
};