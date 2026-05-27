'use client';

import React from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { getInitials } from '@/lib/utils';

type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
type AvatarStatus = 'online' | 'offline' | 'away';

interface AvatarProps {
  src?: string | null;
  name: string;
  size?: AvatarSize;
  status?: AvatarStatus;
  className?: string;
}

const sizeClasses: Record<AvatarSize, string> = {
  xs: 'h-6 w-6 text-[10px]',
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-14 w-14 text-lg',
  xl: 'h-20 w-20 text-xl',
};

const imageSizes: Record<AvatarSize, number> = {
  xs: 24,
  sm: 32,
  md: 40,
  lg: 56,
  xl: 80,
};

const statusSizeClasses: Record<AvatarSize, string> = {
  xs: 'h-1.5 w-1.5 border',
  sm: 'h-2 w-2 border',
  md: 'h-2.5 w-2.5 border-2',
  lg: 'h-3 w-3 border-2',
  xl: 'h-4 w-4 border-2',
};

const statusColorClasses: Record<AvatarStatus, string> = {
  online: 'bg-nox-green',
  offline: 'bg-gray-400 dark:bg-gray-500',
  away: 'bg-nox-amber',
};

const Avatar: React.FC<AvatarProps> = ({
  src,
  name,
  size = 'md',
  status,
  className,
}) => {
  const initials = getInitials(name);
  const dimension = imageSizes[size];

  return (
    <div className={cn('relative inline-flex flex-shrink-0', className)}>
      <div
        className={cn(
          'relative flex items-center justify-center',
          'rounded-full overflow-hidden',
          'bg-gradient-to-br from-nox-purple/80 to-nox-blue/80',
          'ring-2 ring-surface',
          'font-semibold text-white',
          sizeClasses[size]
        )}
      >
        {src ? (
          <Image
            src={src}
            alt={name}
            width={dimension}
            height={dimension}
            className="h-full w-full object-cover"
          />
        ) : (
          <span className="select-none">{initials}</span>
        )}
      </div>

      {/* Status indicator */}
      {status && (
        <span
          className={cn(
            'absolute bottom-0 right-0 block rounded-full',
            'border-surface',
            statusSizeClasses[size],
            statusColorClasses[status]
          )}
          aria-label={`Status: ${status}`}
        >
          {status === 'online' && (
            <span
              className={cn(
                'absolute inset-0 rounded-full animate-ping opacity-40',
                'bg-nox-green'
              )}
            />
          )}
        </span>
      )}
    </div>
  );
};

export default Avatar;
