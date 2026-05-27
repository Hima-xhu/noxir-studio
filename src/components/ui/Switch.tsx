'use client';

import React, { useId } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  description?: string;
  disabled?: boolean;
  className?: string;
}

const Switch: React.FC<SwitchProps> = ({
  checked,
  onChange,
  label,
  description,
  disabled = false,
  className,
}) => {
  const switchId = useId();

  return (
    <label
      htmlFor={switchId}
      className={cn(
        'inline-flex items-center gap-3 select-none',
        disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer',
        className
      )}
    >
      {/* Track */}
      <button
        id={switchId}
        role="switch"
        type="button"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => !disabled && onChange(!checked)}
        className={cn(
          'relative inline-flex h-6 w-11 flex-shrink-0 rounded-full',
          'transition-colors duration-300 ease-out',
          'focus:outline-none focus-visible:ring-2 focus-visible:ring-nox-purple focus-visible:ring-offset-2 focus-visible:ring-offset-background',
          checked
            ? 'bg-gradient-to-r from-nox-purple to-nox-purple-dark shadow-[0_0_12px_rgba(124,58,237,0.4)]'
            : 'bg-muted border border-border'
        )}
      >
        {/* Thumb */}
        <motion.span
          layout
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          className={cn(
            'absolute top-0.5 h-5 w-5 rounded-full',
            'bg-white shadow-md',
            'flex items-center justify-center',
            checked ? 'left-[22px]' : 'left-0.5'
          )}
        >
          {/* Active indicator dot */}
          <motion.span
            initial={false}
            animate={{
              scale: checked ? 1 : 0,
              opacity: checked ? 1 : 0,
            }}
            transition={{ duration: 0.15 }}
            className="h-1.5 w-1.5 rounded-full bg-nox-purple"
          />
        </motion.span>
      </button>

      {/* Labels */}
      {(label || description) && (
        <div className="flex flex-col">
          {label && (
            <span className="text-sm font-medium text-foreground">
              {label}
            </span>
          )}
          {description && (
            <span className="text-xs text-muted-foreground mt-0.5">
              {description}
            </span>
          )}
        </div>
      )}
    </label>
  );
};

export default Switch;
