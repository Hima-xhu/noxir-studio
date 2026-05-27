'use client';

import React from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'gradient';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'ref'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  children: React.ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: [
    'bg-gradient-to-r from-nox-purple to-nox-purple-dark',
    'text-white',
    'shadow-lg shadow-nox-purple/25',
    'hover:shadow-xl hover:shadow-nox-purple/40',
    'border border-nox-purple-light/20',
  ].join(' '),
  secondary: [
    'bg-transparent',
    'text-foreground',
    'border border-border',
    'hover:border-nox-purple/50',
    'hover:bg-nox-purple/5',
  ].join(' '),
  ghost: [
    'bg-transparent',
    'text-foreground',
    'hover:bg-white/5',
    'dark:hover:bg-white/5',
    'hover:text-nox-purple',
  ].join(' '),
  danger: [
    'bg-gradient-to-r from-nox-red to-nox-rose',
    'text-white',
    'shadow-lg shadow-nox-red/25',
    'hover:shadow-xl hover:shadow-nox-red/40',
    'border border-nox-red/20',
  ].join(' '),
  gradient: [
    'bg-[length:200%_200%]',
    'bg-gradient-to-r from-nox-purple via-nox-pink to-nox-blue',
    'text-white',
    'shadow-lg shadow-nox-purple/30',
    'hover:shadow-xl hover:shadow-nox-purple/50',
    'animate-gradient',
    'border border-white/10',
  ].join(' '),
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-xs rounded-lg gap-1.5',
  md: 'px-5 py-2.5 text-sm rounded-xl gap-2',
  lg: 'px-7 py-3.5 text-base rounded-xl gap-2.5',
};

const LoadingSpinner = ({ size }: { size: ButtonSize }) => {
  const spinnerSize = size === 'sm' ? 'h-3 w-3' : size === 'lg' ? 'h-5 w-5' : 'h-4 w-4';
  return (
    <svg
      className={cn('animate-spin', spinnerSize)}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  );
};

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      loading = false,
      disabled = false,
      icon,
      children,
      className,
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || loading;

    return (
      <motion.button
        ref={ref}
        whileHover={isDisabled ? undefined : { scale: 1.03 }}
        whileTap={isDisabled ? undefined : { scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 400, damping: 17 }}
        disabled={isDisabled}
        className={cn(
          'relative inline-flex items-center justify-center font-medium',
          'transition-all duration-300 ease-out',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nox-purple focus-visible:ring-offset-2 focus-visible:ring-offset-background',
          'cursor-pointer select-none',
          variantClasses[variant],
          sizeClasses[size],
          isDisabled && 'opacity-50 cursor-not-allowed pointer-events-none',
          className
        )}
        {...props}
      >
        {/* Hover glow overlay */}
        <span
          className={cn(
            'absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300',
            !isDisabled && 'group-hover:opacity-100',
            variant === 'primary' && 'bg-gradient-to-r from-nox-purple-light/20 to-transparent',
            variant === 'danger' && 'bg-gradient-to-r from-nox-red/20 to-transparent',
            variant === 'gradient' && 'bg-white/10'
          )}
        />

        {loading ? (
          <>
            <LoadingSpinner size={size} />
            <span className="relative z-10">{children}</span>
          </>
        ) : (
          <>
            {icon && <span className="relative z-10 flex-shrink-0">{icon}</span>}
            <span className="relative z-10">{children}</span>
          </>
        )}
      </motion.button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
