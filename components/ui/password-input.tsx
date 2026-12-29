'use client';

import { forwardRef, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { getPasswordStrength } from '@/lib/validation/auth';
import { cn } from '@/lib/utils';
import { Input, type InputProps } from './form-controls';

export interface PasswordInputProps extends Omit<InputProps, 'type' | 'suffixSlot'> {
  showStrength?: boolean;
  strengthValue?: string;
}

export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ showStrength = false, strengthValue = '', className, ...props }, ref) => {
    const [visible, setVisible] = useState(false);
    const strength = getPasswordStrength(strengthValue);

    const barColor =
      strength.score >= 3
        ? 'bg-emerald-700'
        : strength.score === 2
          ? 'bg-amber-500'
          : strength.score === 1
            ? 'bg-rose-500'
            : 'bg-hairline';

    return (
      <div className="flex flex-col gap-1.5">
        <Input
          ref={ref}
          type={visible ? 'text' : 'password'}
          className={className}
          suffixSlot={
            <button
              type="button"
              onClick={() => setVisible((prev) => !prev)}
              aria-label={visible ? 'Hide password' : 'Show password'}
              className="text-ink-muted hover:text-ink transition-colors p-0.5 rounded"
            >
              {visible ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          }
          {...props}
        />

        {showStrength && (
          <div className="flex items-center gap-1.5 pt-0.5" aria-live="polite">
            {[1, 2, 3, 4].map((step) => (
              <span
                key={step}
                className={cn(
                  'h-1 flex-1 rounded-full transition-colors duration-300',
                  strength.score >= step ? barColor : 'bg-hairline'
                )}
              />
            ))}
            <span className="text-[11px] text-ink-muted ml-1.5 whitespace-nowrap">
              {strength.label}
            </span>
          </div>
        )}
      </div>
    );
  }
);

PasswordInput.displayName = 'PasswordInput';
