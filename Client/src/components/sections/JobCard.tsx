import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, DollarSign, Bookmark, ExternalLink } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

interface JobCardProps {
  job: {
    id: string;
    title: string;
    company: string;
    logo: string;
    location: string;
    type: string;
    salary: string;
    posted: string;
    tags: string[];
    description: string;
  };
}

export const JobCard: React.FC<JobCardProps> = ({ job }) => {
  return (
    <Card className="p-6 h-full flex flex-col" gradient hover>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-careerly-dark-blue rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg">
            {job.company.charAt(0)}
          </div>
          <div>
            <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-1 leading-tight">
              {job.title}
            </h3>
            <p className="text-careerly-bright-blue dark:text-careerly-bright-blue font-semibold">
              {job.company}
            </p>
          </div>
        </div>
        
        <motion.button
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.9 }}
          className="p-2 hover:bg-careerly-bright-blue/10 rounded-lg transition-colors"
        >
          <Bookmark className="w-5 h-5 text-careerly-muted-blue hover:text-careerly-bright-blue" />
        </motion.button>
      </div>

      <div className="space-y-3 mb-6">
        <div className="flex items-center space-x-4 text-sm text-black dark:text-careerly-cool-gray">
          <div className="flex items-center space-x-1">
            <MapPin className="w-4 h-4" />
            <span>{job.location}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Clock className="w-4 h-4" />
            <span>{job.type}</span>
          </div>
        </div>
        
        <div className="text-black dark:text-careerly-bright-blue font-semibold text-lg">
          {job.salary}
        </div>
      </div>

      <p className="text-black dark:text-careerly-cool-gray mb-6 flex-grow line-clamp-3 leading-relaxed">
        {job.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-6">
        {job.tags.map((tag, index) => (
          <motion.span
            key={tag}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="px-3 py-1 glass text-black dark:text-careerly-bright-blue text-sm font-medium rounded-full border border-careerly-bright-blue/20"
          >
            {tag}
          </motion.span>
        ))}
      </div>

      <div className="flex space-x-3 mt-auto mb-3">
        <Button variant="secondary" size="sm" className="flex-1 justify-center">
          View Details
        </Button>
        <Button variant="gradient" size="sm" className="flex-1 justify-center">
          Apply Now
        </Button>
      </div>

      <div className="text-xs text-gray-500 dark:text-gray-400 mt-3">
        Posted {job.posted}
      </div>
    </Card>
  );
};