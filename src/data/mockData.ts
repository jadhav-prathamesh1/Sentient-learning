import { User, School, Newsletter } from '@/types/user';

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    email: 'sarah@education.com',
    role: 'supreme_admin',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150'
  },
  {
    id: '2',
    name: 'Michael Chen',
    email: 'michael@greenwood.edu',
    role: 'school_admin',
    schoolId: '1',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150'
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    email: 'emily@greenwood.edu',
    role: 'teacher',
    schoolId: '1',
    avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=150',
    teacherProfile: {
      profession: 'Teacher',
      fieldOfTeaching: ['Mathematics', 'Physics'],
      interests: ['Educational Technology', 'STEM Education'],
      profileSetupCompleted: true
    }
  },
  {
    id: '4',
    name: 'Alex Thompson',
    email: 'alex@greenwood.edu',
    role: 'student',
    schoolId: '1',
    avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150'
  },
  {
    id: '5',
    name: 'John Davis',
    email: 'john@greenwood.edu',
    role: 'teacher',
    schoolId: '1',
    avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=150'
  }
];

export const mockSchools: School[] = [
  {
    id: '1',
    name: 'Greenwood Academy',
    address: '123 Education St, Knowledge City',
    adminId: '2',
    studentsCount: 450,
    teachersCount: 32
  },
  {
    id: '2',
    name: 'Riverside High School',
    address: '456 Learning Ave, Study Town',
    adminId: '5',
    studentsCount: 680,
    teachersCount: 48
  },
  {
    id: '3',
    name: 'Innovation Elementary',
    address: '789 Future Blvd, Progress City',
    adminId: '6',
    studentsCount: 320,
    teachersCount: 24
  }
];

export const mockNewsletters: Newsletter[] = [
  {
    id: '1',
    title: 'Welcome to New Academic Year 2025',
    content: 'We are excited to welcome all students and faculty to our new academic year. This year brings innovative learning opportunities and enhanced technology integration.',
    authorId: '3',
    schoolId: '1',
    createdAt: new Date('2025-01-15'),
    priority: 'high'
  },
  {
    id: '2',
    title: 'Science Fair Registration Now Open',
    content: 'Students interested in participating in the annual science fair can now register. The event will be held on March 15th. Please submit your project proposals by February 20th.',
    authorId: '3',
    schoolId: '1',
    createdAt: new Date('2025-01-10'),
    priority: 'medium'
  },
  {
    id: '3',
    title: 'Parent-Teacher Conference Schedule',
    content: 'Individual parent-teacher conferences are scheduled for the last week of January. Please check your email for specific appointment times.',
    authorId: '7',
    schoolId: '1',
    createdAt: new Date('2025-01-08'),
    priority: 'high'
  }
];

export const mockReviews = [
  {
    id: '1',
    name: 'Dr. Jennifer Walsh',
    role: 'Principal, Oakwood School',
    content: 'This platform has revolutionized how we manage our school operations. The AI features have been particularly helpful in streamlining administrative tasks.',
    rating: 5,
    avatar: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=150'
  },
  {
    id: '2',
    name: 'Mark Stevens',
    role: 'IT Director, Metro Education District',
    content: 'Outstanding multi-school management capabilities. The dashboard analytics provide incredible insights into our district performance.',
    rating: 5,
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150'
  },
  {
    id: '3',
    name: 'Lisa Anderson',
    role: 'Teacher, Hillside Elementary',
    content: 'The community features and AI chat have enhanced collaboration between teachers and students. Highly recommended!',
    rating: 5,
    avatar: 'https://images.pexels.com/photos/762020/pexels-photo-762020.jpeg?auto=compress&cs=tinysrgb&w=150'
  }
];