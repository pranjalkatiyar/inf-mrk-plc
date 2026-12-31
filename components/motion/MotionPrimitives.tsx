'use client';

import { useRef } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

export const PREMIUM_EASE = [0.22, 1, 0.36, 1] as const;

export const SPRING_SNAPPY = {
  type: 'spring' as const,
  stiffness: 420,
  damping: 32,
  mass: 0.7,
};

export const SPRING_SOFT = {
  type: 'spring' as const,
  stiffness: 260,
  damping: 26,
  mass: 0.85,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 'some' as const,
};

/**
 * Smooth page transition wrapper keyed by the current route.
 * Keeps route changes fluid without heavy layout thrashing or flicker.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <>{children}</>;
  }

  const transitionKey =
    pathname === '/me' || pathname.startsWith('/me/') || pathname === '/profile' || pathname.startsWith('/profile/')
      ? '/me'
      : pathname;

  return (
    <motion.div
      key={transitionKey}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.38, ease: PREMIUM_EASE }}
      className="will-change-transform"
    >
      {children}
    </motion.div>
  );
}

/**
 * Ultra-thin scroll progress bar mounted beneath the sticky navigation bar.
 */
export function ScrollProgressBar() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 36,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-ink/35 pointer-events-none"
    />
  );
}

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  y?: number;
  scale?: number;
  /** When true, animates immediately on mount instead of waiting for viewport entry. */
  immediate?: boolean;
}

/**
 * Reusable fade-in + slide-up + optional subtle scale reveal.
 * Uses GPU-only transforms and opacity. Respects reduced motion automatically via MotionConfig.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  duration = 0.56,
  y = 18,
  scale = 1,
  immediate = false,
}: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const initial = { opacity: 0, y, scale };
  const target = { opacity: 1, y: 0, scale: 1 };

  if (immediate) {
    return (
      <motion.div
        initial={initial}
        animate={target}
        transition={{ duration, delay, ease: PREMIUM_EASE }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={initial}
      whileInView={target}
      viewport={VIEWPORT_ONCE}
      transition={{ duration, delay, ease: PREMIUM_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGroupProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  delayChildren?: number;
  immediate?: boolean;
}

/**
 * Coordinates staggered entrance animations across child `StaggerItem` nodes.
 */
export function StaggerGroup({
  children,
  className,
  stagger = 0.075,
  delayChildren = 0.04,
  immediate = false,
}: StaggerGroupProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren,
      },
    },
  };

  if (immediate) {
    return (
      <motion.div
        initial="hidden"
        animate="visible"
        variants={variants}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={variants}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: React.ReactNode;
  className?: string;
  y?: number;
  scale?: number;
  duration?: number;
}

export function StaggerItem({
  children,
  className,
  y = 16,
  scale = 0.99,
  duration = 0.5,
}: StaggerItemProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y, scale },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration, ease: PREMIUM_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxFrameProps {
  children: React.ReactNode;
  className?: string;
  offset?: number;
}

/**
 * Lightweight scroll-linked parallax wrapper (`y` transform only).
 */
export function ParallaxFrame({
  children,
  className,
  offset = 28,
}: ParallaxFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className={className}>
      {prefersReduced ? (
        children
      ) : (
        <motion.div style={{ y }} className="w-full h-full will-change-transform">
          {children}
        </motion.div>
      )}
    </div>
  );
}

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

/**
 * Subtle magnetic cursor pull wrapper for desktop hero CTAs.
 * Automatically stays static on touch devices and when reduced motion is enabled.
 */
export function MagneticButton({
  children,
  className,
  strength = 0.18,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, SPRING_SOFT);
  const y = useSpring(rawY, SPRING_SOFT);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !ref.current) return;
    if (typeof window !== 'undefined' && !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return;
    }
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    rawX.set((event.clientX - centerX) * strength);
    rawY.set((event.clientY - centerY) * strength);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  if (prefersReduced) {
    return <div className={cn('inline-flex', className)}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x, y }}
      className={cn('inline-flex', className)}
    >
      {children}
    </motion.div>
  );
}

interface AnimatedCollapseProps {
  open: boolean;
  children: React.ReactNode;
  className?: string;
}

/**
 * Smooth height + opacity accordion/drawer transition.
 */
export function AnimatedCollapse({ open, children, className }: AnimatedCollapseProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return open ? <div className={className}>{children}</div> : null;
  }

  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{
            opacity: 1,
            height: 'auto',
            transition: {
              height: { duration: 0.28, ease: PREMIUM_EASE },
              opacity: { duration: 0.22, delay: 0.04, ease: 'easeOut' },
            },
          }}
          exit={{
            opacity: 0,
            height: 0,
            transition: {
              height: { duration: 0.22, ease: PREMIUM_EASE },
              opacity: { duration: 0.14, ease: 'easeIn' },
            },
          }}
          className={cn('overflow-hidden', className)}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Clean shimmer skeleton placeholder cards used in route Suspense fallbacks.
 */
export function MarketplaceSkeleton() {
  return (
    <div className="max-w-[1280px] mx-auto px-6 sm:px-8 py-16">
      <div className="h-4 w-24 rounded-full skeleton-shimmer mb-4" />
      <div className="h-12 w-full max-w-md rounded-2xl skeleton-shimmer mb-10" />
      <div className="h-24 w-full rounded-2xl skeleton-shimmer mb-8" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[0, 1, 2].map((idx) => (
          <div
            key={idx}
            className="bg-card rounded-2xl p-6 border border-hairline flex flex-col gap-4"
          >
            <div className="flex justify-between">
              <div className="h-3.5 w-24 rounded-full skeleton-shimmer" />
              <div className="h-3.5 w-20 rounded-full skeleton-shimmer" />
            </div>
            <div className="h-6 w-3/4 rounded-lg skeleton-shimmer" />
            <div className="h-4 w-full rounded-lg skeleton-shimmer" />
            <div className="h-4 w-2/3 rounded-lg skeleton-shimmer" />
            <div className="pt-4 border-t border-hairline flex items-center justify-between">
              <div className="h-5 w-20 rounded-lg skeleton-shimmer" />
              <div className="h-8 w-24 rounded-full skeleton-shimmer" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function BriefFormSkeleton() {
  return (
    <div className="max-w-[1280px] mx-auto px-6 sm:px-8 py-16">
      <div className="h-4 w-32 rounded-full skeleton-shimmer mb-8" />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 h-80 rounded-3xl skeleton-shimmer" />
        <div className="lg:col-span-7 h-96 rounded-3xl skeleton-shimmer" />
      </div>
    </div>
  );
}
