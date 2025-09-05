import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="container mx-auto px-4 py-20">
        <div className="text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-gray-900">
              About Sentient AI
            </h2>
            <p className="text-xl text-gray-600 mb-12 leading-relaxed">
              We're on a mission to revolutionize primary education in India through AI-
              powered learning companions that make learning personal, engaging, and 
              effective.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-left"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Target className="h-4 w-4 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Our Mission</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                To democratize quality education by creating AI-powered learning 
                companions that adapt to every child's unique learning style, 
                making education more personalized, engaging, and effective for 
                students across India.
              </p>
              <p className="text-gray-600 leading-relaxed mt-4">
                We believe that every child deserves access to world-class education, 
                regardless of their location, economic background, or learning differences. 
                Our AI companions bridge the gap between traditional teaching methods and 
                modern learning needs.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-left"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                  <Eye className="h-4 w-4 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Our Vision</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                To become India's leading educational technology platform, 
                empowering millions of students with AI-driven personalized 
                learning experiences that foster creativity, critical thinking, and 
                lifelong learning.
              </p>
              <p className="text-gray-600 leading-relaxed mt-4">
                We envision a future where every Indian child has access to a personal AI 
                tutor that understands their strengths, challenges, and interests, helping 
                them reach their full potential while maintaining the joy of learning.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};