'use client';

import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Flag,
  Lock,
  MessageSquareText,
  Star,
} from 'lucide-react';
import { COLLAB_FLOW_STATES, formatCurrency } from '@/lib/collabs-data';
import { useCollabs } from '@/components/CollabsProvider';
import { ModalShell } from '@/components/ModalShell';
import { SafeImage } from '@/components/SafeImage';
import {
  AnimatedCollapse,
  BriefFormSkeleton,
  PREMIUM_EASE,
  SPRING_SNAPPY,
} from '@/components/motion/MotionPrimitives';
import { cn } from '@/lib/utils';

const ISSUE_OPTIONS = [
  'Out-of-scope request',
  'Missed SLA / Late response',
  'Deliverable mismatch',
];

const RATING_TAGS = [
  'Fast Payout',
  'Clear Brief',
  'Zero Scope Creep',
  'On-Time Delivery',
];

interface DealDeliverable {
  title: string;
  detail: string;
  doneAtStep: number;
}

interface DealFlowRecord {
  id: string;
  code: string;
  role: 'creator' | 'brand';
  title: string;
  campaign: string;
  partnerName: string;
  partnerHandle: string;
  partnerAvatar: string;
  partnerInitials: string;
  partnerRating: string;
  partnerStat: string;
  amount: number;
  agreedDate: string;
  dueLabel: string;
  defaultStep: number;
  revisionNote?: string;
  deliverables: DealDeliverable[];
  timelineNotes: string[];
}

