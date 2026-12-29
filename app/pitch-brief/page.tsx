'use client';

import Link from 'next/link';
import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { BadgeCheck } from 'lucide-react';
import { formatCurrency } from '@/lib/collabs-data';
import { useCollabs } from '@/components/CollabsProvider';
import { RoleMismatchGuard } from '@/components/RoleMismatchGuard';
import {
  AnimatedCollapse,
  BriefFormSkeleton,
  Reveal,
} from '@/components/motion/MotionPrimitives';

function PitchBriefContent() {
  const searchParams = useSearchParams();
  const { briefs, mediaKitProfile, submitPitch, pitches, joinedProfile } = useCollabs();
  const briefIdParam = searchParams.get('briefId');
  const brief = briefs.find((b) => b.id === briefIdParam) ?? briefs[0];
  const existing = pitches.find((p) => p.briefId === brief.id);

  const [rate, setRate] = useState(String(existing?.proposedRate ?? brief.budget));
  const [deliveryDate, setDeliveryDate] = useState(existing?.turnaroundDays || 'Within 7 days');
  const [note, setNote] = useState(
    existing?.note ||
      `Hi ${brief.brand.split(' ')[0]} team! I'd love to film a 45-second natural-light morning routine focusing on skin barrier repair after winter travel, plus a texture close-up hook.`
  );
  const [attachKit, setAttachKit] = useState(existing?.attachMediaKit ?? true);
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const numericRate = Number(String(rate).replace(/[^\d.]/g, '')) || brief.budget;
    submitPitch({
      briefId: brief.id,
      briefTitle: `${brief.brand} — ${brief.title}`,
      creatorHandle: mediaKitProfile.handle,
      proposedRate: numericRate,
      turnaroundDays: deliveryDate.trim() || 'Within 7 days',
      note: note.trim(),
      attachMediaKit: attachKit,
    });
    setSent(true);
  };

  if (joinedProfile?.role === 'brand') {
    return (
      <RoleMismatchGuard
        requiredRole="creator"
        title="Submitting pitches is for creators"
        description="Brand accounts cannot apply or pitch as creators. Use Brand Console to review incoming creator pitches or publish a new brief."
      />
    );
  }

  return (
    <div className="pt-12 sm:pt-16 pb-20">
      <section className="max-w-[1280px] mx-auto px-6 sm:px-8">
        <div className="mb-8">
          <Link
            href="/creator-deals"
            className="text-sm font-medium text-ink-muted hover:text-ink transition-colors"
          >
            ← Back to Open Deals
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* BRIEF DETAILS */}
          <Reveal immediate y={18} className="lg:col-span-5 bg-panel rounded-3xl p-7 sm:p-8 border border-hairline flex flex-col gap-6">
            <div className="flex justify-between items-center text-xs gap-3">
              <span className="font-semibold text-ink-muted">{brief.brand}</span>
              <span className="text-emerald-700 font-semibold">{brief.status}</span>
            </div>
            <h1 className="font-display text-3xl sm:text-[40px] font-semibold leading-[1.08] tracking-[-0.03em] text-ink">
              {brief.title}
            </h1>
            <p className="text-sm text-ink-muted leading-relaxed">{brief.description}</p>
            <div className="bg-card p-5 rounded-2xl border border-hairline flex flex-col gap-3 text-sm">
              <div className="flex justify-between gap-2">
                <span className="text-ink-muted">Budget</span>
                <span className="font-tabular font-bold text-ink">
                  {formatCurrency(brief.budget)}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-ink-muted">Deliverables</span>
                <span className="font-medium text-ink">{brief.deliverables}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-ink-muted">Turnaround</span>
                <span className="font-medium text-ink">{brief.timeline}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-ink-muted">Payout</span>
                <span className="text-emerald-700 font-medium">Instant upon approval</span>
              </div>
            </div>
          </Reveal>

          {/* PITCH FORM */}
          <Reveal immediate delay={0.1} y={20} className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="bg-card rounded-3xl p-7 sm:p-10 border border-hairline flex flex-col gap-6"
          >
            <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
              Submit your pitch
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="pb-rate" className="text-xs font-semibold text-ink-muted">
                  Proposed Rate (USD)
                </label>
                <input
                  id="pb-rate"
                  type="text"
                  value={rate}
                  onChange={(e) => setRate(e.target.value)}
                  className="w-full rounded-xl border border-hairline bg-canvas px-4 py-3 text-sm font-tabular text-ink focus:border-ink focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="pb-date" className="text-xs font-semibold text-ink-muted">
                  Draft Delivery Date
                </label>
                <input
                  id="pb-date"
                  type="text"
                  value={deliveryDate}
                  onChange={(e) => setDeliveryDate(e.target.value)}
                  className="w-full rounded-xl border border-hairline bg-canvas px-4 py-3 text-sm text-ink focus:border-ink focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="pb-note" className="text-xs font-semibold text-ink-muted">
                Creative Concept &amp; Pitch Note
              </label>
              <textarea
                id="pb-note"
                rows={4}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="w-full rounded-xl border border-hairline bg-canvas px-4 py-3 text-sm text-ink focus:border-ink focus:outline-none resize-none"
              />
            </div>

            <label className="flex items-center justify-between gap-4 p-4 rounded-xl bg-panel border border-hairline cursor-pointer">
              <div className="flex items-center gap-3 min-w-0">
                <BadgeCheck className="w-5 h-5 text-emerald-700 shrink-0" />
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-ink">Attach Verified Media Kit</div>
                  <div className="text-xs text-ink-muted truncate">
                    collabs.io/{mediaKitProfile.handle.replace(/^@/, '')} · 420K reach · 6.8% eng.
                  </div>
                </div>
              </div>
              <input
                type="checkbox"
                checked={attachKit}
                onChange={(e) => setAttachKit(e.target.checked)}
                className="rounded border-hairline text-ink focus:ring-ink shrink-0"
              />
            </label>

            <button
              type="submit"
              className="bg-ink text-white py-3.5 px-6 rounded-full text-sm font-medium hover:bg-ink/90 btn-press"
            >
              Send Pitch to {brief.brand.split(' ')[0]}
            </button>

            <AnimatedCollapse open={sent}>
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-medium px-4 py-3 rounded-xl">
                Pitch sent! You will be notified as soon as {brief.brand} reviews your concept.{' '}
                <Link href="/collab-flow" className="underline font-semibold">
                  Preview active collab flow →
                </Link>
              </div>
            </AnimatedCollapse>
          </form>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

export default function PitchBriefPage() {
  return (
    <Suspense fallback={<BriefFormSkeleton />}>
      <PitchBriefContent />
    </Suspense>
  );
}
