import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  Users, 
  UserCheck, 
  BookOpen,
  Plus,
  MoreHorizontal,
  GraduationCap,
  TrendingUp
} from 'lucide-react';
import { mockUsers } from '@/data/mockData';

export const SchoolAdminDashboard: React.FC = () => {
  const schoolTeachers = mockUsers.filter(u => u.role === 'teacher');
  const schoolStudents = mockUsers.filter(u => u.role === 'student');

  const classes = [
    { id: '1', name: 'Grade 10A', teacher: 'Emily Rodriguez', students: 28, subject: 'Mathematics' },
    { id: '2', name: 'Grade 10B', teacher: 'James Wilson', students: 26, subject: 'Science' },
    { id: '3', name: 'Grade 11A', teacher: 'Sarah Mitchell', students: 30, subject: 'English' },
    { id: '4', name: 'Grade 11B', teacher: 'David Brown', students: 24, subject: 'History' },
  ];

  const stats = [
    {
      title: 'Total Students',
      value: '450',
      change: '+12 this month',
      icon: Users,
      color: 'from-blue-500 to-cyan-600'
    },
    {
      title: 'Active Teachers',
      value: '32',
      change: '+2 this month',
      icon: UserCheck,
      color: 'from-green-500 to-emerald-600'
    },
    {
      title: 'Classes',
      value: '24',
      change: '+1 this month',
      icon: BookOpen,
      color: 'from-purple-500 to-violet-600'
    },
    {
      title: 'Avg. Performance',
      value: '87%',
      change: '+3% this month',
      icon: TrendingUp,
      color: 'from-orange-500 to-red-600'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground mb-1">
                        {stat.title}
                      </p>
                      <p className="text-3xl font-bold">{stat.value}</p>
                      <p className="text-sm text-green-600 font-medium">{stat.change}</p>
                    </div>
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${stat.color} flex items-center justify-center`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Classes Management */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-2"
        >
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <GraduationCap className="h-5 w-5" />
                    Classes Management
                  </CardTitle>
                  <CardDescription>Manage classes, teachers, and student assignments</CardDescription>
                </div>
                <Button size="sm" className="flex items-center gap-2">
                  <Plus className="h-4 w-4" />
                  Add Class
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {classes.map((classItem) => (
                  <motion.div
                    key={classItem.id}
                    whileHover={{ x: 5 }}
                    className="flex items-center justify-between p-4 border rounded-lg hover:shadow-md transition-all"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-primary to-purple-600 flex items-center justify-center">
                        <BookOpen className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold">{classItem.name}</h3>
                        <p className="text-sm text-muted-foreground">{classItem.subject}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-center">
                        <div className="font-semibold text-blue-600">{classItem.students}</div>
                        <div className="text-xs text-muted-foreground">Students</div>
                      </div>
                      <div className="text-center">
                        <div className="font-semibold">{classItem.teacher}</div>
                        <div className="text-xs text-muted-foreground">Teacher</div>
                      </div>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Quick Actions & Recent Teachers */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="space-y-6"
        >
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full justify-start" variant="outline">
                <Plus className="mr-2 h-4 w-4" />
                Add New Student
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <UserCheck className="mr-2 h-4 w-4" />
                Invite Teacher
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <BookOpen className="mr-2 h-4 w-4" />
                Create Class
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <BarChart3 className="mr-2 h-4 w-4" />
                View Reports
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Teachers</CardTitle>
              <CardDescription>Recently active faculty members</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {schoolTeachers.slice(0, 3).map((teacher) => (
                  <div key={teacher.id} className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={teacher.avatar} alt={teacher.name} />
                      <AvatarFallback className="text-xs">
                        {teacher.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="font-medium text-sm">{teacher.name}</p>
                      <p className="text-xs text-muted-foreground">Online 2h ago</p>
                    </div>
                    <Badge variant="outline" className="text-xs">Active</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};