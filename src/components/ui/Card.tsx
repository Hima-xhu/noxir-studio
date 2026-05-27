'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface CardProps {
  className?: string;
  children: React.ReactNode;
  hoverable?: boolean;
  glowing?: boolean;
}

const Card: React.FC<CardProps> = ({
  className,
  children,
  hoverable = true,
  glowing = false,
}) => {
  return (
    <motion.div
      whileHover={
        hoverable
          ? { y: -4, transition: { type: 'spring', stiffness: 300, damping: 20 } }
          : undefined
      }
      className={cn(
        'glass-card relative overflow-hidden',
        'p-6',
        hoverable && 'cursor-pointer',
        glowing && 'glow-purple',
        className
      )}
    >
      {/* Subtle inner shine on top edge */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      {/* Glow overlay for glowing variant */}
      {glowing && (
        <div className="absolute inset-0 bg-gradient-to-br from-nox-purple/5 via-transparent to-nox-blue/5 pointer-events-none" />
      )}

      <div className="relative z-10">{children}</div>
    </motion.div>
  );
};

export default Card;
