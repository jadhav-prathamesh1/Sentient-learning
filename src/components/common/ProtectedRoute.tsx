import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { UserRole } from '@/types/user';
import { ProfessionalProfileSetup } from '@/components/profile/ProfessionalProfileSetup';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: UserRole[];
  requireAuth?: boolean;
  requireProfileSetup?: boolean;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  allowedRoles,
  requireAuth = true,
  requireProfileSetup = true
}) => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center">
        <div className="animate-pulse">Loading...</div>
      </div>
    );
  }

  if (requireAuth && !user) {
    return <Navigate to="/" replace />;
  }

  if (allowedRoles && user && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  // Check if teacher needs to complete profile setup
  if (requireProfileSetup && 
      user && 
      (user.role === 'teacher' || user.role === 'school_admin') && 
      !user.teacherProfile?.profileSetupCompleted) {
    return (
      <ProfessionalProfileSetup 
        onComplete={() => window.location.reload()} 
      />
    );
  }

  return <>{children}</>;
};