import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/hooks/useAuth';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Users, 
  Hash,
  Send,
  Plus,
  MessageCircle,
  ThumbsUp,
  Share2,
  Smile,
  Paperclip,
  Search,
  MoreVertical,
  Phone,
  Video
} from 'lucide-react';
import { mockUsers, mockSchools } from '@/data/mockData';

export const CommunityPage: React.FC = () => {
  const { user } = useAuth();
  const [selectedChannel, setSelectedChannel] = useState('general');
  const [newMessage, setNewMessage] = useState('');
  const [messages, setMessages] = useState([
    {
      id: '1',
      content: 'Hey everyone! Just wanted to share that our new AI tutoring program is showing amazing results. Students are improving by 25% in math scores! 🎉',
      author: mockUsers[2],
      timestamp: new Date(Date.now() - 10 * 60 * 1000),
      channel: 'general'
    },
    {
      id: '2',
      content: 'That sounds fantastic! Can you share more details about the implementation?',
      author: mockUsers[1],
      timestamp: new Date(Date.now() - 8 * 60 * 1000),
      channel: 'general'
    },
    {
      id: '3',
      content: 'Of course! We started with personalized learning paths and the AI adapts to each student\'s pace. The engagement levels have increased dramatically.',
      author: mockUsers[2],
      timestamp: new Date(Date.now() - 5 * 60 * 1000),
      group: 'general'
    },
    {
      id: '4',
      content: 'This is exactly what we need at our school. How can we get started?',
      author: mockUsers[3],
      timestamp: new Date(Date.now() - 2 * 60 * 1000),
      channel: 'general'
    }
  ]);

  const channels = {
    supreme_admin: [
      { id: 'general', label: 'general', icon: Hash, count: 45, description: 'General discussions' },
      { id: 'announcements', label: 'announcements', icon: Hash, count: 12, description: 'Important updates' },
      { id: 'teachers', label: 'teachers', icon: Hash, count: 156, description: 'Teacher discussions' },
      { id: 'students', label: 'students', icon: Hash, count: 2341, description: 'Student community' },
    ],
    school_admin: [
      { id: 'general', label: 'general', icon: Hash, count: 23, description: 'School discussions' },
      { id: 'faculty', label: 'faculty', icon: Hash, count: 32, description: 'Faculty discussions' },
      { id: 'students', label: 'students', icon: Hash, count: 450, description: 'Student discussions' },
    ],
    teacher: [
      { id: 'general', label: 'general', icon: Hash, count: 89, description: 'Teacher discussions' },
      { id: 'my-classes', label: 'my-classes', icon: Hash, count: 156, description: 'Class discussions' },
    ],
    student: [
      { id: 'general', label: 'general', icon: Hash, count: 34, description: 'Study discussions' },
      { id: 'homework-help', label: 'homework-help', icon: Hash, count: 28, description: 'Get help with homework' },
    ]
  };

  const currentChannels = user ? channels[user.role] : channels.student;

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;

    const message = {
      id: Date.now().toString(),
      content: newMessage,
      author: user || mockUsers[3],
      timestamp: new Date(),
      channel: selectedChannel
    };

    setMessages(prev => [...prev, message]);
    setNewMessage('');
  };

  const filteredMessages = messages.filter(message => message.channel === selectedChannel);
  const selectedChannelInfo = currentChannels.find(ch => ch.id === selectedChannel);

  return (
    <div className="h-screen bg-white flex">
      {/* Sidebar */}
      <div className="w-64 bg-gray-50 border-r flex flex-col">
        {/* Header */}
        <div className="p-4 border-b">
          <h2 className="font-bold text-lg text-gray-900">Community</h2>
          <p className="text-sm text-gray-600">Connect with educators</p>
        </div>

        {/* Search */}
        <div className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search channels..."
              className="pl-10 bg-white border-gray-200"
            />
          </div>
        </div>

        {/* Channels */}
        <div className="flex-1 overflow-y-auto">
          <div className="px-4 pb-4">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
              Channels
            </h3>
            <div className="space-y-1">
              {currentChannels.map((channel) => {
                const Icon = channel.icon;
                return (
                  <button
                    key={channel.id}
                    onClick={() => setSelectedChannel(channel.id)}
                    className={`w-full flex items-center gap-2 px-2 py-1.5 rounded text-sm transition-colors ${
                      selectedChannel === channel.id 
                        ? 'bg-blue-100 text-blue-700' 
                        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="flex-1 text-left">{channel.label}</span>
                    <span className="text-xs text-gray-400">{channel.count}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* User Info */}
        <div className="p-4 border-t">
          <div className="flex items-center gap-3">
            <Avatar className="h-8 w-8">
              <AvatarImage src={user?.avatar} alt={user?.name} />
              <AvatarFallback className="text-xs">
                {user?.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">{user?.name}</p>
              <p className="text-xs text-gray-500 capitalize">{user?.role.replace('_', ' ')}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="h-16 border-b bg-white px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Hash className="h-5 w-5 text-gray-400" />
            <div>
              <h1 className="font-semibold text-gray-900">{selectedChannelInfo?.label}</h1>
              <p className="text-sm text-gray-500">{selectedChannelInfo?.description}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm">
              <Phone className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <Video className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Messages */}
        <ScrollArea className="flex-1 p-6">
          <div className="space-y-4">
            {filteredMessages.map((message, index) => {
              const showAvatar = index === 0 || filteredMessages[index - 1].author.id !== message.author.id;
              const isConsecutive = index > 0 && filteredMessages[index - 1].author.id === message.author.id;
              
              return (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex gap-3 ${isConsecutive ? 'mt-1' : 'mt-4'}`}
                >
                  <div className="w-10 flex-shrink-0">
                    {showAvatar && (
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={message.author.avatar} alt={message.author.name} />
                        <AvatarFallback className="text-sm">
                          {message.author.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    {showAvatar && (
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-gray-900">{message.author.name}</span>
                        <Badge variant="outline" className="text-xs capitalize">
                          {message.author.role.replace('_', ' ')}
                        </Badge>
                        <span className="text-xs text-gray-500">
                          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    )}
                    <p className="text-gray-700 leading-relaxed">{message.content}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </ScrollArea>

        {/* Message Input */}
        <div className="p-4 border-t bg-white">
          <div className="flex items-end gap-3">
            <div className="flex-1">
              <div className="relative">
                <Input
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder={`Message #${selectedChannelInfo?.label}`}
                  className="pr-20 py-3 border-gray-200 focus:border-blue-500 focus:ring-blue-500"
                  onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && handleSendMessage()}
                />
                <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <Paperclip className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <Smile className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
            <Button 
              onClick={handleSendMessage} 
              disabled={!newMessage.trim()}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-3"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};