import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star } from 'lucide-react';

export const TrustSection: React.FC = () => {
  const reviews = [
    {
      id: '1',
      name: 'Priya Sharma',
      role: 'Primary School Teacher',
      location: 'Delhi',
      content: 'Sentient AI has transformed how my students engage with learning. The AI companions make complex concepts simple and fun!',
      rating: 5,
      avatar: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=150'
    },
    {
      id: '2',
      name: 'Rajesh Kumar',
      role: 'Parent',
      location: 'Mumbai',
      content: 'My daughter loves her AI learning buddy. Her grades have improved significantly, and she actually looks forward to studying now.',
      rating: 5,
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150'
    },
    {
      id: '3',
      name: 'Dr. Anita Patel',
      role: 'School Principal',
      location: 'Bangalore',
      content: 'The progress tracking and analytics help us identify students who need extra support. It\'s revolutionizing education.',
      rating: 5,
      avatar: 'https://images.pexels.com/photos/762020/pexels-photo-762020.jpeg?auto=compress&cs=tinysrgb&w=150'
    }
  ];

  return (
    <section className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
            Trusted by Educators Across India
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            See how Sentient AI is making a difference in classrooms and homes nationwide.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -5 }}
            >
              <Card className="h-full hover:shadow-xl transition-all duration-300 bg-white border-0">
                <CardContent className="p-6">
                  <div className="text-6xl text-blue-600 font-bold mb-4">"</div>
                  
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  
                  <blockquote className="text-gray-600 mb-6 leading-relaxed">
                    {review.content}
                  </blockquote>
                  
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={review.avatar} alt={review.name} />
                      <AvatarFallback>{review.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold text-gray-900">{review.name}</div>
                      <div className="text-sm text-gray-600">{review.role}</div>
                      <div className="text-sm text-gray-500">{review.location}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16"
        >
          <p className="text-gray-600 text-lg">Trusted by 500+ schools across India</p>
          <div className="flex justify-center items-center gap-8 mt-8 text-gray-400 text-sm font-medium">
            <span>CBSE</span>
            <span>NCERT</span>
            <span>ICSE</span>
            <span>State Boards</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};