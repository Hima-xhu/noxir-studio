'use client';

import React from 'react';
import { cn } from '@/lib/utils';

type SkeletonVariant = 'line' | 'circle' | 'card' | 'chart';

interface SkeletonProps {
  variant?: SkeletonVariant;
  width?: string | number;
  height?: string | number;
  className?: string;
}

const Skeleton: React.FC<SkeletonProps> = ({
  variant = 'line',
  width,
  height,
  className,
}) => {
  const style: React.CSSProperties = {
    width: typeof width === 'number' ? `${width}px` : width,
    height: typeof height === 'number' ? `${height}px` : height,
  };

  if (variant === 'circle') {
    return (
      <div
        className={cn('skeleton rounded-full', className)}
        style={{
          width: typeof width === 'number' ? `${width}px` : width || '40px',
          height: typeof height === 'number' ? `${height}px` : height || '40px',
        }}
      />
    );
  }

  if (variant === 'card') {
    return (
      <div
        className={cn(
          'rounded-xl overflow-hidden border border-border/50',
          className
        )}
        style={style}
      >
        {/* Image placeholder */}
        <div className="skeleton h-32 w-full rounded-none" />
        {/* Content placeholders */}
        <div className="p-4 space-y-3">
          <div className="skeleton h-4 w-3/4" />
          <div className="skeleton h-3 w-full" />
          <div className="skeleton h-3 w-5/6" />
          <div className="flex items-center gap-2 pt-2">
            <div className="skeleton h-6 w-6 rounded-full" />
            <div className="skeleton h-3 w-20" />
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'chart') {
    return (
      <div
        className={cn('space-y-3', className)}
        style={style}
      >
        {/* Chart header */}
        <div className="flex items-center justify-between">
          <div className="skeleton h-5 w-28" />
          <div className="skeleton h-4 w-16" />
        </div>
        {/* Chart bars */}
        <div className="flex items-end gap-2 h-32">
          {[65, 40, 80, 55, 90, 70, 45, 85, 60, 75, 50, 95].map((h, i) => (
            <div
              key={i}
              className="skeleton flex-1 rounded-t-sm"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
        {/* Chart labels */}
        <div className="flex justify-between">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="skeleton h-3 w-6" />
          ))}
        </div>
      </div>
    );
  }

  // Default: line variant
  return (
    <div
      className={cn('skeleton', className)}
      style={{
        width: typeof width === 'number' ? `${width}px` : width || '100%',
        height: typeof height === 'number' ? `${height}px` : height || '16px',
      }}
    />
  );
};

/* ── Convenience sub-components ──────────────────────────── */

const SkeletonText: React.FC<{ lines?: number; className?: string }> = ({
  lines = 3,
  className,
}) => {
  return (
    <div className={cn('space-y-2.5', className)}>
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="skeleton"
          style={{
            height: '14px',
            width: i === lines - 1 ? '60%' : '100%',
          }}
        />
      ))}
    </div>
  );
};

const SkeletonAvatar: React.FC<{ size?: number; className?: string }> = ({
  size = 40,
  className,
}) => {
  return (
    <div
      className={cn('skeleton rounded-full', className)}
      style={{ width: size, height: size }}
    />
  );
};

export { Skeleton as default, SkeletonText, SkeletonAvatar };
