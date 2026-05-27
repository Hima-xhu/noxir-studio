'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  error?: string;
  helperText?: string;
  icon?: React.ReactNode;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, icon, className, id, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');

    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-medium text-foreground/80 mb-1"
          >
            {label}
          </label>
        )}

        <div className="relative group">
          {icon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors duration-200 group-focus-within:text-nox-purple">
              {icon}
            </div>
          )}

          <input
            ref={ref}
            id={inputId}
            className={cn(
              'w-full rounded-xl px-4 py-2.5 text-sm',
              'bg-surface border border-border',
              'text-foreground placeholder:text-muted-foreground/50',
              'transition-all duration-300 ease-out',
              'focus:outline-none focus:border-nox-purple/60',
              'focus:ring-2 focus:ring-nox-purple/20',
              'focus:shadow-[0_0_20px_rgba(124,58,237,0.15)]',
              'hover:border-nox-purple/30',
              'disabled:opacity-50 disabled:cursor-not-allowed',
              icon && 'pl-10',
              error && 'border-nox-red/60 focus:border-nox-red/80 focus:ring-nox-red/20 focus:shadow-[0_0_20px_rgba(239,68,68,0.15)]',
              className
            )}
            aria-invalid={!!error}
            aria-describedby={
              error
                ? `${inputId}-error`
                : helperText
                  ? `${inputId}-helper`
                  : undefined
            }
            {...props}
          />

          {/* Focus glow ring */}
          <div
            className={cn(
              'absolute inset-0 -z-10 rounded-xl opacity-0 blur-md transition-opacity duration-300',
              'group-focus-within:opacity-100',
              error
                ? 'bg-nox-red/10'
                : 'bg-nox-purple/10'
            )}
          />
        </div>

        {error && (
          <p
            id={`${inputId}-error`}
            className="text-xs text-nox-red flex items-center gap-1 mt-1"
          >
            <svg
              className="h-3 w-3 flex-shrink-0"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                clipRule="evenodd"
              />
            </svg>
            {error}
          </p>
        )}

        {helperText && !error && (
          <p
            id={`${inputId}-helper`}
            className="text-xs text-muted-foreground mt-1"
          >
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;
