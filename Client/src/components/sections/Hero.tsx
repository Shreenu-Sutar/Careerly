import React from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, Briefcase } from 'lucide-react';
import { Button } from '../ui/Button';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-careerly-bright-blue/20 to-careerly-dark-blue/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ 
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-careerly-muted-blue/20 to-careerly-cool-gray/20 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Find Your
            <span className="block gradient-text">
              Dream Job
            </span>
            Today ✨
          </h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-careerly-muted-blue dark:text-careerly-cool-gray mb-12 max-w-3xl mx-auto font-medium"
          >
            Discover amazing opportunities that match your vibe and skills. Join thousands of Gen Z professionals building their future.
          </motion.p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="glass glass-dark rounded-2xl p-6 max-w-4xl mx-auto mb-12 shadow-xl"
        >
          <div className="grid md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-careerly-muted-blue w-5 h-5" />
              <input
                type="text"
                placeholder="Job title or keyword"
                className="w-full pl-12 pr-4 py-3 glass rounded-xl border-0 focus:ring-2 focus:ring-careerly-bright-blue text-black dark:text-white placeholder-black dark:placeholder-careerly-cool-gray"
              />
            </div>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 text-careerly-muted-blue w-5 h-5" />
              <input
                type="text"
                placeholder="Location"
                className="w-full pl-12 pr-4 py-3 glass rounded-xl border-0 focus:ring-2 focus:ring-careerly-bright-blue text-black dark:text-white placeholder-black dark:placeholder-careerly-cool-gray"
              />
            </div>
            <Button variant="gradient" size="lg" className="w-full">
              <Search className="w-5 h-5 mr-2" />
              Search Jobs
            </Button>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="grid grid-cols-3 gap-8 max-w-2xl mx-auto"
        >
          {[
            { label: 'Active Jobs', value: '10K+' },
            { label: 'Companies', value: '500+' },
            { label: 'Success Stories', value: '25K+' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              whileHover={{ scale: 1.05, y: -5 }}
              className="text-center"
            >
              <div className="text-3xl md:text-4xl font-bold gradient-text">
                {stat.value}
              </div>
              <div className="text-careerly-muted-blue dark:text-careerly-cool-gray font-medium mt-1">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};