const DEAL_FLOW_RECORDS: DealFlowRecord[] = [
  {
    id: 'deal-solstice',
    code: 'CLB-2094',
    role: 'creator',
    title: 'Solstice Skincare × Maya Lin',
    campaign: 'Barrier Repair Serum Launch',
    partnerName: 'Solstice Skincare',
    partnerHandle: '@solsticeskin',
    partnerAvatar: '/images/collabs-campaign-set.jpg',
    partnerInitials: 'SS',
    partnerRating: '4.9',
    partnerStat: '0 issues · 1.8h payout',
    amount: 2400,
    agreedDate: 'Dec 18, 2026',
    dueLabel: 'Revision due today',
    defaultStep: 3,
    revisionNote:
      'Timestamp 0:08 — Brighten the serum texture close-up and add the product name caption before final publish.',
    deliverables: [
      {
        title: '1× Instagram Reel (AM/PM Barrier Routine)',
        detail: 'Draft v2 uploaded Dec 21 · 1080×1920 · FTC #ad verified',
        doneAtStep: 2,
      },
      {
        title: '3× Story Frames + Unique UTM Link',
        detail: 'Link sticker checked and approved for launch day',
        doneAtStep: 2,
      },
      {
        title: '30-Day Paid Whitelisting Rights',
        detail: 'Activates automatically when post goes live (State 05)',
        doneAtStep: 4,
      },
    ],
    timelineNotes: [
      'Contract signed and $2,400 locked in escrow (Dec 18)',
      'Barrier Repair Serum sample kit delivered (Dec 19)',
      'Draft v2 uploaded with FTC disclosure (Dec 21)',
      '1 minor edit requested at 0:08 by Solstice (Dec 22)',
      'Revised cut approved and published live with UTM',
      'Escrow released via Instant ACH ($0 creator fee)',
    ],
  },
  {
    id: 'deal-norden',
    code: 'CLB-2108',
    role: 'creator',
    title: 'Norden Audio × Maya Lin',
    campaign: 'Studio ANC Headphones Series',
    partnerName: 'Norden Audio',
    partnerHandle: '@nordenaudio',
    partnerAvatar: '/images/collabs-hero-studio.jpg',
    partnerInitials: 'NA',
    partnerRating: '4.8',
    partnerStat: '0 issues · 1h payout',
    amount: 3850,
    agreedDate: 'Dec 26, 2026',
    dueLabel: 'Draft due Jan 3',
    defaultStep: 1,
    deliverables: [
      {
        title: '1× YouTube Short (60s Sound Test)',
        detail: 'Shot list locked · filming underway in studio',
        doneAtStep: 2,
      },
      {
        title: '1× Instagram Reel (Desk Setup Cut)',
        detail: 'Include acoustic isolation demo hook',
        doneAtStep: 2,
      },
      {
        title: 'Raw 4K B-Roll Clip Pack (3 clips)',
        detail: 'Delivered alongside approved final cut',
        doneAtStep: 4,
      },
    ],
    timelineNotes: [
      'Contract signed and $3,850 locked in escrow (Dec 26)',
      'Headphones sample delivered · filming active (Dec 28)',
      'Submit YouTube Short & Reel drafts for review',
      'Brand reviews drafts within 48h SLA window',
      'Both cuts approved and published with tracking link',
      'Escrow released via Instant ACH ($0 creator fee)',
    ],
  },
  {
    id: 'deal-kanso',
    code: 'CLB-2071',
    role: 'creator',
    title: 'Kanso Home × Maya Lin',
    campaign: 'Ceramic Pour-Over Rituals',
    partnerName: 'Kanso Home',
    partnerHandle: '@kansohome',
    partnerAvatar: '/images/creator-maya-lin.jpg',
    partnerInitials: 'KH',
    partnerRating: '4.9',
    partnerStat: '0 issues · 1.2h payout',
    amount: 1600,
    agreedDate: 'Dec 10, 2026',
    dueLabel: 'Completed Dec 22',
    defaultStep: 5,
    deliverables: [
      {
        title: '1× Instagram Reel (Morning Coffee Ritual)',
        detail: 'Published Dec 19 · 5.6× tracked ROAS',
        doneAtStep: 2,
      },
      {
        title: '5× Editorial Still Photographs',
        detail: 'High-res assets delivered to Kanso team',
        doneAtStep: 2,
      },
      {
        title: '60-Day Organic Usage Rights',
        detail: 'Active through Feb 17, 2027',
        doneAtStep: 4,
      },
    ],
    timelineNotes: [
      'Contract signed and $1,600 locked in escrow (Dec 10)',
      'Ceramic set delivered · shoot complete (Dec 12)',
      'Draft Reel & stills uploaded (Dec 16)',
      'Approved with zero revisions (Dec 17)',
      'Post went live and UTM verified (Dec 19)',
      'Payout released in 1.2 hours via Instant ACH (Dec 22)',
    ],
  },
  {
    id: 'bdeal-maya',
    code: 'CLB-2094',
    role: 'brand',
    title: 'Solstice Skincare × Maya Lin',
    campaign: 'Barrier Repair Serum Launch',
    partnerName: 'Maya Lin',
    partnerHandle: '@mayalin',
    partnerAvatar: '/images/creator-maya-lin.jpg',
    partnerInitials: 'ML',
    partnerRating: '4.9',
    partnerStat: '0 missed deadlines · 5.2× ROAS',
    amount: 2400,
    agreedDate: 'Dec 18, 2026',
    dueLabel: 'Draft v3 ready to review',
    defaultStep: 3,
    revisionNote:
      'Creator uploaded Draft v3 addressing your 0:08 lighting note. Approve to publish or leave one final comment.',
    deliverables: [
      {
        title: '2× Instagram Reels (AM/PM Routine)',
        detail: 'Draft v3 uploaded · 1080×1920 · FTC #ad verified',
        doneAtStep: 2,
      },
      {
        title: '3× Story Frames + UTM Link Sticker',
        detail: 'Ready to publish upon your final approval',
        doneAtStep: 2,
      },
      {
        title: '30-Day Paid Whitelisting Rights',
        detail: 'Activates automatically on live publish (State 05)',
        doneAtStep: 4,
      },
    ],
    timelineNotes: [
      'Escrow funded ($2,400) and terms locked (Dec 18)',
      'Sample kit delivered to Brooklyn, NY (Dec 19)',
      'Initial drafts uploaded ahead of schedule (Dec 21)',
      'Draft v3 ready for brand approval (Today)',
      'Publishing live with UTM attribution tracking',
      'Escrow release & mutual rating complete',
    ],
  },
  {
    id: 'bdeal-devon',
    code: 'CLB-2112',
    role: 'brand',
    title: 'Solstice Skincare × Devon Brooks',
    campaign: 'Clean Grooming Desk Essentials',
    partnerName: 'Devon Brooks',
    partnerHandle: '@devonb',
    partnerAvatar: '/images/creator-devon-brooks.jpg',
    partnerInitials: 'DB',
    partnerRating: '4.9',
    partnerStat: '98% on-time · 4.6× ROAS',
    amount: 3450,
    agreedDate: 'Dec 24, 2026',
    dueLabel: 'Draft due Jan 4',
    defaultStep: 1,
    deliverables: [
      {
        title: '1× YouTube Short (Minimalist Routine)',
        detail: 'Brief locked · creator filming this week',
        doneAtStep: 2,
      },
      {
        title: '1× Instagram Reel (Travel Kit Breakdown)',
        detail: 'Scheduled to upload with Short on Jan 4',
        doneAtStep: 2,
      },
      {
        title: 'Unique Promo Code & UTM Tracking',
        detail: 'Prepared for live launch day',
        doneAtStep: 4,
      },
    ],
    timelineNotes: [
      'Escrow funded ($3,450) and brief accepted (Dec 24)',
      'Sample kit delivered · creator filming (Dec 27)',
      'Drafts arrive for review by Jan 4',
      'Brand review window opens (48h SLA)',
      'Creator publishes approved cuts live',
      'Escrow released to Devon Brooks',
    ],
  },
  {
    id: 'bdeal-aria',
    code: 'CLB-2068',
    role: 'brand',
    title: 'Solstice Skincare × Aria Patel',
    campaign: 'Winter Hydration Stories',
    partnerName: 'Aria Patel',
    partnerHandle: '@ariapatel',
    partnerAvatar: '/images/creator-aria-patel.jpg',
    partnerInitials: 'AP',
    partnerRating: '5.0',
    partnerStat: '100% on-time · 4.9× ROAS',
    amount: 2400,
    agreedDate: 'Dec 08, 2026',
    dueLabel: 'Completed Dec 21',
    defaultStep: 5,
    deliverables: [
      {
        title: '3× Instagram Story Frames (Swipe Test)',
        detail: 'Published Dec 18 · 4.9× tracked ROAS',
        doneAtStep: 2,
      },
      {
        title: 'Link-Sticker Click Report',
        detail: '1,420 verified product clicks logged',
        doneAtStep: 2,
      },
      {
        title: '30-Day Organic Repost Rights',
        detail: 'Active through Jan 17, 2027',
        doneAtStep: 4,
      },
    ],
    timelineNotes: [
      'Escrow funded ($2,400) and terms locked (Dec 08)',
      'Sample delivered and frames storyboarded (Dec 11)',
      'Story draft submitted for review (Dec 15)',
      'Approved with zero edits required (Dec 16)',
      'Stories published live with UTM link (Dec 18)',
      'Escrow released ($2,400 settled Dec 21)',
    ],
  },
];

