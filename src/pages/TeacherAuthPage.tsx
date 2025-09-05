import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { useAuth } from '@/hooks/useAuth';
import { toast } from '@/hooks/use-toast';
import { LottieAnimation } from '@/components/common/LottieAnimation';
import { Eye, EyeOff, Mail, Lock, ArrowRight, User, School, ArrowLeft, Users, Github, Chrome } from 'lucide-react';

export const TeacherAuthPage: React.FC = () => {
  const { login, signup, isLoading } = useAuth();
  const navigate = useNavigate();
  
  const [loginData, setLoginData] = useState({
    email: '',
    password: '',
    collegeCode: ''
  });
  
  const [signupData, setSignupData] = useState({
    name: '',
    email: '',
    password: '',
    collegeCode: ''
  });
  
  const [adminRequest, setAdminRequest] = useState({
    collegeName: '',
    adminName: '',
    adminEmail: '',
    requestReason: ''
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [activeTab, setActiveTab] = useState('login');
  const [showAdminRequest, setShowAdminRequest] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!loginData.email || !loginData.password || !loginData.collegeCode) {
      toast({
        title: "Missing Information",
        description: "Please fill in all fields including college code.",
        variant: "destructive",
      });
      return;
    }

    const success = await login(loginData.email, loginData.password);
    if (success) {
      toast({
        title: "Welcome back!",
        description: "You have successfully logged in as an educator.",
      });
      navigate('/dashboard');
    } else {
      toast({
        title: "Login failed",
        description: "Invalid credentials or college code. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!signupData.name || !signupData.email || !signupData.password || !signupData.collegeCode) {
      toast({
        title: "Missing Information",
        description: "Please fill in all fields including college code.",
        variant: "destructive",
      });
      return;
    }

    const success = await signup(
      signupData.name,
      signupData.email,
      signupData.password,
      'teacher'
    );
    
    if (success) {
      toast({
        title: "Account created!",
        description: "Your educator account has been created successfully.",
      });
      navigate('/dashboard');
    } else {
      toast({
        title: "Signup failed",
        description: "Unable to create account. Please check your college code and try again.",
        variant: "destructive",
      });
    }
  };

  const handleAdminRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!adminRequest.collegeName || !adminRequest.adminName || !adminRequest.adminEmail || !adminRequest.requestReason) {
      toast({
        title: "Missing Information",
        description: "Please fill in all fields for the admin request.",
        variant: "destructive",
      });
      return;
    }

    // Simulate API call for admin request
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    toast({
      title: "Request Submitted!",
      description: "Your admin request has been submitted. You'll receive a college code via email within 24-48 hours.",
    });
    
    setShowAdminRequest(false);
    setAdminRequest({
      collegeName: '',
      adminName: '',
      adminEmail: '',
      requestReason: ''
    });
  };

  const handleSocialLogin = (provider: string) => {
    toast({
      title: "Coming Soon",
      description: `${provider} login will be available soon.`,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="mb-6"
        >
          <Button
            variant="ghost"
            onClick={() => navigate('/')}
            className="text-gray-600 hover:text-gray-800"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to role selection
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Card className="shadow-lg">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 p-3 bg-green-100 rounded-full">
                <Users className="w-8 h-8 text-green-600" />
              </div>
              <CardTitle className="text-2xl text-gray-800">Educator Portal</CardTitle>
              <CardDescription>
                Access your teaching dashboard
              </CardDescription>
            </CardHeader>
            <CardContent>
              {!showAdminRequest ? (
                <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="login">Login</TabsTrigger>
                    <TabsTrigger value="signup">Sign Up</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="login" className="mt-6">
                    <form onSubmit={handleLogin} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                          <Input
                            id="email"
                            type="email"
                            placeholder="Enter your email"
                            value={loginData.email}
                            onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                            className="pl-10"
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="password">Password</Label>
                        <div className="relative">
                          <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                          <Input
                            id="password"
                            type={showPassword ? 'text' : 'password'}
                            placeholder="Enter your password"
                            value={loginData.password}
                            onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                            className="pl-10 pr-10"
                            required
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                            onClick={() => setShowPassword(!showPassword)}
                          >
                            {showPassword ? (
                              <EyeOff className="h-4 w-4 text-gray-400" />
                            ) : (
                              <Eye className="h-4 w-4 text-gray-400" />
                            )}
                          </Button>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="collegeCode">College Code</Label>
                        <div className="relative">
                          <School className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                          <Input
                            id="collegeCode"
                            type="text"
                            placeholder="Enter your college code"
                            value={loginData.collegeCode}
                            onChange={(e) => setLoginData({ ...loginData, collegeCode: e.target.value })}
                            className="pl-10"
                            required
                          />
                        </div>
                        <div className="flex justify-between items-center">
                          <p className="text-xs text-gray-500">
                            Required for teacher login
                          </p>
                          <Button
                            type="button"
                            variant="link"
                            size="sm"
                            onClick={() => setShowAdminRequest(true)}
                            className="text-xs p-0 h-auto text-green-600 hover:text-green-800"
                          >
                            Request admin code
                          </Button>
                        </div>
                      </div>

                      <Button
                        type="submit"
                        className="w-full bg-green-600 hover:bg-green-700"
                        disabled={isLoading}
                      >
                        {isLoading ? 'Signing in...' : 'Sign In'}
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>

                      <Separator className="my-4" />
                      
                      <div className="space-y-3">
                        <p className="text-sm text-center text-gray-600">Or continue with</p>
                        <div className="grid grid-cols-2 gap-3">
                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => handleSocialLogin('Google')}
                            className="w-full"
                          >
                            <Chrome className="mr-2 h-4 w-4" />
                            Google
                          </Button>
                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => handleSocialLogin('GitHub')}
                            className="w-full"
                          >
                            <Github className="mr-2 h-4 w-4" />
                            GitHub
                          </Button>
                        </div>
                      </div>
                    </form>
                  </TabsContent>

                  <TabsContent value="signup" className="mt-6">
                    <form onSubmit={handleSignup} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <div className="relative">
                          <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                          <Input
                            id="name"
                            type="text"
                            placeholder="Enter your full name"
                            value={signupData.name}
                            onChange={(e) => setSignupData({ ...signupData, name: e.target.value })}
                            className="pl-10"
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="signup-email">Email Address</Label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                          <Input
                            id="signup-email"
                            type="email"
                            placeholder="Enter your email"
                            value={signupData.email}
                            onChange={(e) => setSignupData({ ...signupData, email: e.target.value })}
                            className="pl-10"
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="signup-password">Password</Label>
                        <div className="relative">
                          <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                          <Input
                            id="signup-password"
                            type={showPassword ? 'text' : 'password'}
                            placeholder="Create a password"
                            value={signupData.password}
                            onChange={(e) => setSignupData({ ...signupData, password: e.target.value })}
                            className="pl-10 pr-10"
                            required
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                            onClick={() => setShowPassword(!showPassword)}
                          >
                            {showPassword ? (
                              <EyeOff className="h-4 w-4 text-gray-400" />
                            ) : (
                              <Eye className="h-4 w-4 text-gray-400" />
                            )}
                          </Button>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="signup-collegeCode">College Code</Label>
                        <div className="relative">
                          <School className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                          <Input
                            id="signup-collegeCode"
                            type="text"
                            placeholder="Enter your college code"
                            value={signupData.collegeCode}
                            onChange={(e) => setSignupData({ ...signupData, collegeCode: e.target.value })}
                            className="pl-10"
                            required
                          />
                        </div>
                        <div className="flex justify-between items-center">
                          <p className="text-xs text-gray-500">
                            Contact your institution
                          </p>
                          <Button
                            type="button"
                            variant="link"
                            size="sm"
                            onClick={() => setShowAdminRequest(true)}
                            className="text-xs p-0 h-auto text-green-600 hover:text-green-800"
                          >
                            Request admin code
                          </Button>
                        </div>
                      </div>

                      <Button
                        type="submit"
                        className="w-full bg-green-600 hover:bg-green-700"
                        disabled={isLoading}
                      >
                        {isLoading ? 'Creating Account...' : 'Create Account'}
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>

                      <Separator className="my-4" />
                      
                      <div className="space-y-3">
                        <p className="text-sm text-center text-gray-600">Or continue with</p>
                        <div className="grid grid-cols-2 gap-3">
                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => handleSocialLogin('Google')}
                            className="w-full"
                          >
                            <Chrome className="mr-2 h-4 w-4" />
                            Google
                          </Button>
                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => handleSocialLogin('GitHub')}
                            className="w-full"
                          >
                            <Github className="mr-2 h-4 w-4" />
                            GitHub
                          </Button>
                        </div>
                      </div>
                    </form>
                  </TabsContent>
                </Tabs>
              ) : (
                /* Admin Request Form */
                <div className="space-y-4">
                  <div className="text-center mb-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">
                      Request Admin Code
                    </h3>
                    <p className="text-sm text-gray-600">
                      Fill out this form to request a new college code for your institution
                    </p>
                  </div>

                  <form onSubmit={handleAdminRequest} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="collegeName">College/Institution Name</Label>
                      <Input
                        id="collegeName"
                        type="text"
                        placeholder="Enter your institution name"
                        value={adminRequest.collegeName}
                        onChange={(e) => setAdminRequest({ ...adminRequest, collegeName: e.target.value })}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="adminName">Admin Name</Label>
                      <Input
                        id="adminName"
                        type="text"
                        placeholder="Your full name"
                        value={adminRequest.adminName}
                        onChange={(e) => setAdminRequest({ ...adminRequest, adminName: e.target.value })}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="adminEmail">Official Email</Label>
                      <Input
                        id="adminEmail"
                        type="email"
                        placeholder="Your official institution email"
                        value={adminRequest.adminEmail}
                        onChange={(e) => setAdminRequest({ ...adminRequest, adminEmail: e.target.value })}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="requestReason">Reason for Request</Label>
                      <Input
                        id="requestReason"
                        type="text"
                        placeholder="Brief reason for requesting admin access"
                        value={adminRequest.requestReason}
                        onChange={(e) => setAdminRequest({ ...adminRequest, requestReason: e.target.value })}
                        required
                      />
                    </div>

                    <div className="flex space-x-3 pt-4">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setShowAdminRequest(false)}
                        className="flex-1"
                      >
                        Cancel
                      </Button>
                      <Button
                        type="submit"
                        className="flex-1 bg-green-600 hover:bg-green-700"
                        disabled={isLoading}
                      >
                        {isLoading ? 'Submitting...' : 'Submit Request'}
                      </Button>
                    </div>
                  </form>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Animation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-8 flex justify-center"
        >
          <div className="w-32 h-32">
            <LottieAnimation
              animationPath="/animations/login.json"
              className="w-full h-full"
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
};
