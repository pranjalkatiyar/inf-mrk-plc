'use client';

import { motion } from 'motion/react';
import { SPRING_SNAPPY } from '@/components/motion/MotionPrimitives';
import { cn } from '@/lib/utils';

export interface TabOption<T extends string> {
  id: T;
  label: string;
  icon?: React.ComponentType<{ className?: string }>;
}

interface SegmentedTabsProps<T extends string> {
  options: readonly TabOption<T>[];
  value: T;
  onChange: (value: T) => void;
  layoutId: string;
  variant?: 'pill' | 'underline';
  size?: 'sm' | 'md';
  fullWidth?: boolean;
  ariaLabel?: string;
  className?: string;
}

export function SegmentedTabs<T extends string>({
  options,
  value,
  onChange,
  layoutId,
  variant = 'pill',
  size = 'sm',
  fullWidth = false,
  ariaLabel,
  className,
}: SegmentedTabsProps<T>) {
  if (variant === 'underline') {
    return (
      <div
        role="tablist"
        aria-label={ariaLabel}
        className={cn('flex items-center gap-6', className)}
      >
        {options.map(({ id, label, icon: Icon }) => {
          const active = value === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChange(id)}
              className={cn(
                'relative pb-4 -mb-[17px] text-sm flex items-center gap-1.5 transition-colors whitespace-nowrap',
                active
                  ? 'font-semibold text-ink'
                  : 'font-medium text-ink-muted hover:text-ink'
              )}
            >
              {Icon && <Icon className="w-4 h-4 shrink-0" />}
              <span>{label}</span>
              {active && (
                <motion.span
                  layoutId={layoutId}
                  transition={SPRING_SNAPPY}
                  className="absolute inset-x-0 bottom-0 h-[2px] bg-ink rounded-full"
                />
              )}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        'inline-flex items-center p-1 rounded-full bg-panel border border-hairline',
        fullWidth && 'flex w-full',
        className
      )}
    >
      {options.map(({ id, label, icon: Icon }) => {
        const active = value === id;
        return (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(id)}
            className={cn(
              'relative rounded-full flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap',
              fullWidth && 'flex-1',
              size === 'sm' ? 'px-3.5 py-1.5 text-xs font-semibold' : 'px-4 py-2 text-sm font-medium',
              active ? 'text-white' : 'text-ink-muted hover:text-ink'
            )}
          >
            {active && (
              <motion.span
                layoutId={layoutId}
                transition={SPRING_SNAPPY}
                className="absolute inset-0 rounded-full bg-ink shadow-xs"
              />
            )}
            {Icon && <Icon className="w-3.5 h-3.5 relative z-10 shrink-0" />}
            <span className="relative z-10">{label}</span>
          </button>
        );
      })}
    </div>
  );
}