function getStepContextCopy(
  stepIdx: number,
  role: 'creator' | 'brand',
  deal: DealFlowRecord
): {
  owner: string;
  desc: string;
  nextAction: string;
  cta: string;
  needsUserAction: boolean;
} {
  const base = COLLAB_FLOW_STATES[stepIdx] ?? COLLAB_FLOW_STATES[0];
  const amountText = formatCurrency(deal.amount);

  if (stepIdx === 0) {
    return {
      owner: `Both parties agreed · ${amountText} locked in escrow`,
      desc: `Terms, deliverables, and 48h review SLAs are locked for ${deal.campaign}.`,
      nextAction:
        role === 'creator'
          ? `Confirm your shipping address so ${deal.partnerName} can send the sample kit.`
          : `Dispatch the sample kit to ${deal.partnerName} and add tracking to begin production.`,
      cta: role === 'creator' ? base.creatorCta : base.brandCta,
      needsUserAction: true,
    };
  }
  if (stepIdx === 1) {
    return {
      owner:
        role === 'creator'
          ? `Action on you · ${deal.dueLabel}`
          : `Waiting on ${deal.partnerName} · ${deal.dueLabel}`,
      desc: `Sample delivered and creative brief confirmed for ${deal.campaign}.`,
      nextAction:
        role === 'creator'
          ? 'Upload your draft deliverables with FTC #ad disclosure to start review.'
          : `${deal.partnerName} is filming now. Drafts are expected by ${deal.dueLabel}.`,
      cta: role === 'creator' ? base.creatorCta : base.brandCta,
      needsUserAction: role === 'creator',
    };
  }
  if (stepIdx === 2) {
    return {
      owner:
        role === 'brand'
          ? 'Action on you · 48h review SLA active'
          : `Waiting on ${deal.partnerName} · 48h review SLA active`,
      desc: `Draft deliverables for ${deal.campaign} are uploaded with FTC #ad tags verified.`,
      nextAction:
        role === 'brand'
          ? 'Review the uploaded drafts to approve publishing or share timestamped notes.'
          : `${deal.partnerName} is reviewing your draft. Auto-approval triggers after 48h.`,
      cta: role === 'creator' ? base.creatorCta : base.brandCta,
      needsUserAction: role === 'brand',
    };
  }
  if (stepIdx === 3) {
    return {
      owner:
        role === 'creator'
          ? `Action on you · ${deal.dueLabel}`
          : 'Action on you · Final review active',
      desc:
        deal.revisionNote ||
        `One included revision round is open to finalize ${deal.campaign}.`,
      nextAction:
        role === 'creator'
          ? 'Upload your revised cut addressing the timestamped note to trigger approval.'
          : 'Approve the updated cut to unlock live publishing and UTM attribution.',
      cta: role === 'creator' ? base.creatorCta : base.brandCta,
      needsUserAction: true,
    };
  }
  if (stepIdx === 4) {
    return {
      owner: 'Content live · UTM attribution active',
      desc: `Deliverables for ${deal.campaign} are live and verified with tracking links.`,
      nextAction:
        role === 'creator'
          ? `Live links verified. Your ${amountText} escrow payout is ready for instant release.`
          : `Confirm the live links and release ${amountText} from escrow to ${deal.partnerName}.`,
      cta: role === 'creator' ? 'Trigger Instant Payout' : `Release ${amountText} Escrow`,
      needsUserAction: true,
    };
  }
  return {
    owner: `${formatCurrency(deal.amount, true)} settled · Mutual ratings open`,
    desc: `All deliverables and escrow settlement for ${deal.campaign} are complete with $0 creator fees.`,
    nextAction: `Leave a verified rating for ${deal.partnerName} to strengthen their trust score.`,
    cta: role === 'creator' ? 'Leave Brand Rating' : 'Leave Creator Rating',
    needsUserAction: false,
  };
}

