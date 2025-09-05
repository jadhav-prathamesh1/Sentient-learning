import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Brain, 
  Users, 
  BarChart3, 
  FileText, 
  MessageSquare, 
  Shield,
  Globe,
  Zap,
  Calendar,
  BookOpen,
  Video,
  Settings
} from 'lucide-react';

export const FeaturesPage: React.FC = () => {
  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Learning',
      description: 'Intelligent tutoring system that adapts to individual learning styles and provides personalized recommendations.',
      category: 'AI & Intelligence',
      highlights: ['Personalized Learning Paths', 'Automated Assessments', 'Smart Content Recommendations']
    },
    {
      icon: Users,
      title: 'Multi-School Management',
      description: 'Comprehensive platform for managing multiple educational institutions from a single dashboard.',
      category: 'Administration',
      highlights: ['Centralized Control', 'Role-Based Access', 'Cross-Institution Analytics']
    },
    {
      icon: MessageSquare,
      title: 'Intelligent Chat System',
      description: 'Advanced messaging platform with integrated AI assistants and real-time collaboration features.',
      category: 'Communication',
      highlights: ['Dual AI Models', 'File Sharing', 'Group Discussions']
    },
    {
      icon: BarChart3,
      title: 'Advanced Analytics',
      description: 'Deep insights into student performance, institutional metrics, and learning outcomes.',
      category: 'Analytics',
      highlights: ['Performance Tracking', 'Predictive Insights', 'Custom Reports']
    },
    {
      icon: FileText,
      title: 'Newsletter System',
      description: 'Streamlined communication system for announcements, newsletters, and important updates.',
      category: 'Communication',
      highlights: ['Rich Text Editor', 'Scheduled Publishing', 'Priority Levels']
    },
    {
      icon: Shield,
      title: 'Enterprise Security',
      description: 'Bank-grade security with advanced encryption and compliance with educational data standards.',
      category: 'Security',
      highlights: ['End-to-End Encryption', 'FERPA Compliant', 'Regular Security Audits']
    },
    {
      icon: Globe,
      title: 'Global Accessibility',
      description: 'Multi-language support and accessibility features ensuring inclusive education.',
      category: 'Accessibility',
      highlights: ['Multi-Language Support', 'Screen Reader Compatible', 'Mobile Optimized']
    },
    {
      icon: Calendar,
      title: 'Smart Scheduling',
      description: 'Intelligent calendar system with automated conflict resolution and resource allocation.',
      category: 'Organization',
      highlights: ['Automated Scheduling', 'Resource Management', 'Conflict Detection']
    },
    {
      icon: Video,
      title: 'Virtual Classrooms',
      description: 'Integrated video conferencing with interactive tools for remote and hybrid learning.',
      category: 'Learning',
      highlights: ['HD Video Streaming', 'Interactive Whiteboards', 'Recording Capabilities']
    },
    {
      icon: BookOpen,
      title: 'Digital Library',
      description: 'Comprehensive digital resource library with search, categorization, and sharing features.',
      category: 'Resources',
      highlights: ['Advanced Search', 'Resource Sharing', 'Version Control']
    },
    {
      icon: Zap,
      title: 'API Integration',
      description: 'Robust API system for seamless integration with existing educational tools and platforms.',
      category: 'Integration',
      highlights: ['RESTful APIs', 'Webhook Support', 'Third-party Integrations']
    },
    {
      icon: Settings,
      title: 'Customization Engine',
      description: 'Flexible customization options to tailor the platform to your institution\'s specific needs.',
      category: 'Customization',
      highlights: ['Theme Customization', 'Workflow Builder', 'Custom Fields']
    }
  ];

  const categories = [...new Set(features.map(f => f.category))];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4 py-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Platform{' '}
            <span className="bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
              Features
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover the comprehensive suite of tools designed to revolutionize 
            education and streamline institutional management.
          </p>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {categories.map((category) => (
            <Badge key={category} variant="secondary" className="px-4 py-2 text-sm">
              {category}
            </Badge>
          ))}
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="h-full"
              >
                <Card className="h-full hover:shadow-xl transition-all duration-300 bg-white/80 backdrop-blur-sm">
                  <CardHeader>
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="w-14 h-14 rounded-xl bg-gradient-to-r from-primary to-purple-600 flex items-center justify-center mb-4"
                    >
                      <Icon className="h-7 w-7 text-white" />
                    </motion.div>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-xl">{feature.title}</CardTitle>
                      <Badge variant="outline" className="text-xs">
                        {feature.category}
                      </Badge>
                    </div>
                    <CardDescription className="leading-relaxed">
                      {feature.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {feature.highlights.map((highlight) => (
                        <div key={highlight} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                          {highlight}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};