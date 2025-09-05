import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAuth } from '@/hooks/useAuth';
import { toast } from '@/hooks/use-toast';
import { User, BookOpen, Heart, X, Plus } from 'lucide-react';

interface ProfessionalProfileSetupProps {
  onComplete: () => void;
}

export const ProfessionalProfileSetup: React.FC<ProfessionalProfileSetupProps> = ({ onComplete }) => {
  const { updateProfile } = useAuth();
  const [formData, setFormData] = useState({
    profession: '',
    fieldOfTeaching: [] as string[],
    interests: [] as string[]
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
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
        title: "Profile Setup Complete!",
        description: "Your professional profile has been saved successfully.",
      });

      onComplete();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save your profile. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-2xl"
      >
        <Card className="shadow-lg">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 p-3 bg-green-100 rounded-full">
              <User className="w-8 h-8 text-green-600" />
            </div>
            <CardTitle className="text-2xl text-gray-800">Complete Your Profile</CardTitle>
            <CardDescription>
              Help us personalize your teaching experience by sharing your professional details
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Profession */}
              <div className="space-y-2">
                <Label htmlFor="profession" className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Your Profession
                </Label>
                <Select value={formData.profession} onValueChange={(value) => setFormData(prev => ({ ...prev, profession: value }))}>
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
                <Label className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4" />
                  Fields of Teaching
                </Label>
                
                <div className="flex gap-2">
                  <Input
                    placeholder="Add a field (e.g., Mathematics)"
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
                  <div className="space-y-2">
                    <p className="text-sm text-gray-600">Selected fields:</p>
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
                  </div>
                )}
              </div>

              {/* Interests */}
              <div className="space-y-3">
                <Label className="flex items-center gap-2">
                  <Heart className="w-4 h-4" />
                  Professional Interests
                </Label>
                
                <div className="flex gap-2">
                  <Input
                    placeholder="Add an interest (e.g., Educational Technology)"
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
                  <div className="space-y-2">
                    <p className="text-sm text-gray-600">Selected interests:</p>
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
                  </div>
                )}
              </div>

              <Button
                type="submit"
                className="w-full bg-green-600 hover:bg-green-700"
                size="lg"
              >
                Complete Profile Setup
              </Button>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};
