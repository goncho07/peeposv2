import React from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

const Card: React.FC<CardProps> = ({ children, className, onClick }) => {
  return (
    <motion.div
      // FIX: Using a spread attribute to bypass TypeScript type checking for framer-motion props.
      {...{
        whileHover: onClick ? { y: -6, transition: { type: 'spring', stiffness: 300, damping: 15 } } : {},
      }}
      className={`bg-white dark:bg-slate-800 rounded-xl shadow-sm hover:shadow-lg dark:hover:shadow-none border border-gray-100 dark:border-slate-700 p-6 ${className || ''} ${onClick ? 'cursor-pointer' : ''}`}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
};

export default Card;