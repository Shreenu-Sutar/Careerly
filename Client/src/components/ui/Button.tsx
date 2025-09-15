import React from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'gradient';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

const buttonVariants = {
  primary: 'bg-careerly-dark-blue hover:bg-careerly-bright-blue text-white shadow-lg transition-all duration-300',
  secondary: 'bg-careerly-light-lavender hover:bg-careerly-cool-gray text-careerly-dark-blue dark:bg-careerly-muted-blue dark:hover:bg-careerly-bright-blue dark:text-white',
  ghost: 'hover:bg-gray-100 text-gray-700 dark:hover:bg-gray-800 dark:text-gray-300',
  gradient: 'bg-gradient-to-r from-careerly-bright-blue to-careerly-dark-blue text-white shadow-xl transition-all duration-300'
};

const sizeVariants = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-6 py-2.5 text-base',
  lg: 'px-8 py-3 text-lg'
};

export const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  size = 'md', 
  className, 
  children, 
  ...props 
}) => {
  return (
    <motion.button
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      className={clsx(
        'rounded-xl font-semibold transition-all duration-300 focus:ring-4 focus:ring-neon-pink/30 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center',
        buttonVariants[variant],
        sizeVariants[size],
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
};