'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface ProgressProps {
  value: number; // 0–100
  label?: string;
  showPercentage?: boolean;
  size?: 'sm' | 'md' | 'lg';
  color?: 'purple' | 'blue' | 'green' | 'pink' | 'gradient';
  className?: string;
}

const heightClasses: Record<string, string> = {
  sm: 'h-1.5',
  md: 'h-2.5',
  lg: 'h-4',
};

const colorClasses: Record<string, string> = {
  purple: 'bg-gradient-to-r from-nox-purple to-nox-purple-light',
  blue: 'bg-gradient-to-r from-nox-blue to-nox-cyan',
  green: 'bg-gradient-to-r from-nox-green to-emerald-400',
  pink: 'bg-gradient-to-r from-nox-pink to-nox-rose',
  gradient: 'bg-gradient-to-r from-nox-purple via-nox-pink to-nox-blue',
};

const glowClasses: Record<string, string> = {
  purple: 'shadow-[0_0_12px_rgba(124,58,237,0.4)]',
  blue: 'shadow-[0_0_12px_rgba(59,130,246,0.4)]',
  green: 'shadow-[0_0_12px_rgba(16,185,129,0.4)]',
  pink: 'shadow-[0_0_12px_rgba(236,72,153,0.4)]',
  gradient: 'shadow-[0_0_12px_rgba(124,58,237,0.3)]',
};

const Progress: React.FC<ProgressProps> = ({
  value,
  label,
  showPercentage = false,
  size = 'md',
  color = 'purple',
  className,
}) => {
  const clampedValue = Math.min(100, Math.max(0, value));

  return (
    <div className={cn('w-full', className)}>
      {/* Label row */}
      {(label || showPercentage) && (
        <div className="flex items-center justify-between mb-2">
          {label && (
            <span className="text-sm font-medium text-foreground">
              {label}
            </span>
          )}
          {showPercentage && (
            <span className="text-xs font-mono text-muted-foreground tabular-nums">
              {Math.round(clampedValue)}%
            </span>
          )}
        </div>
      )}

      {/* Track */}
      <div
        className={cn(
          'relative w-full overflow-hidden rounded-full',
          'bg-muted',
          heightClasses[size]
        )}
        role="progressbar"
        aria-valuenow={clampedValue}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label || 'Progress'}
      >
        {/* Fill bar */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${clampedValue}%` }}
          transition={{
            duration: 0.8,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          className={cn(
            'absolute inset-y-0 left-0 rounded-full',
            colorClasses[color],
            clampedValue > 0 && glowClasses[color]
          )}
        >
          {/* Shimmer overlay */}
          <div
            className={cn(
              'absolute inset-0 rounded-full',
              'bg-gradient-to-r from-transparent via-white/20 to-transparent',
              'animate-shimmer bg-[length:200%_100%]'
            )}
          />
        </motion.div>
      </div>
    </div>
  );
};

export default Progress;
