import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, BookOpen, School } from 'lucide-react';

export const RoleSelectionPage: React.FC = () => {
  const navigate = useNavigate();

  const handleRoleSelection = (role: 'student' | 'teacher') => {
    if (role === 'student') {
      navigate('/student-auth');
    } else {
      navigate('/teacher-auth');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center mb-6">
            <h1 className="text-4xl font-bold text-gray-900">Sahayak</h1>
          </div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Welcome to Your Learning Assistant
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Choose your role to get started with personalized learning experience
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {/* Student Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="group"
          >
            <Card className="h-full hover:shadow-lg transition-all duration-300 cursor-pointer border-2 hover:border-blue-300 group-hover:scale-105">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto mb-4 p-4 bg-blue-100 rounded-full group-hover:bg-blue-200 transition-colors">
                  <img 
                    src="/icon-backpack.svg" 
                    alt="Student" 
                    className="w-12 h-12"
                  />
                </div>
                <CardTitle className="text-2xl text-gray-800">A Student</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                
                <ul className="text-sm text-gray-500 space-y-2 mb-8">
                  <li className="flex items-center justify-center">
                    <BookOpen className="w-4 h-4 mr-2" />
                    Interactive Learning
                  </li>
                  <li className="flex items-center justify-center">
                    <Users className="w-4 h-4 mr-2" />
                    Study Groups
                  </li>
                  <li className="flex items-center justify-center">
                    <BookOpen className="w-4 h-4 mr-2" />
                    Progress Tracking
                  </li>
                </ul>
                <Button 
                  onClick={() => handleRoleSelection('student')}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 text-lg font-medium"
                >
                  Continue as Student
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Teacher Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="group"
          >
            <Card className="h-full hover:shadow-lg transition-all duration-300 cursor-pointer border-2 hover:border-green-300 group-hover:scale-105">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto mb-4 p-4 bg-green-100 rounded-full group-hover:bg-green-200 transition-colors">
                  <img 
                    src="/icon-briefcase.svg" 
                    alt="Educator" 
                    className="w-12 h-12"
                  />
                </div>
                <CardTitle className="text-2xl text-gray-800">An Educator</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                
                <ul className="text-sm text-gray-500 space-y-2 mb-8">
                  <li className="flex items-center justify-center">
                    <School className="w-4 h-4 mr-2" />
                    Class Management
                  </li>
                  <li className="flex items-center justify-center">
                    <BookOpen className="w-4 h-4 mr-2" />
                    Content Creation
                  </li>
                  <li className="flex items-center justify-center">
                    <Users className="w-4 h-4 mr-2" />
                    Student Analytics
                  </li>
                </ul>
                <Button 
                  onClick={() => handleRoleSelection('teacher')}
                  className="w-full bg-green-600 hover:bg-green-700 text-white py-3 text-lg font-medium"
                >
                  Continue as Educator
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-8"
        >
          <p className="text-sm text-gray-500">
            New to Sahayak? Your journey to enhanced learning starts here.
          </p>
        </motion.div>
      </div>
    </div>
  );
};
