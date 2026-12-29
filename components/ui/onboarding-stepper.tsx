import Link from 'next/link';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface StepItem {
  number: number;
  label: string;
  description?: string;
  href?: string;
}

export function HorizontalStepper({
  steps,
  currentStep,
  className,
}: {
  steps: StepItem[];
  currentStep: number;
  className?: string;
}) {
  return (
    <div className={cn('flex flex-wrap items-center gap-3', className)}>
      {steps.map((step, index) => {
        const isCompleted = step.number < currentStep;
        const isCurrent = step.number === currentStep;
        const badge = (
          <span
            className={cn(
              'w-7 h-7 rounded-full text-xs font-semibold flex items-center justify-center shrink-0 transition-colors font-tabular',
              isCompleted
                ? 'bg-emerald-700 text-white'
                : isCurrent
                  ? 'bg-ink text-white'
                  : 'bg-panel border border-hairline text-ink-muted'
            )}
          >
            {isCompleted ? <Check className="w-3.5 h-3.5" /> : step.number}
          </span>
        );

        const label = (
          <span
            className={cn(
              'text-xs transition-colors whitespace-nowrap',
              isCurrent
                ? 'font-semibold text-ink'
                : isCompleted
                  ? 'font-medium text-ink-muted hover:text-ink'
                  : 'font-medium text-ink-muted'
            )}
          >
            {step.label}
          </span>
        );

        return (
          <div key={step.number} className="flex items-center gap-3">
            {isCompleted && step.href ? (
              <Link href={step.href} className="flex items-center gap-2.5">
                {badge}
                {label}
              </Link>
            ) : (
              <div className="flex items-center gap-2.5">
                {badge}
                {label}
              </div>
            )}
            {index < steps.length - 1 && (
              <span className="w-7 sm:w-10 h-[1px] bg-hairline shrink-0" aria-hidden="true" />
            )}
          </div>
        );
      })}
    </div>
  );
}

export function VerticalStepper({
  steps,
  currentStep,
  className,
}: {
  steps: StepItem[];
  currentStep: number;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'bg-panel border border-hairline rounded-2xl p-6 flex flex-col gap-4',
        className
      )}
    >
      {steps.map((step) => {
        const isCompleted = step.number < currentStep;
        const isCurrent = step.number === currentStep;
        return (
          <div key={step.number} className="flex items-start gap-3.5">
            <span
              className={cn(
                'w-7 h-7 rounded-full text-xs font-semibold flex items-center justify-center shrink-0 font-tabular',
                isCompleted
                  ? 'bg-emerald-700 text-white'
                  : isCurrent
                    ? 'bg-ink text-white'
                    : 'bg-card border border-hairline text-ink-muted'
              )}
            >
              {isCompleted ? <Check className="w-3.5 h-3.5" /> : step.number}
            </span>
            <div>
              <div className="text-sm font-semibold text-ink">{step.label}</div>
              {step.description && (
                <div className="text-xs text-ink-muted mt-0.5 leading-relaxed">
                  {step.description}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
