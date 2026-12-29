'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { AlertTriangle, CheckCircle2, Flag, ShieldCheck } from 'lucide-react';
import { CREATOR_DEALS_LIST, formatCurrency } from '@/lib/collabs-data';
import { useCollabs } from '@/components/CollabsProvider';
import { RoleMismatchGuard } from '@/components/RoleMismatchGuard';
import { WorkspaceSubNav } from '@/components/WorkspaceSubNav';
import {
  AnimatedCollapse,
  PREMIUM_EASE,
  SPRING_SNAPPY,
} from '@/components/motion/MotionPrimitives';

export default function CreatorDealsPage() {
  const { mediaKitProfile, pitches, joinedProfile, openJoinModal } = useCollabs();
  const [filter, setFilter] = useState<'all' | 'clean' | 'flagged'>('all');
  const [openDrawers, setOpenDrawers] = useState<Record<string, boolean>>({});

  const visibleDeals = useMemo(() => {
    if (filter === 'all') return CREATOR_DEALS_LIST;
    return CREATOR_DEALS_LIST.filter((deal) => deal.status === filter);
  }, [filter]);

  const toggleDrawer = (id: string) => {
    setOpenDrawers((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  if (joinedProfile?.role === 'brand') {
    return (
      <RoleMismatchGuard
        requiredRole="creator"
        title="Open Brand Deals are for creators"
        description="Your brand account cannot pitch other brands' campaign briefs. Use Brand Console to review incoming creator pitches and invite talent."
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
              {mediaKitProfile.handle} · Onboarded
            </span>
          }
        />

        {/* HEADER */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
          <div>
            <span className="text-xs font-semibold tracking-[0.08em] text-ink-muted block mb-3">
              Creator Post-Onboarding Console
            </span>
            <h1 className="font-display text-[clamp(2.2rem,4vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-ink headline-balance mb-3">
              Open Brand Deals &amp; Trust Ratings
            </h1>
            <p className="text-lg leading-[1.6] text-ink-muted max-w-2xl">
              Every open brief matched to your profile, complete with verified creator ratings,
              payout speeds, and any reported brand issues before you pitch.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 shrink-0">
            <div className="bg-card border border-hairline rounded-2xl px-4 py-3">
              <div className="font-tabular text-xl font-bold text-ink">12</div>
              <div className="text-xs text-ink-muted">Open deals</div>
            </div>
            <div className="bg-card border border-hairline rounded-2xl px-4 py-3">
              <div className="font-tabular text-xl font-bold text-ink">4.8 ★</div>
              <div className="text-xs text-ink-muted">Avg. brand rating</div>
            </div>
            <div className="bg-card border border-hairline rounded-2xl px-4 py-3">
              <div className="font-tabular text-xl font-bold text-emerald-700">100%</div>
              <div className="text-xs text-ink-muted">Escrow funded</div>
            </div>
          </div>
        </div>

        {/* FILTER BAR */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b border-hairline">
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'all', label: 'All Open Deals (4)' },
                { id: 'clean', label: 'Zero-Issue Brands (2)' },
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
                      layoutId="creator-deals-filter"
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
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>Ratings verified from completed escrow payouts</span>
          </div>
        </div>

        {/* DEALS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleDeals.map((deal, idx) => {
            const isExpanded = Boolean(openDrawers[deal.id]);
            const alreadyPitched = pitches.some((p) => p.briefId === deal.briefId);
            return (
              <motion.article
                key={deal.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.32,
                  delay: Math.min(idx * 0.05, 0.2),
                  ease: PREMIUM_EASE,
                }}
                className="bg-card rounded-3xl p-7 border border-hairline flex flex-col justify-between gap-6 card-hover-lift"
              >
                <div className="flex flex-col gap-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs mb-1.5">
                        <span className="font-semibold text-ink-muted">{deal.brand}</span>
                        <span className="text-ink-muted" aria-hidden="true">
                          ·
                        </span>
                        <span className="text-emerald-700 font-semibold">Escrow Funded</span>
                      </div>
                      <h2 className="font-display text-[22px] font-semibold tracking-tight text-ink">
                        {deal.title}
                      </h2>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="font-tabular font-bold text-xl text-ink">
                        {formatCurrency(deal.budget)}
                      </div>
                      <div className="text-xs text-ink-muted">{deal.deliverables}</div>
                    </div>
                  </div>

                  <p className="text-sm text-ink-muted leading-relaxed">{deal.description}</p>

                  {/* RATING & ISSUE BOX */}
                  <div className="bg-panel rounded-2xl p-4 sm:p-5 border border-hairline flex flex-col gap-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="font-tabular text-sm font-bold text-ink">
                          {deal.rating} ★
                        </span>
                        <span className="text-xs text-ink-muted">
                          ({deal.reviewCount} creator reviews)
                        </span>
                      </div>
                      <span
                        className={`text-xs font-medium flex items-center gap-1 ${
                          deal.statusTone === 'emerald'
                            ? 'text-emerald-700'
                            : deal.statusTone === 'amber'
                              ? 'text-amber-800'
                              : 'text-rose-700'
                        }`}
                      >
                        {deal.statusTone === 'emerald' ? (
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                        ) : deal.statusTone === 'amber' ? (
                          <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                        ) : (
                          <Flag className="w-3.5 h-3.5 shrink-0" />
                        )}
                        {deal.statusLabel}
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 pt-3 border-t border-hairline text-xs">
                      <div>
                        <span className="text-ink-muted block">Payout Speed</span>
                        <span className="font-tabular font-semibold text-ink">
                          {deal.payoutSpeed}
                        </span>
                      </div>
                      <div>
                        <span className="text-ink-muted block">On-Time Release</span>
                        <span className="font-tabular font-semibold text-ink">
                          {deal.onTimeRelease}
                        </span>
                      </div>
                      <div>
                        <span className="text-ink-muted block">Revision Rate</span>
                        <span className="font-tabular font-semibold text-ink">
                          {deal.revisionRate}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleDrawer(deal.id)}
                      aria-expanded={isExpanded}
                      className="text-left text-xs font-semibold text-ink underline underline-offset-4 hover:opacity-75 self-start"
                    >
                      {isExpanded
                        ? 'Hide creator reviews & issue log'
                        : 'Inspect creator reviews & issue log →'}
                    </button>

                    <AnimatedCollapse open={isExpanded}>
                      <div className="pt-3 border-t border-hairline text-xs text-ink-muted space-y-1.5 leading-relaxed">
                        <p className="text-ink">{deal.reviewQuote}</p>
                        <p>{deal.issueSummary}</p>
                      </div>
                    </AnimatedCollapse>
                  </div>
                </div>

                <div className="pt-4 border-t border-hairline flex items-center justify-between gap-3">
                  {joinedProfile ? (
                    <Link
                      href="/collab-flow"
                      className="text-xs font-medium text-ink-muted hover:text-ink transition-colors nav-link-underline py-0.5"
                    >
                      Preview Collab Flow →
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => openJoinModal('creator')}
                      className="text-xs font-medium text-ink-muted hover:text-ink transition-colors nav-link-underline py-0.5"
                    >
                      Sign in for Collab Flow →
                    </button>
                  )}
                  <Link
                    href={`/pitch-brief?briefId=${deal.briefId}`}
                    className="bg-ink text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-ink/90 btn-press whitespace-nowrap"
                  >
                    {alreadyPitched ? 'Edit Pitch' : 'Pitch Brief'}
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
