import React from 'react';
import { motion } from 'framer-motion';
import { Search, Bell, User, Menu, X } from 'lucide-react';
import { Button } from '../ui/Button';
import { ThemeToggle } from '../ui/ThemeToggle';

export const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 dark:bg-gray-900/80 border-b border-careerly-cool-gray/20"
    >
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-2"
          >
            <span className="text-xl font-bold text-careerly-dark-blue dark:text-white">
              Careerly
            </span>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-careerly-muted-blue hover:text-careerly-bright-blue transition-colors">
              Jobs
            </a>
            <a href="#" className="text-careerly-muted-blue hover:text-careerly-bright-blue transition-colors">
              Companies
            </a>
            <a href="#" className="text-careerly-muted-blue hover:text-careerly-bright-blue transition-colors">
              Resources
            </a>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <ThemeToggle />
            <Button variant="ghost" size="sm">
              Sign In
            </Button>
            <Button variant="primary" size="sm">
              Sign Up
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden py-4 border-t border-careerly-cool-gray/20"
          >
            <nav className="flex flex-col space-y-4">
              <a href="#" className="text-careerly-muted-blue hover:text-careerly-bright-blue transition-colors">
                Jobs
              </a>
              <a href="#" className="text-careerly-muted-blue hover:text-careerly-bright-blue transition-colors">
                Companies
              </a>
              <a href="#" className="text-careerly-muted-blue hover:text-careerly-bright-blue transition-colors">
                Resources
              </a>
              <div className="flex flex-col space-y-2 pt-4">
                <Button variant="ghost" size="sm">
                  Sign In
                </Button>
                <Button variant="primary" size="sm">
                  Sign Up
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
};