import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Twitter, Instagram, Linkedin, Github, Mail, Phone } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="glass glass-dark text-white border-t border-white/10">
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-3"
            >
              <div className="p-2 bg-careerly-dark-blue rounded-xl shadow-lg shadow-careerly-bright-blue/30">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-careerly-bright-blue">
                Careerly
              </span>
            </motion.div>
            <p className="text-careerly-cool-gray leading-relaxed">
              Connecting Gen Z talent with amazing opportunities. Your dream job is just a vibe away.
            </p>
            <div className="flex space-x-4">
              {[Twitter, Instagram, Linkedin, Github].map((Icon, index) => (
                <motion.a
                  key={index}
                  href="#"
                  whileHover={{ scale: 1.2, y: -2 }}
                  className="p-2 glass rounded-lg hover:bg-careerly-bright-blue/20 transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-black dark:text-careerly-bright-blue">Quick Links</h3>
            <ul className="space-y-3">
              {['Find Jobs', 'Companies', 'Post a Job', 'About Us', 'Contact'].map((link) => (
                <li key={link}>
                  <motion.a
                    href="#"
                    whileHover={{ x: 5 }}
                    className="text-black dark:text-careerly-cool-gray hover:text-careerly-bright-blue dark:hover:text-white transition-colors"
                  >
                    {link}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          {/* For Job Seekers */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-black dark:text-careerly-muted-blue">For Job Seekers</h3>
            <ul className="space-y-3">
              {['Browse Jobs', 'Career Advice', 'Resume Builder', 'Salary Guide', 'Interview Tips'].map((link) => (
                <li key={link}>
                  <motion.a
                    href="#"
                    whileHover={{ x: 5 }}
                    className="text-black dark:text-careerly-cool-gray hover:text-careerly-bright-blue dark:hover:text-white transition-colors"
                  >
                    {link}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-black dark:text-careerly-bright-blue">Get in Touch</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-black dark:text-careerly-cool-gray">
                <Mail className="w-5 h-5" />
                <span>hello@jobvibe.com</span>
              </div>
              <div className="flex items-center space-x-3 text-black dark:text-careerly-cool-gray">
                <Phone className="w-5 h-5" />
                <span>+1 (555) 123-4567</span>
              </div>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="border-t border-gray-800 mt-12 pt-8 text-center"
        >
          <p className="text-black dark:text-careerly-cool-gray">
            <span className="text-black dark:text-careerly-cool-gray">
              Connecting Gen Z talent with amazing opportunities. Your dream job is just a vibe away.
            </span>
          </p>
        </motion.div>
      </div>
    </footer>
  );
};