'use client';

import Link from 'next/link';
import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BadgeCheck, Plus, Trash2 } from 'lucide-react';
import { INITIAL_CREATORS } from '@/lib/collabs-data';
import { useCollabs } from '@/components/CollabsProvider';
import { SafeImage } from '@/components/SafeImage';
import { MediaKitModal } from '@/components/MediaKitModal';
import {
  PREMIUM_EASE,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from '@/components/motion/MotionPrimitives';

export default function ForCreatorsPage() {
  const { packages, removeCreatorPackage, availabilityLabel, openJoinModal } = useCollabs();
  const [kitOpen, setKitOpen] = useState(false);
  const maya = INITIAL_CREATORS[0];

  return (
    <div className="pt-14 sm:pt-20 pb-16">
      {/* Hero */}
      <section className="max-w-[1280px] mx-auto px-6 sm:px-8 mb-24 sm:mb-28">
        <StaggerGroup
          immediate
          stagger={0.08}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
        >
          <div className="lg:col-span-7 flex flex-col gap-6">
            <StaggerItem y={14}>
              <span className="text-xs font-semibold tracking-[0.08em] text-ink-muted block">
                For Creators
              </span>
            </StaggerItem>
            <StaggerItem y={20}>
              <h1 className="font-display text-[clamp(2.6rem,5vw,4.75rem)] font-semibold leading-[1.04] tracking-[-0.04em] text-ink headline-balance">
                Get booked by brands you actually love
              </h1>
            </StaggerItem>
            <StaggerItem y={16}>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/media-kit-builder"
                  className="bg-ink text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-ink/90 btn-press whitespace-nowrap"
                >
                  Build your media kit
                </Link>
                <Link
                  href="/creator-deals"
                  className="border border-hairline bg-card text-ink px-6 py-3 rounded-full text-sm font-medium hover:bg-panel btn-press whitespace-nowrap"
                >
                  Browse open briefs
                </Link>
              </div>
            </StaggerItem>
          </div>

          <StaggerItem y={18} className="lg:col-span-4 lg:col-start-9 flex flex-col gap-6 lg:pt-10">
            <p className="text-lg leading-[1.6] tracking-[-0.01em] text-ink-muted">
              Keep 100% of your creator rate. Collabs automates contracts, locks milestone funds in
              escrow before you film, and pays out in minutes.
            </p>
            <div className="grid grid-cols-3 gap-5 pt-5 border-t border-hairline">
              <div>
                <div className="font-tabular text-2xl font-bold text-ink">0%</div>
                <div className="text-xs text-ink-muted mt-1">Creator payout fee</div>
              </div>
              <div>
                <div className="font-tabular text-2xl font-bold text-ink">&lt; 2m</div>
                <div className="text-xs text-ink-muted mt-1">Escrow release</div>
              </div>
              <div>
                <div className="font-tabular text-2xl font-bold text-ink">1,400+</div>
                <div className="text-xs text-ink-muted mt-1">Active brand briefs</div>
              </div>
            </div>
          </StaggerItem>
        </StaggerGroup>
      </section>

      {/* Live Creator Media Kit Panel */}
      <section className="max-w-[1280px] mx-auto px-6 sm:px-8 mb-24 sm:mb-32">
        <Reveal scale={0.988} y={20}>
        <div className="bg-panel rounded-3xl p-6 sm:p-10 lg:p-12 border border-hairline">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="flex items-center gap-4">
                <div className="relative w-14 h-14 rounded-full overflow-hidden border border-hairline bg-card shrink-0">
                  <SafeImage
                    src={maya.avatar}
                    alt={maya.name}
                    fill
                    sizes="56px"
                    className="object-cover object-top"
                    fallbackLabel={maya.initials}
                  />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-display font-semibold text-lg text-ink">
                      {maya.name}
                    </span>
                    <BadgeCheck className="w-5 h-5 text-emerald-700" />
                  </div>
                  <span className="text-sm text-ink-muted">
                    {maya.nicheLabel} · {maya.location}
                  </span>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-ink-muted">
                Live-synced media kit updated hourly from TikTok, Instagram, and YouTube—no more
                manual PDF decks.
              </p>

              <div className="grid grid-cols-3 gap-4 bg-card p-5 rounded-2xl border border-hairline">
                <div>
                  <div className="font-tabular text-lg font-bold text-ink">{maya.followers}</div>
                  <div className="text-xs text-ink-muted mt-0.5">Total Reach</div>
                </div>
                <div>
                  <div className="font-tabular text-lg font-bold text-ink">
                    {maya.engagementRate}
                  </div>
                  <div className="text-xs text-ink-muted mt-0.5">Avg. Eng.</div>
                </div>
                <div>
                  <div className="font-tabular text-lg font-bold text-ink">{maya.roas}</div>
                  <div className="text-xs text-ink-muted mt-0.5">Brand ROAS</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-card rounded-2xl p-6 sm:p-7 border border-hairline flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-4">
                <div className="flex items-center gap-3">
                  <span className="font-semibold text-sm text-ink">
                    Standard Creator Packages
                  </span>
                  <span className="text-ink-muted" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-xs font-medium text-emerald-700">{availabilityLabel}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setKitOpen(true)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-ink hover:underline underline-offset-4 whitespace-nowrap"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Edit kit
                </button>
              </div>

              <div className="flex flex-col gap-3">
                <AnimatePresence initial={false}>
                  {packages.map((pkg) => (
                    <motion.div
                      key={pkg.id}
                      layout
                      initial={{ opacity: 0, y: 8, scale: 0.99 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, height: 0, marginBottom: 0, overflow: 'hidden' }}
                      transition={{ duration: 0.24, ease: PREMIUM_EASE }}
                      className="flex items-center justify-between gap-4 p-4 rounded-xl bg-panel border border-hairline"
                    >
                      <div className="min-w-0">
                        <div className="font-semibold text-sm text-ink truncate">{pkg.title}</div>
                        <div className="text-xs text-ink-muted mt-0.5">{pkg.details}</div>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <div className="font-tabular font-semibold text-sm text-ink">
                          {pkg.priceLabel}
                        </div>
                        {packages.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeCreatorPackage(pkg.id)}
                            aria-label={`Remove ${pkg.title}`}
                            className="text-ink-muted hover:text-ink transition-colors p-1 btn-press"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
        </Reveal>
      </section>

      {/* 3-Step Creator Workflow */}
      <section className="max-w-[1280px] mx-auto px-6 sm:px-8 mb-24 sm:mb-32">
        <Reveal className="mb-12">
          <h2 className="font-display text-[clamp(2rem,3.5vw,3.25rem)] font-semibold tracking-[-0.03em] leading-[1.08] text-ink mb-4">
            From pitch to payout in three steps
          </h2>
          <p className="text-lg text-ink-muted max-w-2xl leading-[1.6]">
            Everything you need to run your creator business without spreadsheets, chasing invoices,
            or vague email threads.
          </p>
        </Reveal>

        <StaggerGroup stagger={0.09} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StaggerItem>
            <div className="bg-card rounded-2xl p-8 border border-hairline flex flex-col justify-between min-h-[260px] h-full card-hover-lift">
              <span className="font-tabular text-xs text-ink-muted">01. Profile</span>
              <div className="mt-12">
                <h3 className="font-display text-[22px] font-semibold tracking-tight text-ink mb-2.5">
                  Sync your media kit
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed">
                  Connect your social accounts once. Your follower growth, demographics, and
                  top-performing posts stay live for brands.
                </p>
              </div>
            </div>
          </StaggerItem>

          <StaggerItem>
            <div className="bg-card rounded-2xl p-8 border border-hairline flex flex-col justify-between min-h-[260px] h-full card-hover-lift">
              <span className="font-tabular text-xs text-ink-muted">02. Brief &amp; Terms</span>
              <div className="mt-12">
                <h3 className="font-display text-[22px] font-semibold tracking-tight text-ink mb-2.5">
                  Lock in clear deliverables
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed">
                  Review pre-funded briefs with exact shot lists, revision caps, and licensing windows
                  before accepting.
                </p>
              </div>
            </div>
          </StaggerItem>

          <StaggerItem>
            <div className="bg-card rounded-2xl p-8 border border-hairline flex flex-col justify-between min-h-[260px] h-full card-hover-lift">
              <span className="font-tabular text-xs text-ink-muted">03. Payout</span>
              <div className="mt-12">
                <h3 className="font-display text-[22px] font-semibold tracking-tight text-ink mb-2.5">
                  Submit &amp; get paid instantly
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed">
                  Once your draft is approved or live, escrow funds release immediately to your bank
                  or debit card.
                </p>
              </div>
            </div>
          </StaggerItem>
        </StaggerGroup>
      </section>

      {/* Sign Off */}
      <Reveal className="max-w-[1280px] mx-auto px-6 sm:px-8 mb-10 text-center flex flex-col items-center">
        <h2 className="font-display text-[clamp(2rem,3.5vw,2.75rem)] font-semibold tracking-[-0.03em] text-ink mb-7 max-w-2xl leading-[1.1] headline-balance">
          Ready to turn your audience into predictable revenue?
        </h2>
        <div className="flex flex-wrap justify-center gap-4">
          <button
            type="button"
            onClick={() => openJoinModal('creator')}
            className="bg-ink text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-ink/90 btn-press whitespace-nowrap"
          >
            Create free creator account
          </button>
          <Link
            href="/payouts"
            className="border border-hairline bg-card text-ink px-6 py-3 rounded-full text-sm font-medium hover:bg-panel btn-press whitespace-nowrap"
          >
            Explore payouts
          </Link>
        </div>
      </Reveal>

      <MediaKitModal open={kitOpen} onClose={() => setKitOpen(false)} />
    </div>
  );
}
