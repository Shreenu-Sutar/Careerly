import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Filter, SortAsc, Grid, List } from 'lucide-react';
import { JobCard } from './JobCard';
import { Button } from '../ui/Button';

const mockJobs = [
  {
    id: '1',
    title: 'Frontend Developer',
    company: 'TechVibe Inc',
    logo: '',
    location: 'San Francisco, CA',
    type: 'Full-time',
    salary: '₹8L - ₹12L',
    posted: '2 days ago',
    tags: ['React', 'TypeScript', 'Tailwind'],
    description: 'Join our dynamic team building next-gen web applications with cutting-edge technologies. We value creativity and innovation.',
  },
  {
    id: '2',
    title: 'UX/UI Designer',
    company: 'Design Studios',
    logo: '',
    location: 'Remote',
    type: 'Contract',
    salary: '₹7L - ₹9L',
    posted: '1 week ago',
    tags: ['Figma', 'Adobe XD', 'Prototyping'],
    description: 'Create amazing user experiences for millions of users. Work with a diverse team of creatives and developers.',
  },
  {
    id: '3',
    title: 'Product Manager',
    company: 'StartupCo',
    logo: '',
    location: 'New York, NY',
    type: 'Full-time',
    salary: '₹10L - ₹14L',
    posted: '3 days ago',
    tags: ['Strategy', 'Analytics', 'Leadership'],
    description: 'Lead product development from conception to launch. Drive growth through data-driven decisions and user insights.',
  },
  {
    id: '4',
    title: 'DevOps Engineer',
    company: 'CloudTech',
    logo: '',
    location: 'Austin, TX',
    type: 'Full-time',
    salary: '₹9L - ₹13L',
    posted: '5 days ago',
    tags: ['AWS', 'Docker', 'Kubernetes'],
    description: 'Build and maintain scalable cloud infrastructure. Work with modern DevOps tools and practices.',
  },
  {
    id: '5',
    title: 'Content Creator',
    company: 'MediaHub',
    logo: '',
    location: 'Los Angeles, CA',
    type: 'Part-time',
    salary: '₹4L - ₹6L',
    posted: '1 day ago',
    tags: ['Social Media', 'Video', 'Writing'],
    description: 'Create engaging content across multiple platforms. Perfect for creative minds who love storytelling.',
  },
  {
    id: '6',
    title: 'Data Scientist',
    company: 'Analytics Pro',
    logo: '',
    location: 'Seattle, WA',
    type: 'Full-time',
    salary: '₹11L - ₹15L',
    posted: '4 days ago',
    tags: ['Python', 'Machine Learning', 'SQL'],
    description: 'Analyze complex datasets to drive business insights. Work with cutting-edge ML technologies.',
  }
];

export const JobListing: React.FC = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-careerly-dark-blue dark:text-careerly-bright-blue">
              Latest Opportunities
            </span>
          </h2>
          <p className="text-xl text-careerly-muted-blue dark:text-careerly-cool-gray max-w-2xl mx-auto">
            Discover jobs that match your passion and skills. Updated daily with fresh opportunities.
          </p>
        </motion.div>

        {/* Filters and Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col md:flex-row justify-between items-center mb-8 space-y-4 md:space-y-0"
        >
          <div className="flex space-x-4">
            <Button variant="secondary" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              Filters
            </Button>
            <Button variant="secondary" size="sm">
              <SortAsc className="w-4 h-4 mr-2" />
              Sort
            </Button>
          </div>

          <div className="flex items-center space-x-2">
            <Button
              variant={viewMode === 'grid' ? 'primary' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('grid')}
            >
              <Grid className="w-4 h-4" />
            </Button>
            <Button
              variant={viewMode === 'list' ? 'primary' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('list')}
            >
              <List className="w-4 h-4" />
            </Button>
          </div>
        </motion.div>

        {/* Job Grid */}
        <motion.div
          layout
          className={`grid gap-6 ${
            viewMode === 'grid' 
              ? 'md:grid-cols-2' 
              : 'grid-cols-1 max-w-4xl mx-auto'
          }`}
        >
          {mockJobs.map((job, index) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <JobCard job={job} />
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center mt-12"
        >
          <Button variant="gradient" size="lg">
            Load More Jobs
          </Button>
        </motion.div>
      </div>
    </section>
  );
};