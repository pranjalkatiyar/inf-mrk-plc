'use client';

import Link from 'next/link';
import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Clock, Flag, Lock, Star } from 'lucide-react';
import { COLLAB_FLOW_STATES } from '@/lib/collabs-data';
import { useCollabs } from '@/components/CollabsProvider';
import { ModalShell } from '@/components/ModalShell';
import { WorkspaceSubNav } from '@/components/WorkspaceSubNav';
import {
  AnimatedCollapse,
  BriefFormSkeleton,
  PREMIUM_EASE,
  Reveal,
  SPRING_SNAPPY,
} from '@/components/motion/MotionPrimitives';

const ISSUE_OPTIONS = [
  'Out-of-scope request',
  'Missed SLA / Late response',
  'Deliverable mismatch',
];

const RATING_TAGS = ['Fast Payout', 'Clear Brief', 'Zero Scope Creep', 'On-Time Delivery'];

export default function CollabFlowPage() {
  const {
    hydrated,
    joinedProfile,
    openJoinModal,
    collabStep,
    setCollabStep,
    loggedIssues,
    logCollabIssue,
    mutualRatings,
    submitMutualRating,
    payoutMethods,
  } = useCollabs();

  const [issuePanelOpen, setIssuePanelOpen] = useState(false);
  const [ratingOpen, setRatingOpen] = useState(false);
  const [stars, setStars] = useState(5);
  const [selectedTags, setSelectedTags] = useState<string[]>(['Fast Payout']);
  const [comment, setComment] = useState('');
  const [ratingPublished, setRatingPublished] = useState(false);

  const effectiveRole: 'creator' | 'brand' =
    joinedProfile?.role === 'brand' ? 'brand' : 'creator';
  const current = COLLAB_FLOW_STATES[collabStep] ?? COLLAB_FLOW_STATES[2];
  const defaultPayout = payoutMethods.find((p) => p.isDefault);
  const ratingTarget =
    effectiveRole === 'creator' ? 'Solstice Skincare' : 'Maya Lin (@mayalin)';

  const handleAdvance = () => {
    if (collabStep >= COLLAB_FLOW_STATES.length - 1) {
      setRatingPublished(false);
      setRatingOpen(true);
      return;
    }
    setCollabStep(collabStep + 1);
  };

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag]
    );
  };

  const handleRatingSubmit = () => {
    submitMutualRating({
      target: ratingTarget,
      role: effectiveRole,
      stars,
      tags: selectedTags,
      comment: comment.trim(),
    });
    setRatingPublished(true);
  };

  if (!hydrated) {
    return (
      <div className="pt-12 sm:pt-16 pb-20">
        <section className="max-w-[1280px] mx-auto px-6 sm:px-8">
          <WorkspaceSubNav />
          <BriefFormSkeleton />
        </section>
      </div>
    );
  }

  if (!joinedProfile) {
    return (
      <div className="pt-12 sm:pt-16 pb-20">
        <section className="max-w-[1280px] mx-auto px-6 sm:px-8">
          <WorkspaceSubNav />
          <Reveal y={14}>
            <div className="max-w-xl mx-auto mt-10 bg-card rounded-3xl p-8 sm:p-10 border border-hairline text-center flex flex-col items-center gap-5">
              <div className="w-12 h-12 rounded-2xl bg-panel border border-hairline flex items-center justify-center text-ink">
                <Lock className="w-5 h-5" />
              </div>
              <div className="flex flex-col gap-2">
                <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-ink">
                  Sign in to access Collab Flow
                </h1>
                <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                  Track deliverables, escrow protection, issue mediation, and mutual ratings once
                  you sign in as a creator or brand.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => openJoinModal('creator')}
                  className="bg-ink text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-ink/90 btn-press whitespace-nowrap"
                >
                  Continue as Creator
                </button>
                <button
                  type="button"
                  onClick={() => openJoinModal('brand')}
                  className="border border-hairline bg-card text-ink px-5 py-2.5 rounded-full text-sm font-medium hover:bg-panel btn-press whitespace-nowrap"
                >
                  Continue as Brand
                </button>
              </div>
              <div className="pt-4 border-t border-hairline w-full flex flex-wrap items-center justify-center gap-4 text-xs text-ink-muted">
                <Link
                  href="/start-as-creator"
                  className="hover:text-ink transition-colors nav-link-underline py-0.5"
                >
                  New creator? Start here →
                </Link>
                <Link
                  href="/hire-creators"
                  className="hover:text-ink transition-colors nav-link-underline py-0.5"
                >
                  Hiring creators? →
                </Link>
              </div>
            </div>
          </Reveal>
        </section>
      </div>
    );
  }

  return (
    <div className="pt-12 sm:pt-16 pb-20">
      <section className="max-w-[1280px] mx-auto px-6 sm:px-8">
        {/* Role indicator (locked to signed-in account) */}
        <WorkspaceSubNav
          rightSlot={
            <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-panel border border-hairline text-xs font-semibold text-ink">
              {effectiveRole === 'creator'
                ? 'Creator Workspace'
                : 'Brand Workspace'}
            </span>
          }
        />

        {/* DEAL HEADER */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
          <div>
            <div className="flex flex-wrap items-center gap-3 text-xs mb-3">
              <span className="font-tabular font-semibold text-ink-muted">Collab CLB-2094</span>
              <span className="text-ink-muted" aria-hidden="true">
                ·
              </span>
              <span className="font-semibold text-emerald-700">
                State {collabStep + 1} of 6 · {current.shortTitle}
              </span>
            </div>
            <h1 className="font-display text-[clamp(2rem,4vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-ink mb-2">
              Solstice Skincare × Maya Lin
            </h1>
            <p className="text-sm sm:text-base text-ink-muted">
              Barrier Repair Serum Launch · Both parties agreed Dec 18, 2026 ·{' '}
              <span className="font-tabular font-semibold text-ink">$3,400</span> in Escrow
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/help?dealId=CLB-2094&topic=disputes"
              className="border border-hairline bg-card text-ink px-4 py-2.5 rounded-full text-sm font-medium hover:bg-panel flex items-center gap-1.5 btn-press whitespace-nowrap"
            >
              <Flag className="w-4 h-4" />
              Report Issue
            </Link>
            <button
              type="button"
              onClick={handleAdvance}
              className="bg-ink text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-ink/90 btn-press whitespace-nowrap"
            >
              {collabStep >= 5 ? 'Leave Mutual Rating' : 'Advance to Next State →'}
            </button>
          </div>
        </div>

        {/* 6-STAGE INTERACTIVE STATE MACHINE */}
        <div className="bg-card rounded-3xl p-6 border border-hairline mb-8">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4 text-xs">
            <span className="font-semibold text-ink-muted">
              Collaboration Lifecycle (Click any state to inspect)
            </span>
            <span className="text-ink-muted">
              Viewing as:{' '}
              <strong className="text-ink">
                {effectiveRole === 'creator'
                  ? 'Maya Lin (Creator)'
                  : 'Solstice Skincare (Brand)'}
              </strong>
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {COLLAB_FLOW_STATES.map((step, idx) => {
              const isCurrent = idx === collabStep;
              const isCompleted = idx < collabStep;
              return (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => setCollabStep(idx)}
                  className={`text-left p-3.5 rounded-2xl border transition-all ${
                    isCurrent
                      ? 'border-ink bg-ink text-white'
                      : isCompleted
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                        : 'border-hairline bg-panel text-ink-muted hover:text-ink'
                  }`}
                >
                  <div
                    className={`text-[11px] font-tabular mb-1 ${
                      isCurrent
                        ? 'text-zinc-300'
                        : isCompleted
                          ? 'text-emerald-700'
                          : 'text-ink-muted'
                    }`}
                  >
                    {step.num}
                  </div>
                  <div className="text-xs font-semibold leading-snug">{step.shortTitle}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* MAIN 12-COL WORKSPACE */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT 8 COLS */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            {/* Active State Action Card */}
            <div className="bg-card rounded-3xl p-7 sm:p-8 border border-hairline overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${collabStep}-${effectiveRole}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: PREMIUM_EASE }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3.5">
                      <span className="w-10 h-10 rounded-full bg-ink text-white flex items-center justify-center font-tabular text-sm font-bold shrink-0">
                        {current.num}
                      </span>
                      <div>
                        <h2 className="font-display text-[22px] font-semibold text-ink">
                          {current.title}
                        </h2>
                        <p className="text-xs text-ink-muted">{current.owner}</p>
                      </div>
                    </div>
                    <span
                      className={`text-xs font-semibold ${
                        current.badgeTone === 'emerald'
                          ? 'text-emerald-700'
                          : current.badgeTone === 'amber'
                            ? 'text-amber-800'
                            : 'text-ink-muted'
                      }`}
                    >
                      {current.badge}
                    </span>
                  </div>

                  <p className="text-sm text-ink-muted leading-relaxed mb-6">{current.desc}</p>

                  <div className="bg-panel rounded-2xl p-5 border border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="text-xs font-semibold text-ink-muted mb-1">Next Action</div>
                      <div className="text-sm font-medium text-ink">
                        {effectiveRole === 'creator' ? current.creatorNext : current.brandNext}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleAdvance}
                      className="bg-ink text-white px-5 py-2.5 rounded-full text-xs font-medium shrink-0 hover:bg-ink/90 btn-press whitespace-nowrap"
                    >
                      {effectiveRole === 'creator' ? current.creatorCta : current.brandCta} →
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Contracted Deliverables */}
            <div className="bg-card rounded-3xl p-7 sm:p-8 border border-hairline">
              <h3 className="font-display text-lg font-semibold text-ink mb-4">
                Contracted Deliverables
              </h3>
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-panel border border-hairline">
                  <div className="flex items-center gap-3 min-w-0">
                    <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-ink truncate">
                        2× Instagram Reels (AM/PM Barrier Routine)
                      </div>
                      <div className="text-xs text-ink-muted">
                        Uploaded Dec 21 · 1080×1920 · FTC disclosure verified
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-emerald-700 shrink-0">Uploaded</span>
                </div>

                <div className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-panel border border-hairline">
                  <div className="flex items-center gap-3 min-w-0">
                    <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-ink truncate">
                        3× Story Frames + Unique UTM Link
                      </div>
                      <div className="text-xs text-ink-muted">
                        Uploaded Dec 21 · Link sticker verified
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-emerald-700 shrink-0">Uploaded</span>
                </div>

                <div className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-panel border border-hairline">
                  <div className="flex items-center gap-3 min-w-0">
                    {collabStep >= 4 ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                    ) : (
                      <Clock className="w-5 h-5 text-ink-muted shrink-0" />
                    )}
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-ink truncate">
                        30-Day Paid Whitelisting Usage Rights
                      </div>
                      <div className="text-xs text-ink-muted">
                        Activates automatically upon State 05 (Approved &amp; Live)
                      </div>
                    </div>
                  </div>
                  <span
                    className={`text-xs font-semibold shrink-0 ${
                      collabStep >= 4 ? 'text-emerald-700' : 'text-ink-muted'
                    }`}
                  >
                    {collabStep >= 4 ? 'Active' : 'Pending Live'}
                  </span>
                </div>
              </div>
            </div>

            {/* Report Issue Panel */}
            <AnimatedCollapse open={issuePanelOpen}>
              <div className="bg-rose-50 border border-rose-200 rounded-3xl p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-rose-900">
                    Report an Issue or Request Mediation
                  </h3>
                  <button
                    type="button"
                    onClick={() => setIssuePanelOpen(false)}
                    className="text-xs text-rose-700 underline"
                  >
                    Close
                  </button>
                </div>
                <p className="text-xs text-rose-800 mb-4 leading-relaxed">
                  If a party requests out-of-scope work, misses a deadline, or delays feedback past
                  SLA, log it here. Escrow remains locked until resolved.
                </p>
                <div className="flex flex-wrap gap-2">
                  {ISSUE_OPTIONS.map((issue) => (
                    <button
                      key={issue}
                      type="button"
                      onClick={() => logCollabIssue(issue)}
                      className="bg-white border border-rose-300 text-rose-900 px-3.5 py-2 rounded-full text-xs font-medium hover:bg-rose-100/60 btn-press"
                    >
                      {issue}
                    </button>
                  ))}
                </div>
                {loggedIssues.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-rose-200 text-xs text-rose-900">
                    Logged in this session: <strong>{loggedIssues.join(' · ')}</strong>
                  </div>
                )}
              </div>
            </AnimatedCollapse>
          </div>

          {/* RIGHT 4 COLS */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="bg-panel rounded-3xl p-7 border border-hairline flex flex-col gap-5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-ink-muted">Escrow Ledger</span>
                <span className="font-semibold text-emerald-700">
                  {collabStep >= 5 ? 'Released' : 'Protected'}
                </span>
              </div>
              <div>
                <div className="font-tabular text-3xl font-bold text-ink">$3,400.00</div>
                <div className="text-xs text-ink-muted mt-1">
                  Funded by Solstice Skincare · 0% Creator Fee
                </div>
              </div>
              <div className="pt-4 border-t border-hairline flex flex-col gap-2.5 text-xs">
                <div className="flex justify-between gap-2">
                  <span className="text-ink-muted">Payout Method</span>
                  <span className="font-semibold text-ink font-tabular">
                    {defaultPayout
                      ? `${defaultPayout.type} (•••• ${defaultPayout.lastFour})`
                      : 'Instant ACH (•••• 4821)'}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-ink-muted">Auto-Release SLA</span>
                  <span className="font-semibold text-ink">48 hours</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-ink-muted">Active Disputes</span>
                  <span
                    className={`font-semibold font-tabular ${
                      loggedIssues.length > 0 ? 'text-rose-700' : 'text-emerald-700'
                    }`}
                  >
                    {loggedIssues.length}
                  </span>
                </div>
              </div>
              <Link
                href={effectiveRole === 'brand' ? '/payouts' : '/connect-payout'}
                className="text-center border border-hairline bg-card text-ink py-2.5 rounded-full text-xs font-medium hover:bg-canvas transition-colors"
              >
                {effectiveRole === 'brand'
                  ? 'View Campaign Billing'
                  : 'Manage Payout Method'}
              </Link>
            </div>

            <Reveal y={14}>
            <div className="bg-card rounded-3xl p-7 border border-hairline flex flex-col gap-4 card-hover-lift">
              <span className="text-xs font-medium text-ink-muted">Mutual Trust Snapshot</span>
              <div className="flex items-center justify-between text-sm">
                <div>
                  <div className="font-semibold text-ink">Solstice Skincare</div>
                  <div className="text-xs text-ink-muted">0 issues · 1.8h payout</div>
                </div>
                <span className="font-tabular font-bold text-ink">4.9 ★</span>
              </div>
              <div className="flex items-center justify-between text-sm pt-3 border-t border-hairline">
                <div>
                  <div className="font-semibold text-ink">Maya Lin (@mayalin)</div>
                  <div className="text-xs text-ink-muted">0 missed deadlines · 5.2× ROAS</div>
                </div>
                <span className="font-tabular font-bold text-ink">4.9 ★</span>
              </div>
              {mutualRatings.length > 0 && (
                <div className="pt-3 border-t border-hairline text-xs text-emerald-700 font-medium">
                  Latest rating published: {mutualRatings[0].stars}.0 ★ for{' '}
                  {mutualRatings[0].target}
                </div>
              )}
            </div>
            </Reveal>
          </div>
        </div>
      </section>

      <ModalShell
        open={ratingOpen}
        onClose={() => setRatingOpen(false)}
        title={`Rate ${ratingTarget}`}
        subtitle="Your verified rating updates their public trust score and issue history."
      >
        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-1.5">
            {[1, 2, 3, 4, 5].map((n) => (
              <motion.button
                key={n}
                type="button"
                aria-label={`Rate ${n} stars`}
                whileHover={{ scale: 1.14 }}
                whileTap={{ scale: 0.9 }}
                transition={SPRING_SNAPPY}
                onClick={() => setStars(n)}
                className="p-1"
              >
                <Star
                  className={`w-6 h-6 transition-colors ${
                    n <= stars
                      ? 'text-amber-500 fill-amber-500'
                      : 'text-zinc-300'
                  }`}
                />
              </motion.button>
            ))}
            <span className="ml-2 text-xs font-tabular font-semibold text-ink">
              {stars}.0 / 5.0
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {RATING_TAGS.map((tag) => {
              const active = selectedTags.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleTag(tag)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                    active
                      ? 'bg-ink text-white border-ink'
                      : 'bg-panel text-ink border-hairline hover:bg-surface-variant'
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>

          <textarea
            rows={3}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Share how communication, revisions, or payout went..."
            className="w-full rounded-xl border border-hairline bg-canvas px-4 py-2.5 text-sm text-ink focus:border-ink focus:outline-none resize-none"
          />

          <button
            type="button"
            onClick={handleRatingSubmit}
            className="w-full bg-ink text-white py-3 rounded-full text-sm font-medium hover:bg-ink/90 transition-colors"
          >
            Submit Verified Rating
          </button>

          {ratingPublished && (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-medium px-4 py-3 rounded-xl">
              Rating published! Trust score updated for both parties.
            </div>
          )}
        </div>
      </ModalShell>
    </div>
  );
}
