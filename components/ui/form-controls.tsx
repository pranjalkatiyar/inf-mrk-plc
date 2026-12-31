'use client';

import { forwardRef } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const baseControlClasses =
  'w-full rounded-[10px] border border-hairline bg-white px-4 py-2.5 text-sm text-ink placeholder:text-text-muted transition-colors focus:border-[#e9b9b1] focus:ring-[3px] focus:ring-[#e9b9b1]/25 focus:outline-none disabled:opacity-60';

export interface FormFieldProps {
  id?: string;
  label?: React.ReactNode;
  labelRight?: React.ReactNode;
  hint?: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}

export function FormField({
  id,
  label,
  labelRight,
  hint,
  error,
  className,
  children,
}: FormFieldProps) {
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      {(label || labelRight) && (
        <div className="flex items-center justify-between gap-2">
          {label && (
            <label htmlFor={id} className="text-xs font-medium text-ink">
              {label}
            </label>
          )}
          {labelRight}
        </div>
      )}
      {children}
      {error ? (
        <p className="text-xs font-medium text-rose-700" role="alert">
          {error}
        </p>
      ) : hint ? (
        <p className="text-xs text-ink-muted">{hint}</p>
      ) : null}
    </div>
  );
}

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
  prefixSlot?: React.ReactNode;
  suffixSlot?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, hasError, prefixSlot, suffixSlot, ...props }, ref) => {
    const inputEl = (
      <input
        ref={ref}
        className={cn(
          baseControlClasses,
          hasError && 'border-rose-400 focus:border-rose-600',
          prefixSlot && 'pl-9',
          suffixSlot && 'pr-10',
          className
        )}
        {...props}
      />
    );

    if (!prefixSlot && !suffixSlot) return inputEl;

    return (
      <div className="relative flex items-center">
        {prefixSlot && (
          <span className="pointer-events-none absolute left-3.5 text-sm font-medium text-ink-muted">
            {prefixSlot}
          </span>
        )}
        {inputEl}
        {suffixSlot && (
          <span className="absolute right-3 flex items-center">{suffixSlot}</span>
        )}
      </div>
    );
  }
);
Input.displayName = 'Input';

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  hasError?: boolean;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, hasError, children, ...props }, ref) => (
    <select
      ref={ref}
      className={cn(
        baseControlClasses,
        hasError && 'border-rose-400 focus:border-rose-600',
        className
      )}
      {...props}
    >
      {children}
    </select>
  )
);
Select.displayName = 'Select';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  hasError?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, hasError, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        baseControlClasses,
        'resize-none',
        hasError && 'border-rose-400 focus:border-rose-600',
        className
      )}
      {...props}
    />
  )
);
Textarea.displayName = 'Textarea';

export function InlineAlert({
  tone = 'error',
  children,
  className,
}: {
  tone?: 'error' | 'success' | 'neutral';
  children: React.ReactNode;
  className?: string;
}) {
  const styles =
    tone === 'success'
      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
      : tone === 'error'
        ? 'bg-rose-50 border-rose-200 text-rose-800'
        : 'bg-panel border-hairline text-ink-muted';

  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      className={cn(
        'flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs font-medium leading-relaxed',
        styles,
        className
      )}
    >
      {tone === 'success' ? (
        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-700" />
      ) : tone === 'error' ? (
        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
      ) : null}
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
