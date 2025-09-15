import React from 'react';
import { motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

export const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  
  return (
    <motion.button
      onClick={toggleTheme}
      className="relative p-2 rounded-full glass border-2 border-white/20 hover:border-careerly-bright-blue/50 transition-colors"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      <motion.div
        initial={false}
        animate={{ rotate: theme === 'dark' ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 10 }}
      >
        {theme === 'light' ? (
          <Sun className="w-5 h-5 text-careerly-bright-blue" />
        ) : (
          <Moon className="w-5 h-5 text-careerly-muted-blue" />
        )}
      </motion.div>
    </motion.button>
  );
};