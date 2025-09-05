import React from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/hooks/useAuth';
import { SupremeAdminDashboard } from '@/components/dashboard/SupremeAdminDashboard';
import { SchoolAdminDashboard } from '@/components/dashboard/SchoolAdminDashboard';
import { Card, CardContent } from '@/components/ui/card';
import { UserX } from 'lucide-react';

export const DashboardPage: React.FC = () => {
  const { user } = useAuth();

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="p-8 text-center">
            <UserX className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
            <h2 className="text-xl font-semibold mb-2">Access Denied</h2>
            <p className="text-muted-foreground">
              Please log in to access the dashboard.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (user.role === 'student') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="p-8 text-center">
            <UserX className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
            <h2 className="text-xl font-semibold mb-2">Dashboard Not Available</h2>
            <p className="text-muted-foreground">
              Students don't have access to administrative dashboards. 
              Please use the Community and Chat features instead.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const getDashboardTitle = (role: string) => {
    switch (role) {
      case 'supreme_admin': return 'Supreme Admin Dashboard';
      case 'school_admin': return 'School Admin Dashboard';
      case 'teacher': return 'Teacher Dashboard';
      default: return 'Dashboard';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            {getDashboardTitle(user.role)}
          </h1>
          <p className="text-muted-foreground">
            Welcome back, {user.name}! Here's what's happening in your institution.
          </p>
        </motion.div>

        {user.role === 'supreme_admin' && <SupremeAdminDashboard />}
        {user.role === 'school_admin' && <SchoolAdminDashboard />}
        {user.role === 'teacher' && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card>
              <CardContent className="p-8 text-center">
                <h2 className="text-xl font-semibold mb-4">Teacher Dashboard Coming Soon</h2>
                <p className="text-muted-foreground">
                  We're building an amazing dashboard for teachers. 
                  In the meantime, explore the Community and Newsletter features!
                </p>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
};