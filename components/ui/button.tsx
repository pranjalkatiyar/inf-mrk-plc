import { forwardRef } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 font-medium transition-all btn-press whitespace-nowrap disabled:opacity-60 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink',
  {
    variants: {
      variant: {
        primary: 'bg-ink text-white hover:bg-[#2c2c2e] shadow-xs hover:shadow-[0_10px_24px_-10px_rgba(29,29,31,0.45)]',
        rose: 'bg-rose-accent text-white hover:bg-rose-hover hover:shadow-[0_10px_24px_-10px_rgba(223,159,154,0.9)]',
        outline: 'border border-ink/85 bg-transparent text-ink hover:bg-ink hover:text-white',
        secondary: 'bg-border text-ink hover:bg-[#dad5cf]',
        ghost: 'text-ink-muted hover:text-ink hover:bg-panel/80',
        danger: 'bg-error text-white hover:bg-[#b54742]',
      },
      size: {
        sm: 'h-9 px-4 text-xs rounded-full',
        md: 'h-10 px-5 text-sm rounded-full',
        lg: 'h-11 px-6 text-sm rounded-full',
        icon: 'h-10 w-10 rounded-full',
        tile: 'h-10 px-3.5 text-xs font-medium rounded-full',
      },
      fullWidth: {
        true: 'w-full',
        false: '',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
      fullWidth: false,
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  loading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, fullWidth, loading, disabled, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(buttonVariants({ variant, size, fullWidth }), className)}
        {...props}
      >
        {loading && <Loader2 className="w-4 h-4 animate-spin shrink-0" />}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
