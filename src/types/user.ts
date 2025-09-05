export type UserRole = 'supreme_admin' | 'school_admin' | 'teacher' | 'student';

export interface TeacherProfile {
  profession: string;
  fieldOfTeaching: string[];
  interests: string[];
  profileSetupCompleted: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  schoolId?: string;
  avatar?: string;
  teacherProfile?: TeacherProfile;
}

export interface School {
  id: string;
  name: string;
  address: string;
  adminId: string;
  studentsCount: number;
  teachersCount: number;
}

export interface Message {
  id: string;
  content: string;
  userId: string;
  timestamp: Date;
  isAI?: boolean;
  aiModel?: 'gork' | 'sentient';
}

export interface Newsletter {
  id: string;
  title: string;
  content: string;
  authorId: string;
  schoolId: string;
  createdAt: Date;
  priority: 'low' | 'medium' | 'high';
}