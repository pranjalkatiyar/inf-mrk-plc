'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { PREMIUM_EASE } from './motion/MotionPrimitives';

interface ModalShellProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  maxWidthClass?: string;
}

export function ModalShell({
  open,
  onClose,
  title,
  subtitle,
  children,
  maxWidthClass = 'max-w-lg',
}: ModalShellProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="collabs-modal-title"
        >
          <motion.button
            type="button"
            aria-label="Close modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            onClick={onClose}
            className="fixed inset-0 bg-neutral/40 backdrop-blur-[3px] cursor-default"
          />
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.985 }}
            transition={{ duration: 0.25, ease: PREMIUM_EASE }}
            className={cn(
              'relative w-full bg-surface border border-border rounded-[24px] shadow-[0_32px_64px_-20px_rgba(40,20,10,0.22)] max-h-[90vh] overflow-y-auto',
              maxWidthClass
            )}
          >
            <div className="flex items-start justify-between gap-4 px-5 sm:px-7 md:px-8 pt-6 pb-4 border-b border-border-subtle">
              <div className="min-w-0">
                <h2
                  id="collabs-modal-title"
                  className="font-display text-title-lg md:text-[26px] font-medium tracking-[-0.02em] text-text-primary"
                >
                  {title}
                </h2>
                {subtitle && (
                  <p className="mt-1 text-body-sm text-text-muted">{subtitle}</p>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close dialog"
                className="w-11 h-11 md:w-9 md:h-9 rounded-full flex items-center justify-center text-text-secondary hover:text-text-primary hover:bg-surface-container btn-press shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="px-5 sm:px-7 md:px-8 py-5 sm:py-6">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