export function CollabFlowTracker() {
  const prefersReducedMotion = useReducedMotion();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const dealIdParam = searchParams.get('dealId');

  const {
    hydrated,
    joinedProfile,
    openJoinModal,
    loggedIssues,
    logCollabIssue,
    mutualRatings,
    submitMutualRating,
    payoutMethods,
    showToast,
  } = useCollabs();

  const effectiveRole: 'creator' | 'brand' =
    joinedProfile?.role === 'brand' ? 'brand' : 'creator';

  const roleDeals = useMemo(
    () => DEAL_FLOW_RECORDS.filter((d) => d.role === effectiveRole),
    [effectiveRole]
  );

  const [dealSteps, setDealSteps] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    for (const d of DEAL_FLOW_RECORDS) initial[d.id] = d.defaultStep;
    return initial;
  });

  const activeDeal = useMemo(() => {
    if (dealIdParam) {
      const exact = roleDeals.find((d) => d.id === dealIdParam);
      if (exact) return exact;
    }
    return roleDeals[0] ?? DEAL_FLOW_RECORDS[0];
  }, [dealIdParam, roleDeals]);

  const currentStep = dealSteps[activeDeal.id] ?? activeDeal.defaultStep;
  const currentSpec = COLLAB_FLOW_STATES[currentStep] ?? COLLAB_FLOW_STATES[0];
  const stepCopy = getStepContextCopy(currentStep, effectiveRole, activeDeal);
  const defaultPayout = payoutMethods.find((p) => p.isDefault);

  const [issuePanelOpen, setIssuePanelOpen] = useState(false);
  const [ratingOpen, setRatingOpen] = useState(false);
  const [stars, setStars] = useState(5);
  const [selectedTags, setSelectedTags] = useState<string[]>(['Fast Payout']);
  const [comment, setComment] = useState('');
  const [ratingPublished, setRatingPublished] = useState(false);

  const selectDeal = (dealId: string) => {
    const targetPath = pathname.startsWith('/dashboard')
      ? '/dashboard/collab-flow'
      : '/collab-flow';
    router.replace(`${targetPath}?dealId=${encodeURIComponent(dealId)}`, {
      scroll: false,
    });
  };

  const setStepForActiveDeal = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(COLLAB_FLOW_STATES.length - 1, nextIdx));
    setDealSteps((prev) => ({ ...prev, [activeDeal.id]: clamped }));
  };

  const handleAdvance = () => {
    if (currentStep >= COLLAB_FLOW_STATES.length - 1) {
      setRatingPublished(false);
      setRatingOpen(true);
      return;
    }
    const next = currentStep + 1;
    setStepForActiveDeal(next);
    showToast(
      `${activeDeal.partnerName} moved to State 0${next + 1}: ${COLLAB_FLOW_STATES[next].shortTitle}.`
    );
  };

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag]
    );
  };

  const handleRatingSubmit = () => {
    submitMutualRating({
      target: activeDeal.partnerName,
      role: effectiveRole,
      stars,
      tags: selectedTags,
      comment: comment.trim(),
    });
    setRatingPublished(true);
  };

  if (!hydrated) {
    return (
      <div className="pt-10 pb-20">
        <section className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10">
          <BriefFormSkeleton />
        </section>
      </div>
    );
  }

  if (!joinedProfile) {
    return (
      <div className="pt-14 pb-20">
        <section className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="max-w-lg mx-auto bg-white rounded-3xl p-8 sm:p-10 border border-hairline text-center flex flex-col items-center gap-5">
            <div className="w-12 h-12 rounded-2xl bg-[#fbf1ef] border border-[#efd2cd] flex items-center justify-center text-[#c06b65]">
              <Lock className="w-5 h-5" />
            </div>
            <div className="space-y-2">
              <h1 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-ink">
                Sign in to track your deals
              </h1>
              <p className="text-sm text-ink-muted leading-relaxed">
                Open any active collaboration to see its exact stage, deliverables,
                escrow status, and next action.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => openJoinModal('creator')}
                className="bg-[#df9f9a] hover:bg-[#d8918b] text-ink px-5 py-2.5 rounded-full text-xs font-semibold transition-colors btn-press cursor-pointer"
              >
                Continue as creator
              </button>
              <button
                type="button"
                onClick={() => openJoinModal('brand')}
                className="border border-hairline bg-white hover:bg-[#faf7f5] text-ink px-5 py-2.5 rounded-full text-xs font-medium transition-colors cursor-pointer"
              >
                Continue as brand
              </button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  const progressPct = (currentStep / (COLLAB_FLOW_STATES.length - 1)) * 100;

  return (
    <div className="min-h-[calc(100vh-56px)] bg-canvas text-ink pb-20">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 pt-8 sm:pt-10 space-y-7">
        {/* Back nav + deal switcher */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/dashboard?view=deals"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted hover:text-ink transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>
                Back to {effectiveRole === 'brand' ? 'Active Collabs' : 'My Deals'}
              </span>
            </Link>

            <span className="text-xs font-tabular text-ink-muted">
              Viewing as{' '}
              <strong className="text-ink font-medium">
                {effectiveRole === 'brand' ? 'Brand' : 'Creator'}
              </strong>{' '}
              · {roleDeals.length} tracked deals
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Select a deal to inspect"
            className="flex items-stretch gap-3 overflow-x-auto no-scrollbar pb-1"
          >
            {roleDeals.map((deal) => {
              const selected = deal.id === activeDeal.id;
              const dStep = dealSteps[deal.id] ?? deal.defaultStep;
              const dSpec = COLLAB_FLOW_STATES[dStep];
              return (
                <button
                  key={deal.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => selectDeal(deal.id)}
                  className={cn(
                    'shrink-0 min-w-[235px] text-left rounded-2xl p-3.5 border transition-colors flex items-center gap-3 cursor-pointer',
                    selected
                      ? 'bg-[#fbf1ef] border-[#d8918b]'
                      : 'bg-white border-hairline hover:bg-[#faf7f5]'
                  )}
                >
                  <div className="relative w-10 h-10 rounded-xl overflow-hidden bg-panel border border-hairline shrink-0">
                    <SafeImage
                      src={deal.partnerAvatar}
                      alt={deal.partnerName}
                      fill
                      sizes="40px"
                      className="object-cover object-top"
                      fallbackLabel={deal.partnerInitials}
                    />
                  </div>
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-ink truncate">
                        {deal.partnerName}
                      </span>
                      <span className="font-tabular text-[11px] font-medium text-ink shrink-0">
                        {formatCurrency(deal.amount)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span
                        className={cn(
                          'truncate',
                          dStep >= 5
                            ? 'text-[#3e6b48] font-medium'
                            : dStep === 3
                              ? 'text-[#8c5f21] font-medium'
                              : 'text-ink-muted'
                        )}
                      >
                        {dSpec.shortTitle}
                      </span>
                      <span className="font-tabular text-[#86868b] shrink-0">
                        {dStep + 1}/6
                      </span>
                    </div>
                    <div className="h-1 w-full rounded-full bg-hairline overflow-hidden">
                      <div
                        className={cn(
                          'h-full rounded-full transition-all duration-300',
                          dStep >= 5 ? 'bg-[#3e6b48]' : 'bg-[#d8918b]'
                        )}
                        style={{
                          width: `${((dStep + 1) / COLLAB_FLOW_STATES.length) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active deal header */}
        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 border-b border-hairline">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs font-tabular">
              <span className="text-ink-muted">{activeDeal.code}</span>
              <span aria-hidden="true" className="text-[#86868b]">
                ·
              </span>
              <span
                className={cn(
                  'font-medium',
                  currentStep >= 5
                    ? 'text-[#3e6b48]'
                    : currentStep === 3
                      ? 'text-[#8c5f21]'
                      : 'text-[#c06b65]'
                )}
              >
                Step {currentStep + 1} of 6 · {currentSpec.shortTitle}
              </span>
              <span aria-hidden="true" className="text-[#86868b]">
                ·
              </span>
              <span className="text-ink-muted">{activeDeal.dueLabel}</span>
            </div>

            <h1 className="font-display text-[30px] sm:text-[38px] font-medium tracking-[-0.03em] leading-[1.06] text-ink">
              {activeDeal.title}
            </h1>
            <p className="text-sm text-ink-muted">
              {activeDeal.campaign} · Agreed {activeDeal.agreedDate} ·{' '}
              <span className="font-tabular font-semibold text-ink">
                {formatCurrency(activeDeal.amount)}
              </span>{' '}
              {currentStep >= 5 ? 'released' : 'protected in escrow'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setIssuePanelOpen((open) => !open)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white border border-hairline hover:bg-[#faf7f5] text-xs font-medium text-ink transition-colors whitespace-nowrap cursor-pointer min-h-[40px]"
            >
              <Flag className="w-3.5 h-3.5 text-[#c06b65]" />
              <span>Report issue</span>
            </button>

            <button
              type="button"
              onClick={handleAdvance}
              className={cn(
                'inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-semibold transition-colors btn-press whitespace-nowrap cursor-pointer min-h-[40px]',
                currentStep >= 5
                  ? 'bg-[#df9f9a] hover:bg-[#d8918b] text-ink'
                  : 'bg-[#3e6b48] hover:bg-[#32583b] text-white'
              )}
            >
              <span>
                {currentStep >= 5 ? 'Leave mutual rating' : stepCopy.cta}
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </header>

        {/* Visual 6-step lifecycle track */}
        <section
          aria-label="Deal lifecycle progress"
          className="rounded-3xl bg-white border border-hairline p-5 sm:p-6 space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-medium text-ink">
              Where this deal is right now
            </span>
            <span className="text-ink-muted">
              Click any step to preview its requirements
            </span>
          </div>

          <div className="hidden lg:block relative h-1.5 w-full rounded-full bg-surface-container overflow-hidden">
            <motion.div
              initial={false}
              animate={{ scaleX: Math.max(0.04, progressPct / 100) }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.45, ease: PREMIUM_EASE }
              }
              style={{ transformOrigin: 'left' }}
              className="absolute inset-0 bg-[#3e6b48] rounded-full"
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {COLLAB_FLOW_STATES.map((step, idx) => {
              const isCurrent = idx === currentStep;
              const isDone = idx < currentStep;
              return (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => setStepForActiveDeal(idx)}
                  className={cn(
                    'text-left rounded-2xl p-3.5 border transition-colors cursor-pointer flex flex-col justify-between gap-2',
                    isCurrent
                      ? 'bg-[#fbf1ef] border-[#d8918b] text-ink'
                      : isDone
                        ? 'bg-[#f4f6f1] border-[#b7c4a2]/70 text-[#2d4f35]'
                        : 'bg-[#faf7f5] border-hairline text-ink-muted hover:text-ink'
                  )}
                >
                  <div className="flex items-center justify-between gap-1 text-[11px] font-tabular">
                    <span>{step.num}</span>
                    {isDone ? (
                      <Check className="w-3.5 h-3.5 text-[#3e6b48] shrink-0" />
                    ) : isCurrent ? (
                      <span className="text-[10px] font-sans font-semibold text-[#c06b65]">
                        Current
                      </span>
                    ) : null}
                  </div>
                  <div className="text-xs font-semibold leading-snug">
                    {step.shortTitle}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Main 12-column detail workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-start">
          <div className="lg:col-span-8 space-y-6">
            <div
              className={cn(
                'rounded-3xl p-6 sm:p-7 border overflow-hidden',
                stepCopy.needsUserAction
                  ? 'bg-gradient-to-br from-[#fbf1ef] via-[#faf7f5] to-[#f4f6f1] border-[#e4e0db]'
                  : 'bg-white border-hairline'
              )}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeDeal.id}-${currentStep}-${effectiveRole}`}
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -5 }}
                  transition={{ duration: 0.22, ease: PREMIUM_EASE }}
                  className="space-y-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <span
                        className={cn(
                          'w-10 h-10 rounded-full flex items-center justify-center font-tabular text-xs font-semibold shrink-0',
                          currentStep >= 5
                            ? 'bg-[#3e6b48] text-white'
                            : 'bg-[#df9f9a] text-ink'
                        )}
                      >
                        {currentSpec.num}
                      </span>
                      <div>
                        <h2 className="font-display text-[21px] font-medium text-ink leading-tight">
                          {currentSpec.title}
                        </h2>
                        <p className="text-xs text-ink-muted mt-0.5">{stepCopy.owner}</p>
                      </div>
                    </div>

                    <span
                      className={cn(
                        'text-xs font-medium',
                        currentStep >= 5 || currentSpec.badgeTone === 'emerald'
                          ? 'text-[#3e6b48]'
                          : currentSpec.badgeTone === 'amber'
                            ? 'text-[#8c5f21]'
                            : 'text-ink-muted'
                      )}
                    >
                      {currentSpec.badge}
                    </span>
                  </div>

                  <p className="text-sm text-ink-muted leading-relaxed">
                    {stepCopy.desc}
                  </p>

                  {activeDeal.revisionNote &&
                    (currentStep === 2 || currentStep === 3) && (
                      <div className="rounded-2xl bg-[#fcfaeb] border border-[#f1e6a6] p-4 flex items-start gap-3">
                        <MessageSquareText className="w-4 h-4 text-[#8c5f21] shrink-0 mt-0.5" />
                        <div className="space-y-0.5 text-xs">
                          <div className="font-semibold text-ink">
                            Latest feedback note
                          </div>
                          <p className="text-ink-muted leading-relaxed">
                            {activeDeal.revisionNote}
                          </p>
                        </div>
                      </div>
                    )}

                  <div className="pt-4 border-t border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-0.5 max-w-md">
                      <div className="text-[11px] font-medium text-ink-muted">
                        Next step
                      </div>
                      <div className="text-xs sm:text-[13px] font-medium text-ink leading-relaxed">
                        {stepCopy.nextAction}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {currentStep > 0 && (
                        <button
                          type="button"
                          onClick={() => setStepForActiveDeal(currentStep - 1)}
                          className="px-3.5 py-2 rounded-full border border-hairline bg-white hover:bg-[#faf7f5] text-xs font-medium text-ink-muted hover:text-ink transition-colors cursor-pointer whitespace-nowrap"
                        >
                          Previous
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={handleAdvance}
                        className={cn(
                          'px-5 py-2.5 rounded-full text-xs font-semibold transition-colors btn-press whitespace-nowrap cursor-pointer',
                          currentStep >= 5
                            ? 'bg-[#df9f9a] hover:bg-[#d8918b] text-ink'
                            : 'bg-[#3e6b48] hover:bg-[#32583b] text-white'
                        )}
                      >
                        {stepCopy.cta}
                      </button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <section className="rounded-3xl bg-white border border-hairline p-6 sm:p-7 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-lg font-medium text-ink">
                  Contracted deliverables
                </h3>
                <span className="text-xs font-tabular text-ink-muted">
                  {
                    activeDeal.deliverables.filter((d) => currentStep >= d.doneAtStep)
                      .length
                  }{' '}
                  of {activeDeal.deliverables.length} complete
                </span>
              </div>

              <div className="divide-y divide-hairline border-t border-b border-hairline">
                {activeDeal.deliverables.map((item) => {
                  const done = currentStep >= item.doneAtStep;
                  return (
                    <div
                      key={item.title}
                      className="py-4 flex items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {done ? (
                          <CheckCircle2 className="w-5 h-5 text-[#3e6b48] shrink-0" />
                        ) : (
                          <Clock className="w-5 h-5 text-[#86868b] shrink-0" />
                        )}
                        <div className="min-w-0">
                          <div className="text-sm font-medium text-ink truncate">
                            {item.title}
                          </div>
                          <div className="text-xs text-ink-muted truncate">
                            {item.detail}
                          </div>
                        </div>
                      </div>
                      <span
                        className={cn(
                          'text-xs font-medium shrink-0',
                          done ? 'text-[#3e6b48]' : 'text-[#86868b]'
                        )}
                      >
                        {done ? 'Done' : `Step 0${item.doneAtStep + 1}`}
                      </span>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="rounded-3xl bg-white border border-hairline p-6 sm:p-7 space-y-4">
              <h3 className="font-display text-lg font-medium text-ink">
                Deal history
              </h3>
              <ol className="space-y-3.5">
                {activeDeal.timelineNotes.map((note, idx) => {
                  const done = idx < currentStep;
                  const active = idx === currentStep;
                  return (
                    <li key={note} className="flex items-start gap-3 text-xs">
                      <span
                        className={cn(
                          'mt-1 w-2 h-2 rounded-full shrink-0',
                          done
                            ? 'bg-[#3e6b48]'
                            : active
                              ? 'bg-[#d8918b]'
                              : 'bg-hairline'
                        )}
                      />
                      <span
                        className={cn(
                          'leading-relaxed',
                          active
                            ? 'text-ink font-medium'
                            : done
                              ? 'text-ink-muted'
                              : 'text-[#86868b]'
                        )}
                      >
                        <span className="font-tabular mr-2">0{idx + 1}.</span>
                        {note}
                      </span>
                    </li>
                  );
                })}
              </ol>
            </section>

            <AnimatedCollapse open={issuePanelOpen}>
              <div className="bg-[#fbf1ef] border border-[#efd2cd] rounded-3xl p-6 space-y-3.5">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-base font-medium text-ink">
                    Report an issue for {activeDeal.code}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setIssuePanelOpen(false)}
                    className="text-xs text-[#c06b65] underline underline-offset-4 cursor-pointer"
                  >
                    Close
                  </button>
                </div>
                <p className="text-xs text-ink-muted leading-relaxed">
                  Flag out-of-scope requests, missed deadlines, or deliverable
                  mismatches. Escrow remains protected while our mediation team reviews.
                </p>
                <div className="flex flex-wrap gap-2">
                  {ISSUE_OPTIONS.map((issue) => (
                    <button
                      key={issue}
                      type="button"
                      onClick={() => logCollabIssue(`${activeDeal.code}: ${issue}`)}
                      className="bg-white border border-[#efd2cd] text-ink px-3.5 py-2 rounded-full text-xs font-medium hover:bg-[#f5e4e0] transition-colors cursor-pointer"
                    >
                      {issue}
                    </button>
                  ))}
                </div>
                <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <Link
                    href={`/help?dealId=${encodeURIComponent(activeDeal.code)}&topic=disputes`}
                    className="text-[#c06b65] font-medium underline underline-offset-4"
                  >
                    Open full dispute ticket →
                  </Link>
                  {loggedIssues.length > 0 && (
                    <span className="text-ink">
                      Logged: <strong>{loggedIssues.length}</strong>
                    </span>
                  )}
                </div>
              </div>
            </AnimatedCollapse>
          </div>

          <aside className="lg:col-span-4 space-y-5">
            <div className="bg-white rounded-3xl p-6 border border-hairline space-y-5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-ink-muted">Escrow ledger</span>
                <span
                  className={cn(
                    'font-medium',
                    currentStep >= 5 ? 'text-[#3e6b48]' : 'text-[#8c5f21]'
                  )}
                >
                  {currentStep >= 5 ? 'Released' : 'Protected'}
                </span>
              </div>
              <div>
                <div className="font-tabular text-3xl font-medium tracking-[-0.02em] text-ink">
                  {formatCurrency(activeDeal.amount, true)}
                </div>
                <div className="text-xs text-ink-muted mt-1">
                  {effectiveRole === 'brand'
                    ? `Reserved for ${activeDeal.partnerName}`
                    : `Funded by ${activeDeal.partnerName} · 0% fee`}
                </div>
              </div>
              <div className="pt-4 border-t border-hairline space-y-2.5 text-xs">
                <div className="flex justify-between gap-2">
                  <span className="text-ink-muted">Payout method</span>
                  <span className="font-medium text-ink font-tabular">
                    {defaultPayout
                      ? `${defaultPayout.type} (•••• ${defaultPayout.lastFour})`
                      : 'Instant ACH (•••• 4821)'}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-ink-muted">Auto-release SLA</span>
                  <span className="font-medium text-ink">48 hours</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-ink-muted">Active disputes</span>
                  <span
                    className={cn(
                      'font-medium font-tabular',
                      loggedIssues.length > 0 ? 'text-[#c06b65]' : 'text-[#3e6b48]'
                    )}
                  >
                    {loggedIssues.length}
                  </span>
                </div>
              </div>
              <Link
                href={effectiveRole === 'brand' ? '/payouts' : '/connect-payout'}
                className="block text-center bg-[#f4f6f1] border border-[#b7c4a2]/70 hover:bg-[#e8ede1] text-[#2d4f35] py-2.5 rounded-full text-xs font-semibold transition-colors"
              >
                {effectiveRole === 'brand'
                  ? 'View campaign billing'
                  : 'Manage payout method'}
              </Link>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-hairline space-y-4">
              <span className="text-xs font-medium text-ink-muted">
                Deal participants
              </span>
              <div className="flex items-center justify-between gap-3 text-sm">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="relative w-9 h-9 rounded-lg overflow-hidden bg-panel border border-hairline shrink-0">
                    <SafeImage
                      src={activeDeal.partnerAvatar}
                      alt={activeDeal.partnerName}
                      fill
                      sizes="36px"
                      className="object-cover object-top"
                      fallbackLabel={activeDeal.partnerInitials}
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-ink truncate">
                      {activeDeal.partnerName}
                    </div>
                    <div className="text-[11px] text-ink-muted truncate">
                      {activeDeal.partnerStat}
                    </div>
                  </div>
                </div>
                <span className="font-tabular text-xs font-semibold text-ink shrink-0">
                  {activeDeal.partnerRating} ★
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 pt-3 border-t border-hairline text-sm">
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-ink truncate">
                    {joinedProfile.name}
                  </div>
                  <div className="text-[11px] text-ink-muted truncate">
                    {effectiveRole === 'brand' ? 'Brand workspace' : 'Creator workspace'} · verified
                  </div>
                </div>
                <span className="font-tabular text-xs font-semibold text-ink shrink-0">
                  4.9 ★
                </span>
              </div>

              {mutualRatings.length > 0 && (
                <div className="pt-3 border-t border-hairline text-xs text-[#3e6b48] font-medium">
                  Latest rating: {mutualRatings[0].stars}.0 ★ for{' '}
                  {mutualRatings[0].target}
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>

      <ModalShell
        open={ratingOpen}
        onClose={() => setRatingOpen(false)}
        title={`Rate ${activeDeal.partnerName}`}
        subtitle="Your verified rating updates their public trust score and collab history."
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
                className="p-1 cursor-pointer"
              >
                <Star
                  className={cn(
                    'w-6 h-6 transition-colors',
                    n <= stars ? 'text-[#d9a441] fill-[#d9a441]' : 'text-[#d2d2d7]'
                  )}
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
                  className={cn(
                    'px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer',
                    active
                      ? 'bg-[#f4f6f1] border-[#3e6b48] text-[#2d4f35]'
                      : 'bg-white text-ink border-hairline hover:bg-[#faf7f5]'
                  )}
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
            className="w-full rounded-xl border border-hairline bg-[#faf7f5] px-4 py-2.5 text-sm text-ink focus:border-[#3e6b48] focus:outline-none resize-none"
          />

          <button
            type="button"
            onClick={handleRatingSubmit}
            className="w-full bg-[#3e6b48] hover:bg-[#32583b] text-white py-3 rounded-full text-xs font-semibold transition-colors btn-press cursor-pointer"
          >
            Submit verified rating
          </button>

          {ratingPublished && (
            <div className="bg-[#f4f6f1] border border-[#b7c4a2] text-[#2d4f35] text-xs font-medium px-4 py-3 rounded-xl">
              Rating published. Trust score updated for both parties.
            </div>
          )}
        </div>
      </ModalShell>
    </div>
  );
}
