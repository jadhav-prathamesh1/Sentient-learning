import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/hooks/useAuth';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Plus, 
  Search, 
  Filter,
  Calendar,
  User,
  AlertCircle,
  AlertTriangle,
  Info
} from 'lucide-react';
import { mockNewsletters, mockUsers } from '@/data/mockData';

export const NewslettersPage: React.FC = () => {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPriority, setFilterPriority] = useState<string>('all');
  const [selectedNewsletter, setSelectedNewsletter] = useState<any>(null);
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [newNewsletter, setNewNewsletter] = useState({
    title: '',
    content: '',
    priority: 'medium' as 'low' | 'medium' | 'high'
  });

  const canCreateNewsletter = user && (user.role === 'teacher' || user.role === 'school_admin' || user.role === 'supreme_admin');

  const filteredNewsletters = mockNewsletters.filter(newsletter => {
    const matchesSearch = newsletter.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         newsletter.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPriority = filterPriority === 'all' || newsletter.priority === filterPriority;
    return matchesSearch && matchesPriority;
  });

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high': return <AlertCircle className="h-4 w-4 text-red-500" />;
      case 'medium': return <AlertTriangle className="h-4 w-4 text-orange-500" />;
      case 'low': return <Info className="h-4 w-4 text-blue-500" />;
      default: return null;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-l-red-500';
      case 'medium': return 'border-l-orange-500';
      case 'low': return 'border-l-blue-500';
      default: return 'border-l-gray-300';
    }
  };

  const handleCreateNewsletter = () => {
    if (!newNewsletter.title.trim() || !newNewsletter.content.trim()) return;

    const newsletter = {
      id: Date.now().toString(),
      title: newNewsletter.title,
      content: newNewsletter.content,
      authorId: user?.id || '1',
      schoolId: user?.schoolId || '1',
      createdAt: new Date(),
      priority: newNewsletter.priority
    };

    // In a real app, this would be sent to the backend
    console.log('Creating newsletter:', newsletter);
    
    setNewNewsletter({ title: '', content: '', priority: 'medium' });
    setShowCreateDialog(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">
                <span className="bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
                  Newsletters
                </span>
              </h1>
              <p className="text-muted-foreground">
                Stay updated with important announcements and educational content
              </p>
            </div>
            
            {canCreateNewsletter && (
              <Button 
                onClick={() => setShowCreateDialog(true)}
                className="flex items-center gap-2"
              >
                <Plus className="h-4 w-4" />
                Create Newsletter
              </Button>
            )}
          </div>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-col md:flex-row gap-4 mb-8"
        >
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search newsletters..."
              className="pl-10"
            />
          </div>
          <Select value={filterPriority} onValueChange={setFilterPriority}>
            <SelectTrigger className="w-full md:w-48">
              <SelectValue placeholder="Filter by priority" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Priorities</SelectItem>
              <SelectItem value="high">High Priority</SelectItem>
              <SelectItem value="medium">Medium Priority</SelectItem>
              <SelectItem value="low">Low Priority</SelectItem>
            </SelectContent>
          </Select>
        </motion.div>

        {/* Newsletters Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredNewsletters.map((newsletter, index) => {
              const author = mockUsers.find(u => u.id === newsletter.authorId);
              
              return (
                <motion.div
                  key={newsletter.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  <Card 
                    className={`h-full cursor-pointer hover:shadow-xl transition-all duration-300 border-l-4 ${getPriorityColor(newsletter.priority)}`}
                    onClick={() => setSelectedNewsletter(newsletter)}
                  >
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <CardTitle className="text-lg line-clamp-2">{newsletter.title}</CardTitle>
                        <div className="flex items-center gap-1">
                          {getPriorityIcon(newsletter.priority)}
                        </div>
                      </div>
                      <CardDescription className="line-clamp-3">
                        {newsletter.content}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Avatar className="h-6 w-6">
                            <AvatarImage src={author?.avatar} alt={author?.name} />
                            <AvatarFallback className="text-xs">
                              {author?.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-sm text-muted-foreground">{author?.name}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Calendar className="h-3 w-3" />
                          {newsletter.createdAt.toLocaleDateString()}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {filteredNewsletters.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="text-muted-foreground">
              No newsletters found matching your criteria.
            </div>
          </motion.div>
        )}

        {/* Newsletter Detail Modal */}
        <Dialog open={!!selectedNewsletter} onOpenChange={() => setSelectedNewsletter(null)}>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
            {selectedNewsletter && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <DialogHeader>
                  <DialogTitle className="text-xl flex items-center gap-2">
                    {getPriorityIcon(selectedNewsletter.priority)}
                    {selectedNewsletter.title}
                  </DialogTitle>
                </DialogHeader>
                <div className="space-y-6">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4" />
                      {mockUsers.find(u => u.id === selectedNewsletter.authorId)?.name}
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      {selectedNewsletter.createdAt.toLocaleDateString()}
                    </div>
                    <Badge variant="outline" className="capitalize">
                      {selectedNewsletter.priority} Priority
                    </Badge>
                  </div>
                  
                  <div className="prose max-w-none">
                    <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
                      {selectedNewsletter.content}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </DialogContent>
        </Dialog>

        {/* Create Newsletter Modal */}
        <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5" />
                Create New Newsletter
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-6">
              <div>
                <label className="text-sm font-medium mb-2 block">Title</label>
                <Input
                  value={newNewsletter.title}
                  onChange={(e) => setNewNewsletter(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="Enter newsletter title..."
                />
              </div>
              
              <div>
                <label className="text-sm font-medium mb-2 block">Priority</label>
                <Select 
                  value={newNewsletter.priority} 
                  onValueChange={(value: any) => setNewNewsletter(prev => ({ ...prev, priority: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low Priority</SelectItem>
                    <SelectItem value="medium">Medium Priority</SelectItem>
                    <SelectItem value="high">High Priority</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Content</label>
                <Textarea
                  value={newNewsletter.content}
                  onChange={(e) => setNewNewsletter(prev => ({ ...prev, content: e.target.value }))}
                  placeholder="Write your newsletter content..."
                  rows={8}
                />
              </div>

              <div className="flex gap-2">
                <Button 
                  onClick={handleCreateNewsletter}
                  disabled={!newNewsletter.title.trim() || !newNewsletter.content.trim()}
                >
                  Publish Newsletter
                </Button>
                <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};