import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Shield, Users, TrendingUp, Heart, Star } from 'lucide-react';
import { Card } from '../ui/Card';

const features = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Find jobs in seconds with our AI-powered search and matching algorithm.',
    color: 'from-careerly-bright-blue to-careerly-dark-blue'
  },
  {
    icon: Shield,
    title: 'Trusted & Secure',
    description: 'Your data is protected with enterprise-grade security and privacy.',
    color: 'from-careerly-muted-blue to-careerly-cool-gray'
  },
  {
    icon: Users,
    title: 'Community Driven',
    description: 'Connect with like-minded professionals and build your network.',
    color: 'from-careerly-dark-blue to-careerly-muted-blue'
  },
  {
    icon: TrendingUp,
    title: 'Career Growth',
    description: 'Track your progress and get personalized recommendations.',
    color: 'from-careerly-dark-blue to-careerly-bright-blue'
  },
  {
    icon: Heart,
    title: 'Work-Life Balance',
    description: 'Find companies that value your wellbeing and personal growth.',
    color: 'from-careerly-bright-blue to-careerly-cool-gray'
  },
  {
    icon: Star,
    title: 'Premium Experience',
    description: 'Enjoy a beautiful, intuitive interface designed for Gen Z.',
    color: 'from-careerly-dark-blue to-careerly-muted-blue'
  }
];

export const Features: React.FC = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Why Choose
            <span className="block text-careerly-dark-blue dark:text-careerly-bright-blue">
              Careerly?
            </span>
          </h2>
          <p className="text-xl text-careerly-muted-blue dark:text-careerly-cool-gray max-w-2xl mx-auto">
            We're not just another job board. We're your career companion built for the modern professional.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="p-8 h-full text-center" hover>
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className={`w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-r ${feature.color} flex items-center justify-center`}
                >
                  <feature.icon className="w-8 h-8 text-white" />
                </motion.div>
                
                <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
                  {feature.title}
                </h3>
                
                <p className="text-careerly-muted-blue dark:text-careerly-cool-gray leading-relaxed">
                  {feature.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};