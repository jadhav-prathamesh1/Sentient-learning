import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { AuthContext, useAuthProvider } from '@/hooks/useAuth';
import { Layout } from '@/components/layout/Layout';
import { ProtectedRoute } from '@/components/common/ProtectedRoute';
import { Toaster } from '@/components/ui/sonner';

// Pages
import { HomePage } from '@/pages/HomePage';
import { RoleSelectionPage } from '@/pages/RoleSelectionPage';
import { StudentAuthPage } from '@/pages/StudentAuthPage';
import { TeacherAuthPage } from '@/pages/TeacherAuthPage';
import { FeaturesPage } from '@/pages/FeaturesPage';
import { ChatInterface } from '@/components/chat/ChatInterface';
import { CommunityPage } from '@/pages/CommunityPage';
import { NewslettersPage } from '@/pages/NewslettersPage';
import { ContactPage } from '@/pages/ContactPage';
import { DashboardPage } from '@/pages/DashboardPage';
import { SettingsPage } from '@/pages/SettingsPage';
import { Error404Page } from '@/pages/Error404Page';

function App() {
  const authProviderValue = useAuthProvider();

  return (
    <AuthContext.Provider value={authProviderValue}>
      <Router>
        <div className="App">
          <AnimatePresence mode="wait">
            <Routes>
              {/* Role Selection as Landing Page */}
              <Route path="/" element={<RoleSelectionPage />} />
              
              {/* Authentication Routes */}
              <Route path="/student-auth" element={<StudentAuthPage />} />
              <Route path="/teacher-auth" element={<TeacherAuthPage />} />
              
              {/* Legacy auth routes - redirect to new structure */}
              <Route path="/login" element={<TeacherAuthPage />} />
              <Route path="/signup" element={<TeacherAuthPage />} />
              
              {/* Public Routes */}
              <Route path="/home" element={<Layout><HomePage /></Layout>} />
              <Route path="/features" element={<Layout><FeaturesPage /></Layout>} />
              <Route path="/contact" element={<Layout><ContactPage /></Layout>} />

              {/* Protected Routes */}
              <Route 
                path="/chat" 
                element={
                  <ProtectedRoute>
                    <Layout><ChatInterface /></Layout>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/community" 
                element={
                  <ProtectedRoute>
                    <Layout><CommunityPage /></Layout>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/newsletters" 
                element={
                  <ProtectedRoute>
                    <Layout><NewslettersPage /></Layout>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/dashboard" 
                element={
                  <ProtectedRoute allowedRoles={['supreme_admin', 'school_admin', 'teacher']}>
                    <Layout><DashboardPage /></Layout>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/settings" 
                element={
                  <ProtectedRoute allowedRoles={['supreme_admin', 'school_admin', 'teacher']} requireProfileSetup={false}>
                    <Layout><SettingsPage /></Layout>
                  </ProtectedRoute>
                } 
              />

              {/* 404 Route */}
              <Route path="*" element={<Layout showFooter={false}><Error404Page /></Layout>} />
            </Routes>
          </AnimatePresence>
          <Toaster />
        </div>
      </Router>
    </AuthContext.Provider>
  );
}

export default App;