import React from 'react';
import { motion } from 'framer-motion';
import { LottieAnimation } from '@/components/common/LottieAnimation';

export const Error404Page: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center p-4">
      <div className="text-center max-w-2xl mx-auto">
        {/* Animation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <LottieAnimation
            animationPath="/animations/error404.json"
            className="w-full max-w-lg h-auto mx-auto"
          />
        </motion.div>

      </div>
    </div>
  );
};