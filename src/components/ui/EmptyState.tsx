'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import Button from '@/components/ui/Button';

interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  action?: () => void;
  actionLabel?: string;
  className?: string;
}

const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  action,
  actionLabel,
  className,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={cn(
        'flex flex-col items-center justify-center text-center',
        'py-16 px-8',
        className
      )}
    >
      {/* Icon container */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.1, type: 'spring', stiffness: 200, damping: 15 }}
        className={cn(
          'relative flex items-center justify-center',
          'h-24 w-24 rounded-2xl mb-6',
          'bg-gradient-to-br from-nox-purple/10 to-nox-blue/10',
          'border border-nox-purple/10'
        )}
      >
        {/* Floating rings */}
        <div className="absolute inset-0 rounded-2xl border border-nox-purple/5 animate-pulse-soft" />
        <div
          className="absolute -inset-2 rounded-3xl border border-nox-purple/[0.03] animate-pulse-soft"
          style={{ animationDelay: '1s' }}
        />

        <span className="text-nox-purple/70 [&_svg]:h-10 [&_svg]:w-10">
          {icon}
        </span>
      </motion.div>

      {/* Title */}
      <motion.h3
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.4 }}
        className="text-xl font-semibold text-foreground mb-2"
      >
        {title}
      </motion.h3>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.4 }}
        className="text-sm text-muted-foreground max-w-sm leading-relaxed mb-6"
      >
        {description}
      </motion.p>

      {/* Action button */}
      {action && actionLabel && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.4 }}
        >
          <Button variant="primary" onClick={action}>
            {actionLabel}
          </Button>
        </motion.div>
      )}
    </motion.div>
  );
};

export default EmptyState;
