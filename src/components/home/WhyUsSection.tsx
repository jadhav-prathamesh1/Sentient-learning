import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Shield, 
  Clock, 
  Users, 
  BarChart3, 
  Zap, 
  Heart,
  Globe,
  Award
} from 'lucide-react';

export const WhyUsSection: React.FC = () => {
  const reasons = [
    {
      icon: Shield,
      title: 'Enterprise Security',
      description: 'Bank-grade encryption and compliance with educational data privacy standards',
      gradient: 'from-green-500 to-emerald-600'
    },
    {
      icon: Clock,
      title: '24/7 Support',
      description: 'Round-the-clock technical support and educational consultancy services',
      gradient: 'from-blue-500 to-cyan-600'
    },
    {
      icon: Users,
      title: 'Collaborative Learning',
      description: 'Foster teamwork with advanced group features and real-time collaboration tools',
      gradient: 'from-purple-500 to-violet-600'
    },
    {
      icon: BarChart3,
      title: 'Advanced Analytics',
      description: 'Deep insights into learning patterns and institutional performance metrics',
      gradient: 'from-orange-500 to-red-600'
    },
    {
      icon: Zap,
      title: 'Lightning Performance',
      description: 'Optimized infrastructure ensuring instant access and seamless user experience',
      gradient: 'from-yellow-500 to-orange-600'
    },
    {
      icon: Heart,
      title: 'Student-Centric',
      description: 'Designed with students at heart, promoting engagement and academic success',
      gradient: 'from-pink-500 to-rose-600'
    },
    {
      icon: Globe,
      title: 'Global Reach',
      description: 'Multi-language support and cultural adaptability for worldwide deployment',
      gradient: 'from-indigo-500 to-blue-600'
    },
    {
      icon: Award,
      title: 'Proven Excellence',
      description: 'Trusted by leading educational institutions with measurable success outcomes',
      gradient: 'from-emerald-500 to-green-600'
    }
  ];

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Why Choose{' '}
            <span className="bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
              EduPlatform?
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover what makes us the preferred choice for educational institutions worldwide. 
            Our commitment to excellence drives every feature we build.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="h-full"
              >
                <Card className="h-full hover:shadow-xl transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm">
                  <CardHeader className="text-center pb-4">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className={`w-16 h-16 rounded-xl bg-gradient-to-r ${reason.gradient} flex items-center justify-center mx-auto mb-4`}
                    >
                      <Icon className="h-8 w-8 text-white" />
                    </motion.div>
                    <CardTitle className="text-xl">{reason.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-center leading-relaxed">
                      {reason.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};