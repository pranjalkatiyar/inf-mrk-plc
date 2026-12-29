'use client';

import Link from 'next/link';
import { ShieldAlert } from 'lucide-react';
import { Reveal } from './motion/MotionPrimitives';

interface RoleMismatchGuardProps {
  requiredRole: 'creator' | 'brand';
  title: string;
  description: string;
}

export function RoleMismatchGuard({
  requiredRole,
  title,
  description,
}: RoleMismatchGuardProps) {
  const isCreatorRequired = requiredRole === 'creator';
  const currentLabel = isCreatorRequired ? 'Brand' : 'Creator';
  const primaryHref = isCreatorRequired ? '/brand-deals' : '/creator-deals';
  const primaryLabel = isCreatorRequired ? 'Go to Brand Console' : 'Go to Creator Deals';
  const secondaryHref = isCreatorRequired
    ? '/marketplace?tab=creators'
    : '/marketplace?tab=briefs';
  const secondaryLabel = isCreatorRequired ? 'Find Creators' : 'Browse Open Briefs';

  return (
    <div className="pt-14 sm:pt-20 pb-20">
      <section className="max-w-[1280px] mx-auto px-6 sm:px-8">
        <Reveal immediate y={14}>
          <div className="max-w-xl mx-auto bg-card rounded-3xl p-8 sm:p-10 border border-hairline text-center flex flex-col items-center gap-5">
            <div className="w-12 h-12 rounded-2xl bg-panel border border-hairline flex items-center justify-center text-ink">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div className="space-y-2">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-panel border border-hairline text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                {currentLabel} Account · {isCreatorRequired ? 'Creator-only page' : 'Brand-only page'}
              </span>
              <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
                {title}
              </h1>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                {description}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <Link
                href={primaryHref}
                className="bg-ink text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-ink/90 btn-press whitespace-nowrap"
              >
                {primaryLabel}
              </Link>
              <Link
                href={secondaryHref}
                className="border border-hairline bg-card text-ink px-5 py-2.5 rounded-full text-sm font-medium hover:bg-panel btn-press whitespace-nowrap"
              >
                {secondaryLabel}
              </Link>
            </div>
            <Link
              href="/dashboard"
              className="text-xs font-medium text-ink-muted hover:text-ink underline underline-offset-4 pt-2"
            >
              Return to Dashboard
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
