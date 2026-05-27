'use client';

import React from 'react';
import { cn } from '@/lib/utils';

type BadgeVariant = 'default' | 'success' | 'warning' | 'danger' | 'info' | 'purple';

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  dot?: boolean;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  default: 'bg-muted text-muted-foreground border-border',
  success: 'bg-nox-green/10 text-nox-green border-nox-green/20',
  warning: 'bg-nox-amber/10 text-nox-amber border-nox-amber/20',
  danger: 'bg-nox-red/10 text-nox-red border-nox-red/20',
  info: 'bg-nox-blue/10 text-nox-blue border-nox-blue/20',
  purple: 'bg-nox-purple/10 text-nox-purple border-nox-purple/20',
};

const dotColors: Record<BadgeVariant, string> = {
  default: 'bg-muted-foreground',
  success: 'bg-nox-green',
  warning: 'bg-nox-amber',
  danger: 'bg-nox-red',
  info: 'bg-nox-blue',
  purple: 'bg-nox-purple',
};

const Badge: React.FC<BadgeProps> = ({
  variant = 'default',
  children,
  dot = false,
  className,
}) => {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5',
        'px-2.5 py-0.5 text-xs font-medium',
        'rounded-full border',
        'transition-colors duration-200',
        variantClasses[variant],
        className
      )}
    >
      {dot && (
        <span className="relative flex h-2 w-2">
          <span
            className={cn(
              'absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping',
              dotColors[variant]
            )}
          />
          <span
            className={cn(
              'relative inline-flex h-2 w-2 rounded-full',
              dotColors[variant]
            )}
          />
        </span>
      )}
      {children}
    </span>
  );
};

export default Badge;
