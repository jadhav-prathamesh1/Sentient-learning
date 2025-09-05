import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { useAuth } from '@/hooks/useAuth';
import { toast } from '@/hooks/use-toast';
import { User, BookOpen, X, Plus, Settings, Save } from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const { user, updateProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  
  const [formData, setFormData] = useState({
    profession: user?.teacherProfile?.profession || '',
    fieldOfTeaching: user?.teacherProfile?.fieldOfTeaching || [],
    interests: user?.teacherProfile?.interests || []
  });
  
  const [currentField, setCurrentField] = useState('');
  const [currentInterest, setCurrentInterest] = useState('');

  const commonProfessions = [
    'Teacher',
    'Professor',
    'Lecturer',
    'Assistant Professor',
    'Associate Professor',
    'Department Head',
    'Principal',
    'Vice Principal',
    'Academic Coordinator',
    'Curriculum Specialist'
  ];

  const commonFields = [
    'Mathematics',
    'Science',
    'English',
    'History',
    'Geography',
    'Physics',
    'Chemistry',
    'Biology',
    'Computer Science',
    'Art',
    'Music',
    'Physical Education',
    'Social Studies',
    'Foreign Languages',
    'Literature',
    'Economics',
    'Psychology'
  ];

  const commonInterests = [
    'Educational Technology',
    'Curriculum Development',
    'Student Assessment',
    'Classroom Management',
    'Research',
    'Professional Development',
    'Educational Leadership',
    'Special Education',
    'Online Learning',
    'STEM Education',
    'Arts Integration',
    'Student Counseling',
    'Parent Engagement',
    'School Administration'
  ];

  const addField = () => {
    if (currentField.trim() && !formData.fieldOfTeaching.includes(currentField.trim())) {
      setFormData(prev => ({
        ...prev,
        fieldOfTeaching: [...prev.fieldOfTeaching, currentField.trim()]
      }));
      setCurrentField('');
    }
  };

  const removeField = (field: string) => {
    setFormData(prev => ({
      ...prev,
      fieldOfTeaching: prev.fieldOfTeaching.filter(f => f !== field)
    }));
  };

  const addInterest = () => {
    if (currentInterest.trim() && !formData.interests.includes(currentInterest.trim())) {
      setFormData(prev => ({
        ...prev,
        interests: [...prev.interests, currentInterest.trim()]
      }));
      setCurrentInterest('');
    }
  };

  const removeInterest = (interest: string) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.filter(i => i !== interest)
    }));
  };

  const addCommonField = (field: string) => {
    if (!formData.fieldOfTeaching.includes(field)) {
      setFormData(prev => ({
        ...prev,
        fieldOfTeaching: [...prev.fieldOfTeaching, field]
      }));
    }
  };

  const addCommonInterest = (interest: string) => {
    if (!formData.interests.includes(interest)) {
      setFormData(prev => ({
        ...prev,
        interests: [...prev.interests, interest]
      }));
    }
  };

  const handleSave = async () => {
    if (!formData.profession || formData.fieldOfTeaching.length === 0 || formData.interests.length === 0) {
      toast({
        title: "Missing Information",
        description: "Please fill in all fields: profession, at least one field of teaching, and at least one interest.",
        variant: "destructive",
      });
      return;
    }

    try {
      await updateProfile({
        teacherProfile: {
          profession: formData.profession,
          fieldOfTeaching: formData.fieldOfTeaching,
          interests: formData.interests,
          profileSetupCompleted: true
        }
      });

      toast({
        title: "Profile Updated!",
        description: "Your professional profile has been saved successfully.",
      });

      setIsEditing(false);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update your profile. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleCancel = () => {
    setFormData({
      profession: user?.teacherProfile?.profession || '',
      fieldOfTeaching: user?.teacherProfile?.fieldOfTeaching || [],
      interests: user?.teacherProfile?.interests || []
    });
    setIsEditing(false);
  };

  if (user?.role !== 'teacher' && user?.role !== 'school_admin') {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card>
          <CardContent className="text-center py-8">
            <p className="text-gray-600">Settings are only available for teachers and administrators.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <Settings className="w-8 h-8 text-gray-700" />
          <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
        </div>

        <div className="grid gap-6">
          {/* User Profile Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5" />
                User Profile
              </CardTitle>
              <CardDescription>Basic account information</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-600">Name</Label>
                  <p className="text-gray-900 font-medium">{user?.name}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600">Email</Label>
                  <p className="text-gray-900">{user?.email}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600">Role</Label>
                  <p className="text-gray-900 capitalize">{user?.role.replace('_', ' ')}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Professional Profile Card */}
          {(user?.role === 'teacher' || user?.role === 'school_admin') && (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <BookOpen className="w-5 h-5" />
                      Professional Profile
                    </CardTitle>
                    <CardDescription>Your teaching profession and interests</CardDescription>
                  </div>
                  <Button
                    onClick={() => setIsEditing(!isEditing)}
                    variant="outline"
                    size="sm"
                  >
                    {isEditing ? 'Cancel' : 'Edit Profile'}
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {!user?.teacherProfile?.profileSetupCompleted && !isEditing ? (
                  <div className="text-center py-8 text-gray-500">
                    <BookOpen className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                    <p className="mb-4">Professional profile not set up yet.</p>
                    <Button onClick={() => setIsEditing(true)}>Set Up Profile</Button>
                  </div>
                ) : isEditing ? (
                  <div className="space-y-6">
                    {/* Profession */}
                    <div className="space-y-2">
                      <Label>Profession</Label>
                      <Select 
                        value={formData.profession} 
                        onValueChange={(value) => setFormData(prev => ({ ...prev, profession: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select your profession" />
                        </SelectTrigger>
                        <SelectContent>
                          {commonProfessions.map((profession) => (
                            <SelectItem key={profession} value={profession}>{profession}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Fields of Teaching */}
                    <div className="space-y-3">
                      <Label>Fields of Teaching</Label>
                      
                      <div className="flex gap-2">
                        <Input
                          placeholder="Add a field"
                          value={currentField}
                          onChange={(e) => setCurrentField(e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addField())}
                        />
                        <Button type="button" onClick={addField} size="sm">
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>

                      <div className="flex flex-wrap gap-1 max-h-32 overflow-y-auto">
                        {commonFields.map((field) => (
                          <Button
                            key={field}
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => addCommonField(field)}
                            className="text-xs h-7"
                            disabled={formData.fieldOfTeaching.includes(field)}
                          >
                            {field}
                          </Button>
                        ))}
                      </div>

                      {formData.fieldOfTeaching.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {formData.fieldOfTeaching.map((field) => (
                            <Badge key={field} variant="default" className="bg-green-100 text-green-800">
                              {field}
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={() => removeField(field)}
                                className="ml-1 h-4 w-4 p-0 hover:bg-green-200"
                              >
                                <X className="w-3 h-3" />
                              </Button>
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Interests */}
                    <div className="space-y-3">
                      <Label>Professional Interests</Label>
                      
                      <div className="flex gap-2">
                        <Input
                          placeholder="Add an interest"
                          value={currentInterest}
                          onChange={(e) => setCurrentInterest(e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addInterest())}
                        />
                        <Button type="button" onClick={addInterest} size="sm">
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>

                      <div className="flex flex-wrap gap-1 max-h-32 overflow-y-auto">
                        {commonInterests.map((interest) => (
                          <Button
                            key={interest}
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => addCommonInterest(interest)}
                            className="text-xs h-7"
                            disabled={formData.interests.includes(interest)}
                          >
                            {interest}
                          </Button>
                        ))}
                      </div>

                      {formData.interests.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {formData.interests.map((interest) => (
                            <Badge key={interest} variant="default" className="bg-blue-100 text-blue-800">
                              {interest}
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={() => removeInterest(interest)}
                                className="ml-1 h-4 w-4 p-0 hover:bg-blue-200"
                              >
                                <X className="w-3 h-3" />
                              </Button>
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>

                    <Separator />
                    
                    <div className="flex gap-3">
                      <Button onClick={handleSave} className="bg-green-600 hover:bg-green-700">
                        <Save className="w-4 h-4 mr-2" />
                        Save Changes
                      </Button>
                      <Button onClick={handleCancel} variant="outline">
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div>
                      <Label className="text-sm font-medium text-gray-600">Profession</Label>
                      <p className="text-gray-900 font-medium">{user?.teacherProfile?.profession}</p>
                    </div>
                    
                    <div>
                      <Label className="text-sm font-medium text-gray-600">Fields of Teaching</Label>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {user?.teacherProfile?.fieldOfTeaching?.map((field) => (
                          <Badge key={field} variant="secondary" className="bg-green-100 text-green-800">
                            {field}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <Label className="text-sm font-medium text-gray-600">Professional Interests</Label>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {user?.teacherProfile?.interests?.map((interest) => (
                          <Badge key={interest} variant="secondary" className="bg-blue-100 text-blue-800">
                            {interest}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </motion.div>
    </div>
  );
};
