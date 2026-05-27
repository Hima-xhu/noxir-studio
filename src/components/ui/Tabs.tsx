'use client';

import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface Tab {
  label: string;
  value: string;
}

interface TabsProps {
  tabs: Tab[];
  activeTab: string;
  onChange: (value: string) => void;
  className?: string;
}

const Tabs: React.FC<TabsProps> = ({
  tabs,
  activeTab,
  onChange,
  className,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 });

  // Calculate indicator position based on active tab
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const activeIndex = tabs.findIndex((t) => t.value === activeTab);
    const buttons = container.querySelectorAll<HTMLButtonElement>('[data-tab-button]');
    const activeButton = buttons[activeIndex];

    if (activeButton) {
      const containerRect = container.getBoundingClientRect();
      const buttonRect = activeButton.getBoundingClientRect();
      setIndicatorStyle({
        left: buttonRect.left - containerRect.left,
        width: buttonRect.width,
      });
    }
  }, [activeTab, tabs]);

  return (
    <div
      ref={containerRef}
      className={cn(
        'relative inline-flex items-center',
        'rounded-xl p-1',
        'bg-muted/50 border border-border/50',
        className
      )}
    >
      {/* Animated indicator */}
      <motion.div
        layout
        layoutId="tab-indicator"
        className={cn(
          'absolute top-1 bottom-1',
          'rounded-lg',
          'bg-gradient-to-r from-nox-purple/90 to-nox-purple-dark/90',
          'shadow-lg shadow-nox-purple/25'
        )}
        style={{
          left: indicatorStyle.left,
          width: indicatorStyle.width,
        }}
        transition={{
          type: 'spring',
          stiffness: 350,
          damping: 30,
        }}
      />

      {/* Tab buttons */}
      {tabs.map((tab) => {
        const isActive = tab.value === activeTab;
        return (
          <button
            key={tab.value}
            data-tab-button
            type="button"
            onClick={() => onChange(tab.value)}
            className={cn(
              'relative z-10 px-4 py-2 text-sm font-medium rounded-lg',
              'transition-colors duration-200',
              'focus:outline-none focus-visible:ring-2 focus-visible:ring-nox-purple focus-visible:ring-offset-1',
              isActive
                ? 'text-white'
                : 'text-muted-foreground hover:text-foreground'
            )}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
};

export default Tabs;
