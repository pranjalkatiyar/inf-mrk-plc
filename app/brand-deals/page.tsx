'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { AlertTriangle, CheckCircle2, Flag, Shield } from 'lucide-react';
import { BRAND_CREATOR_RATINGS, formatCurrency } from '@/lib/collabs-data';
import { SafeImage } from '@/components/SafeImage';
import { useCollabs } from '@/components/CollabsProvider';
import { RoleMismatchGuard } from '@/components/RoleMismatchGuard';
import { WorkspaceSubNav } from '@/components/WorkspaceSubNav';
import {
  AnimatedCollapse,
  PREMIUM_EASE,
  SPRING_SNAPPY,
} from '@/components/motion/MotionPrimitives';

export default function BrandDealsPage() {
  const { joinedProfile, openJoinModal } = useCollabs();
  const [filter, setFilter] = useState<'all' | 'clean' | 'flagged'>('all');
  const [openDrawers, setOpenDrawers] = useState<Record<string, boolean>>({});

  const visibleCreators = useMemo(() => {
    if (filter === 'all') return BRAND_CREATOR_RATINGS;
    return BRAND_CREATOR_RATINGS.filter((creator) => creator.status === filter);
  }, [filter]);

  const toggleDrawer = (id: string) => {
    setOpenDrawers((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  if (joinedProfile?.role === 'creator') {
    return (
      <RoleMismatchGuard
        requiredRole="brand"
        title="Brand Console is for brands"
        description="Creator accounts cannot review pitches or send brand invitations. Head to Creator Deals to browse pre-funded briefs and track your ratings."
      />
    );
  }

  return (
    <div className="pt-12 sm:pt-16 pb-20">
      <section className="max-w-[1280px] mx-auto px-6 sm:px-8">
        {/* Top contextual bar */}
        <WorkspaceSubNav
          rightSlot={
            <span className="font-medium text-emerald-700 text-xs">
              Solstice Skincare · Verified
            </span>
          }
        />

        {/* HEADER */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
          <div>
            <span className="text-xs font-semibold tracking-[0.08em] text-ink-muted block mb-3">
              Brand Post-Onboarding Console
            </span>
            <h1 className="font-display text-[clamp(2.2rem,4vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-ink headline-balance mb-3">
              Matched Creators &amp; Delivery Ratings
            </h1>
            <p className="text-lg leading-[1.6] text-ink-muted max-w-2xl">
              Review creators who pitched your open brief, with verified brand ratings, ROAS
              history, and any past delivery or compliance issues.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 shrink-0">
            <div className="bg-card border border-hairline rounded-2xl px-4 py-3">
              <div className="font-tabular text-xl font-bold text-ink">28</div>
              <div className="text-xs text-ink-muted">Creator pitches</div>
            </div>
            <div className="bg-card border border-hairline rounded-2xl px-4 py-3">
              <div className="font-tabular text-xl font-bold text-ink">4.8 ★</div>
              <div className="text-xs text-ink-muted">Avg. rating</div>
            </div>
            <div className="bg-card border border-hairline rounded-2xl px-4 py-3">
              <div className="font-tabular text-xl font-bold text-emerald-700">98%</div>
              <div className="text-xs text-ink-muted">On-time delivery</div>
            </div>
          </div>
        </div>

        {/* FILTER BAR */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b border-hairline">
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'all', label: 'All Matched Creators (4)' },
                { id: 'clean', label: 'Zero-Issue History (2)' },
                { id: 'flagged', label: 'Has Issue History (2)' },
              ] as const
            ).map((btn) => {
              const active = filter === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setFilter(btn.id)}
                  className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                    active
                      ? 'text-white'
                      : 'bg-card border border-hairline text-ink-muted hover:text-ink'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="brand-deals-filter"
                      transition={SPRING_SNAPPY}
                      className="absolute inset-0 rounded-full bg-ink shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{btn.label}</span>
                </button>
              );
            })}
          </div>

          <div className="text-xs text-ink-muted flex items-center gap-1.5">
            <Shield className="w-4 h-4 shrink-0" />
            <span>Audience authenticity &amp; FTC compliance audited</span>
          </div>
        </div>

        {/* CREATORS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleCreators.map((creator, idx) => {
            const isExpanded = Boolean(openDrawers[creator.id]);
            return (
              <motion.article
                key={creator.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.32,
                  delay: Math.min(idx * 0.05, 0.2),
                  ease: PREMIUM_EASE,
                }}
                className="bg-card rounded-3xl p-7 border border-hairline flex flex-col justify-between gap-6 group card-hover-lift"
              >
                <div className="flex flex-col gap-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5 min-w-0">
                      {creator.avatar ? (
                        <div className="relative w-12 h-12 rounded-full overflow-hidden border border-hairline bg-panel shrink-0">
                          <SafeImage
                            src={creator.avatar}
                            alt={creator.name}
                            fill
                            sizes="48px"
                            className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                            fallbackLabel={creator.initials}
                          />
                        </div>
                      ) : (
                        <div className="w-12 h-12 rounded-full bg-ink text-white flex items-center justify-center font-bold text-sm shrink-0">
                          {creator.initials}
                        </div>
                      )}
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h2 className="font-display text-[20px] font-semibold tracking-tight text-ink">
                            {creator.name}
                          </h2>
                          <span className="font-tabular text-xs font-medium text-ink-muted">
                            {creator.engagementRate} Eng.
                          </span>
                        </div>
                        <div className="text-xs text-ink-muted truncate">
                          {creator.handle} · {creator.niche} · {creator.followers}
                        </div>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="font-tabular font-bold text-xl text-ink">
                        {formatCurrency(creator.pitchQuote)}
                      </div>
                      <div className="text-xs text-ink-muted">Pitch quote</div>
                    </div>
                  </div>

                  <p className="text-sm text-ink-muted leading-relaxed">{creator.description}</p>

                  <div className="bg-panel rounded-2xl p-4 sm:p-5 border border-hairline flex flex-col gap-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="font-tabular text-sm font-bold text-ink">
                          {creator.rating} ★
                        </span>
                        <span className="text-xs text-ink-muted">
                          ({creator.dealCount} brand deals)
                        </span>
                      </div>
                      <span
                        className={`text-xs font-medium flex items-center gap-1 ${
                          creator.statusTone === 'emerald'
                            ? 'text-emerald-700'
                            : creator.statusTone === 'amber'
                              ? 'text-amber-800'
                              : 'text-rose-700'
                        }`}
                      >
                        {creator.statusTone === 'emerald' ? (
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                        ) : creator.statusTone === 'amber' ? (
                          <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                        ) : (
                          <Flag className="w-3.5 h-3.5 shrink-0" />
                        )}
                        {creator.statusLabel}
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 pt-3 border-t border-hairline text-xs">
                      <div>
                        <span className="text-ink-muted block">On-Time Drafts</span>
                        <span className="font-tabular font-semibold text-ink">
                          {creator.onTimeDrafts}
                        </span>
                      </div>
                      <div>
                        <span className="text-ink-muted block">Avg. Brand ROAS</span>
                        <span className="font-tabular font-semibold text-ink">
                          {creator.avgRoas}
                        </span>
                      </div>
                      <div>
                        <span className="text-ink-muted block">FTC Compliance</span>
                        <span className="font-tabular font-semibold text-ink">
                          {creator.ftcCompliance}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleDrawer(creator.id)}
                      aria-expanded={isExpanded}
                      className="text-left text-xs font-semibold text-ink underline underline-offset-4 hover:opacity-75 self-start"
                    >
                      {isExpanded
                        ? 'Hide brand reviews & issue log'
                        : 'Inspect brand reviews & issue log →'}
                    </button>

                    <AnimatedCollapse open={isExpanded}>
                      <div className="pt-3 border-t border-hairline text-xs text-ink-muted space-y-1.5 leading-relaxed">
                        <p className="text-ink">{creator.reviewQuote}</p>
                        {creator.issueSummary && <p>{creator.issueSummary}</p>}
                      </div>
                    </AnimatedCollapse>
                  </div>
                </div>

                <div className="pt-4 border-t border-hairline flex items-center justify-between gap-3">
                  <Link
                    href={creator.status === 'clean' ? '/profile' : '/hire-creators'}
                    className="text-xs font-medium text-ink-muted hover:text-ink transition-colors nav-link-underline py-0.5"
                  >
                    {creator.status === 'clean' ? 'View Portfolio →' : 'Adjust Brief →'}
                  </Link>
                  {joinedProfile ? (
                    <Link
                      href="/collab-flow"
                      className="bg-ink text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-ink/90 btn-press whitespace-nowrap"
                    >
                      Agree &amp; Start Collab
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => openJoinModal('brand')}
                      className="bg-ink text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-ink/90 btn-press whitespace-nowrap"
                    >
                      Agree &amp; Start Collab
                    </button>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
