'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bell,
  Bookmark,
  Briefcase,
  Check,
  ChevronRight,
  Link2,
  Lock,
  Mail,
  Plus,
  Search,
  Send,
} from 'lucide-react';
import { useCollabs } from '@/components/CollabsProvider';
import { LaunchCampaignModal } from '@/components/LaunchCampaignModal';
import { ModalShell } from '@/components/ModalShell';
import { SafeImage } from '@/components/SafeImage';
import {
  FormField,
  Input,
  Select,
  Textarea,
} from '@/components/ui/form-controls';
import { PREMIUM_EASE, SPRING_SNAPPY } from '@/components/motion/MotionPrimitives';
import { dashboardApi } from '@/lib/api/dashboard';
import type {
  DashboardApplication,
  DashboardInvite,
  DashboardPayload,
  DashboardSavedItem,
} from '@/lib/mock-data';
import { cn } from '@/lib/utils';

type WorkspaceView = 'overview' | 'deals' | 'invitations' | 'applications' | 'saved';
type DealFilter = 'all' | 'amber' | 'neutral' | 'emerald';
type InviteFilter = 'all' | 'pending' | 'accepted' | 'declined';
type AppFilter = 'all' | 'review' | 'shortlisted' | 'accepted';

function formatMoney(amount: number, decimals = 0): string {
  return amount.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function isWorkspaceView(value: string | null): value is WorkspaceView {
  return (
    value === 'overview' ||
    value === 'deals' ||
    value === 'invitations' ||
    value === 'applications' ||
    value === 'saved'
  );
}

function FocusDashboardInner() {
  const prefersReducedMotion = useReducedMotion();
  const { hydrated, joinedProfile, openJoinModal, showToast } = useCollabs();
  const router = useRouter();
  const searchParams = useSearchParams();
  const viewParam = searchParams.get('view');

  const role: 'creator' | 'brand' =
    joinedProfile?.role === 'brand' ? 'brand' : 'creator';

  const [data, setData] = useState<DashboardPayload | null>(null);
  const [loading, setLoading] = useState(true);

  const activeView: WorkspaceView = isWorkspaceView(viewParam) ? viewParam : 'overview';

  const navigateView = (next: WorkspaceView) => {
    router.replace(`/dashboard?view=${next}`, { scroll: false });
  };

  const [dealFilter, setDealFilter] = useState<DealFilter>('all');
  const [inviteFilter, setInviteFilter] = useState<InviteFilter>('all');
  const [appFilter, setAppFilter] = useState<AppFilter>('all');
  const [copiedLink, setCopiedLink] = useState(false);
  const [withdrawn, setWithdrawn] = useState(false);
  const [launchOpen, setLaunchOpen] = useState(false);

  const [invites, setInvites] = useState<DashboardInvite[]>([]);
  const [applications, setApplications] = useState<DashboardApplication[]>([]);
  const [savedItems, setSavedItems] = useState<DashboardSavedItem[]>([]);

  const [applyTarget, setApplyTarget] = useState<DashboardSavedItem | null>(null);
  const [applyRate, setApplyRate] = useState('');
  const [applyTurnaround, setApplyTurnaround] = useState(
    '5 business days after product delivery'
  );
  const [applyPitch, setApplyPitch] = useState('');

  useEffect(() => {
    let active = true;
    dashboardApi
      .getDashboard(role)
      .then((response) => {
        if (!active) return;
        setData(response.data);
        setInvites(response.data.invitations);
        setApplications(response.data.applications);
        setSavedItems(response.data.saved);
        setWithdrawn(false);
        setDealFilter('all');
        setInviteFilter('all');
        setAppFilter('all');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [role]);

  const pendingInvites = useMemo(
    () => invites.filter((item) => item.status === 'pending').length,
    [invites]
  );

  const pendingInviteValue = useMemo(
    () =>
      invites
        .filter((item) => item.status === 'pending')
        .reduce((sum, item) => sum + item.amount, 0),
    [invites]
  );

  const totalDealsValue = useMemo(
    () => (data?.deals ?? []).reduce((sum, d) => sum + d.amount, 0),
    [data]
  );

  const filteredDeals = useMemo(() => {
    const list = data?.deals ?? [];
    if (dealFilter === 'all') return list;
    return list.filter((item) => item.statusTone === dealFilter);
  }, [data, dealFilter]);

  const filteredInvites = useMemo(() => {
    if (inviteFilter === 'all') return invites;
    return invites.filter((item) => item.status === inviteFilter);
  }, [invites, inviteFilter]);

  const filteredApps = useMemo(() => {
    if (appFilter === 'all') return applications;
    return applications.filter((item) => item.status === appFilter);
  }, [applications, appFilter]);

  const displayName =
    joinedProfile?.name || (role === 'brand' ? 'Claire Vance' : 'Maya Lin');
  const firstName = displayName.split(' ')[0] || displayName;
  const handleOrCompany =
    joinedProfile?.handleOrCompany ||
    (role === 'brand' ? 'Solstice Skincare' : '@mayalin');

  const handleCopyLink = () => {
    const label =
      role === 'brand'
        ? 'https://collabs.io/brand/solstice'
        : `https://collabs.io/${handleOrCompany.replace(/^@+/, '')}`;
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(label).catch(() => {});
    }
    setCopiedLink(true);
    showToast(data?.labels.copyToast ?? 'Link copied to clipboard.');
    window.setTimeout(() => setCopiedLink(false), 2400);
  };

  const handleInviteDecision = (id: string, nextStatus: 'accepted' | 'declined') => {
    const target = invites.find((item) => item.id === id);
    setInvites((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: nextStatus } : item))
    );
    if (nextStatus === 'accepted' && target) {
      showToast(
        role === 'brand'
          ? `Pitch from ${target.brandOrCreator} accepted and moved to Active Collabs.`
          : `Invitation from ${target.brandOrCreator} accepted and moved to My Deals.`
      );
    } else {
      showToast(role === 'brand' ? 'Pitch declined.' : 'Invitation declined.');
    }
  };

  const handleWithdrawApp = (id: string) => {
    setApplications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, withdrawn: true } : item))
    );
    showToast(role === 'brand' ? 'Offer withdrawn.' : 'Application withdrawn.');
  };

  const handleRemoveSaved = (id: string) => {
    setSavedItems((prev) => prev.filter((item) => item.id !== id));
    showToast(
      role === 'brand' ? 'Removed from Shortlisted.' : 'Removed from Saved.'
    );
  };

  const openApplyModal = (item: DashboardSavedItem) => {
    setApplyTarget(item);
    setApplyRate(`$${item.rateDefault.toLocaleString('en-US')}`);
    setApplyPitch(item.defaultPitch);
  };

  const submitApplyModal = (event: React.FormEvent) => {
    event.preventDefault();
    if (!applyTarget) return;
    const newApp: DashboardApplication = {
      id: `app-${Date.now()}`,
      code: `${role === 'brand' ? 'OFR' : 'APP'}-${Math.floor(4200 + Math.random() * 500)}`,
      name: `${applyTarget.brandOrCreator} — ${applyTarget.title}`,
      timeAgo: 'Just now',
      status: 'review',
      statusLabel: role === 'brand' ? 'Awaiting Reply' : 'Under Review',
      amountLabel: `${role === 'brand' ? 'Offered' : 'Proposed'} ${applyRate}`,
      deliverables: applyTarget.summary,
      avatar: applyTarget.avatar,
      initials: applyTarget.initials,
    };
    setSavedItems((prev) =>
      prev.map((item) =>
        item.id === applyTarget.id ? { ...item, applied: true } : item
      )
    );
    setApplications((prev) => [newApp, ...prev]);
    const label = applyTarget.brandOrCreator;
    setApplyTarget(null);
    showToast(
      role === 'brand'
        ? `Offer sent to ${label}! Track it in Sent Offers.`
        : `Application submitted to ${label}! Track it in Applications.`
    );
  };

  if (!hydrated || (loading && !data)) {
    return (
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 py-10 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2.5">
            <div className="h-3.5 w-40 rounded skeleton-shimmer" />
            <div className="h-10 w-72 rounded-xl skeleton-shimmer" />
          </div>
          <div className="h-10 w-44 rounded-full skeleton-shimmer" />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-8 h-[230px] rounded-3xl skeleton-shimmer" />
          <div className="lg:col-span-4 h-[230px] rounded-3xl skeleton-shimmer" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="h-56 rounded-2xl skeleton-shimmer" />
          <div className="h-56 rounded-2xl skeleton-shimmer" />
          <div className="h-56 rounded-2xl skeleton-shimmer" />
          <div className="h-56 rounded-2xl skeleton-shimmer" />
        </div>
      </div>
    );
  }

  if (!joinedProfile) {
    return (
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8 py-20">
        <div className="max-w-lg mx-auto bg-white border border-hairline rounded-3xl p-8 sm:p-10 text-center flex flex-col items-center gap-5">
          <div className="w-12 h-12 rounded-2xl bg-[#fbf1ef] border border-[#efd2cd] flex items-center justify-center text-[#c06b65]">
            <Lock className="w-5 h-5" />
          </div>
          <div className="space-y-2">
            <h1 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-ink">
              Sign in to open your desk
            </h1>
            <p className="text-sm text-ink-muted leading-relaxed">
              Manage active collaborations, incoming invites, applications, saved
              briefs, and milestone payouts in one workspace.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <Link
              href="/auth?mode=login"
              className="bg-[#df9f9a] hover:bg-[#d8918b] text-ink px-5 py-2.5 rounded-full text-xs font-semibold transition-colors btn-press"
            >
              Sign in
            </Link>
            <button
              type="button"
              onClick={() => openJoinModal('creator')}
              className="bg-white border border-hairline hover:bg-[#faf7f5] text-ink px-5 py-2.5 rounded-full text-xs font-semibold transition-colors cursor-pointer"
            >
              Quick join preview
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!data) return null;

  const availableAmount = withdrawn ? 0 : data.metrics.primaryAmount;
  const payoutCardAmount = withdrawn ? 0 : data.payoutCard.amount;
  const pendingAmount = data.metrics.secondaryAmount;
  const balanceTotal = Math.max(1, availableAmount + pendingAmount);
  const availableRatio = Math.round((availableAmount / balanceTotal) * 100);
  const pendingRatio = 100 - availableRatio;
  const capitalTotal = Math.max(1, availableAmount + pendingAmount + totalDealsValue);

  const sectionCopy = {
    deals: {
      title: role === 'brand' ? 'Active Collabs' : 'My Deals',
      description:
        role === 'brand'
          ? 'Ongoing creator partnerships currently in production, review, or completed.'
          : 'Your active brand collaborations, revisions due, and completed milestones.',
    },
    invitations: {
      title: role === 'brand' ? 'Creator Pitches' : 'Invitations',
      description:
        role === 'brand'
          ? 'Incoming pitches from vetted creators matching your active campaign briefs.'
          : 'Direct pre-funded invitations from brands waiting for your response.',
    },
    applications: {
      title: role === 'brand' ? 'Sent Offers' : 'Applications',
      description:
        role === 'brand'
          ? 'Offers sent out to creators awaiting confirmation or counter-terms.'
          : 'Pitches you have submitted to open briefs and their current review status.',
    },
    saved: {
      title: role === 'brand' ? 'Shortlisted' : 'Saved',
      description:
        role === 'brand'
          ? 'Bookmarked creators saved to invite when your next campaign opens.'
          : 'Bookmarked brand briefs ready to apply to when your schedule opens.',
    },
  };

  return (
    <div className="min-h-[calc(100vh-56px)] bg-canvas text-ink pb-20">
      <div className="max-w-[1200px] w-full mx-auto px-5 sm:px-8 lg:px-10 pt-8 sm:pt-10 space-y-8">
        <AnimatePresence mode="wait" initial={false}>
          {/* ================================================================= */}
          {/* 1. OVERVIEW VIEW                                                  */}
          {/* ================================================================= */}
          {activeView === 'overview' && (
            <motion.div
              key={`${role}-overview`}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: PREMIUM_EASE }}
              className="space-y-8"
            >
              {/* Masthead */}
              <header className="flex flex-col md:flex-row md:items-end justify-between gap-5">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-tabular text-ink-muted">
                    <span>{role === 'brand' ? 'Brand overview' : 'Creator overview'}</span>
                    <span aria-hidden="true">·</span>
                    <span>{handleOrCompany}</span>
                    <span aria-hidden="true">·</span>
                    <span>{data.deals.length} ongoing collabs</span>
                  </div>
                  <h1 className="font-display text-[32px] sm:text-[40px] font-medium tracking-[-0.03em] leading-[1.05] text-ink">
                    Good morning, {firstName}
                  </h1>
                  <p className="text-sm text-ink-muted">{data.greetingSummary}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full bg-white border border-hairline hover:bg-[#faf7f5] text-xs font-medium text-ink transition-colors whitespace-nowrap cursor-pointer min-h-[40px]"
                  >
                    {copiedLink ? (
                      <Check className="w-3.5 h-3.5 text-[#3e6b48] shrink-0" />
                    ) : (
                      <Link2 className="w-3.5 h-3.5 text-ink-muted shrink-0" />
                    )}
                    <span>{copiedLink ? 'Copied' : data.labels.copyLabel}</span>
                  </button>

                  <Link
                    href="/notifications"
                    aria-label="Notifications"
                    className="relative w-10 h-10 rounded-full bg-white border border-hairline hover:bg-[#faf7f5] flex items-center justify-center text-ink transition-colors shrink-0"
                  >
                    <Bell className="w-4 h-4" />
                    {pendingInvites > 0 && (
                      <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#3e6b48] text-white text-[10px] font-semibold flex items-center justify-center font-tabular">
                        {pendingInvites + 1}
                      </span>
                    )}
                  </Link>

                  {role === 'brand' && (
                    <button
                      type="button"
                      onClick={() => setLaunchOpen(true)}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#f4f6f1] border border-[#b7c4a2] hover:bg-[#e8ede1] text-[#2d4f35] text-xs font-semibold btn-press whitespace-nowrap cursor-pointer min-h-[40px]"
                    >
                      <Plus className="w-3.5 h-3.5 shrink-0" />
                      <span>New brief</span>
                    </button>
                  )}

                  <Link
                    href={
                      role === 'brand'
                        ? '/dashboard/find-creators'
                        : '/dashboard/find-creators?tab=briefs'
                    }
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#df9f9a] hover:bg-[#d8918b] text-ink text-xs font-semibold btn-press whitespace-nowrap min-h-[40px]"
                  >
                    <Search className="w-3.5 h-3.5 shrink-0" />
                    <span>{data.labels.exploreCta}</span>
                  </Link>
                </div>
              </header>

              {/* Top Asymmetric Focus & Balance Row (Warm Palette — No Heavy Black Slab) */}
              <section
                aria-label="Focus queue and balance"
                className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
              >
                {/* Left 8 cols: Soft Blush/Sage Priority & Stage Summary */}
                <div className="lg:col-span-8 rounded-3xl bg-gradient-to-br from-[#fbf1ef] via-[#faf7f5] to-[#f4f6f1] border border-[#e4e0db] p-6 sm:p-7 flex flex-col justify-between gap-6">
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-4 text-xs">
                      <span className="font-tabular font-medium text-[#8c5f21]">
                        {data.priorityBanner.eyebrow}
                      </span>
                      <Link
                        href="/dashboard/collab-flow"
                        className="inline-flex items-center gap-1 text-ink-muted hover:text-ink transition-colors whitespace-nowrap"
                      >
                        <span>Collab flow</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                      <h2 className="font-display text-[22px] sm:text-[26px] font-medium tracking-[-0.02em] leading-[1.2] text-ink max-w-[34ch] headline-balance">
                        {data.priorityBanner.title}
                      </h2>
                      <Link
                        href="/dashboard/collab-flow"
                        onClick={() => showToast(data.priorityBanner.toastMessage)}
                        className="shrink-0 inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-[#3e6b48] hover:bg-[#32583b] text-white text-xs font-semibold transition-colors btn-press whitespace-nowrap min-h-[40px]"
                      >
                        <span>{data.priorityBanner.ctaLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>

                  {/* Quick Jump Strip to Each Dedicated Section */}
                  <div className="pt-5 border-t border-hairline grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <button
                      type="button"
                      onClick={() => navigateView('deals')}
                      className="text-left rounded-2xl bg-white/80 hover:bg-white border border-hairline p-3.5 transition-colors cursor-pointer group"
                    >
                      <div className="text-[11px] font-tabular text-ink-muted">
                        {role === 'brand' ? 'Active' : 'My Deals'}
                      </div>
                      <div className="font-display text-xl font-medium text-ink mt-0.5 font-tabular">
                        {data.deals.length}
                      </div>
                      <div className="text-[11px] text-[#3e6b48] mt-1 font-medium group-hover:underline underline-offset-4">
                        {formatMoney(totalDealsValue)}
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => navigateView('invitations')}
                      className="text-left rounded-2xl bg-white/80 hover:bg-white border border-hairline p-3.5 transition-colors cursor-pointer group"
                    >
                      <div className="text-[11px] font-tabular text-ink-muted">
                        {role === 'brand' ? 'Pitches' : 'Invitations'}
                      </div>
                      <div className="font-display text-xl font-medium text-ink mt-0.5 font-tabular">
                        {pendingInvites}
                      </div>
                      <div className="text-[11px] text-[#c06b65] mt-1 font-medium group-hover:underline underline-offset-4">
                        {formatMoney(pendingInviteValue)} pending
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => navigateView('applications')}
                      className="text-left rounded-2xl bg-white/80 hover:bg-white border border-hairline p-3.5 transition-colors cursor-pointer group"
                    >
                      <div className="text-[11px] font-tabular text-ink-muted">
                        {role === 'brand' ? 'Sent Offers' : 'Applications'}
                      </div>
                      <div className="font-display text-xl font-medium text-ink mt-0.5 font-tabular">
                        {applications.length}
                      </div>
                      <div className="text-[11px] text-ink-muted mt-1 font-medium group-hover:underline underline-offset-4">
                        {applications.filter((a) => a.status === 'review').length} in review
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => navigateView('saved')}
                      className="text-left rounded-2xl bg-white/80 hover:bg-white border border-hairline p-3.5 transition-colors cursor-pointer group"
                    >
                      <div className="text-[11px] font-tabular text-ink-muted">
                        {role === 'brand' ? 'Shortlisted' : 'Saved'}
                      </div>
                      <div className="font-display text-xl font-medium text-ink mt-0.5 font-tabular">
                        {savedItems.length}
                      </div>
                      <div className="text-[11px] text-[#8c5f21] mt-1 font-medium group-hover:underline underline-offset-4">
                        Ready to send
                      </div>
                    </button>
                  </div>
                </div>

                {/* Right 4 cols: Balance & Capital Card */}
                <div className="lg:col-span-4 rounded-3xl bg-white border border-hairline p-6 sm:p-7 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-medium text-ink-muted">
                        {data.payoutCard.title}
                      </span>
                      <span className="font-tabular text-[#3e6b48] font-medium">
                        {data.payoutCard.badge}
                      </span>
                    </div>

                    <div className="font-display text-[36px] font-medium tracking-[-0.03em] font-tabular text-ink leading-none">
                      {formatMoney(payoutCardAmount, 2)}
                    </div>

                    <div className="space-y-2.5 pt-2">
                      <div className="h-2 w-full rounded-full bg-surface-container overflow-hidden flex gap-[2px]">
                        <motion.div
                          initial={prefersReducedMotion ? false : { scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: 0.65, ease: PREMIUM_EASE }}
                          style={{
                            width: `${availableRatio}%`,
                            transformOrigin: 'left',
                          }}
                          className="h-full bg-[#3e6b48] rounded-l-full"
                        />
                        <motion.div
                          initial={prefersReducedMotion ? false : { scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: 0.65, delay: 0.1, ease: PREMIUM_EASE }}
                          style={{
                            width: `${pendingRatio}%`,
                            transformOrigin: 'left',
                          }}
                          className="h-full bg-[#b7c4a2] rounded-r-full"
                        />
                      </div>

                      <div className="flex items-center justify-between text-[11px] font-tabular">
                        <div className="text-ink">
                          <span className="text-[#86868b]">Available </span>
                          <span className="font-medium">{formatMoney(availableAmount)}</span>
                        </div>
                        <div className="text-ink">
                          <span className="text-[#86868b]">Pending </span>
                          <span className="font-medium">{formatMoney(pendingAmount)}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {role === 'brand' ? (
                    <Link
                      href="/payouts"
                      className="w-full inline-flex items-center justify-center rounded-full bg-[#3e6b48] hover:bg-[#32583b] text-white text-xs font-semibold px-5 py-3 transition-colors btn-press min-h-[42px]"
                    >
                      {data.payoutCard.ctaLabel}
                    </Link>
                  ) : (
                    <button
                      type="button"
                      disabled={withdrawn}
                      onClick={() => {
                        setWithdrawn(true);
                        showToast(data.payoutCard.toastMessage);
                      }}
                      className={cn(
                        'w-full inline-flex items-center justify-center rounded-full text-xs font-semibold px-5 py-3 transition-colors btn-press min-h-[42px] cursor-pointer',
                        withdrawn
                          ? 'bg-[#f4f6f1] text-[#3e6b48] border border-[#b7c4a2] cursor-default'
                          : 'bg-[#3e6b48] hover:bg-[#32583b] text-white'
                      )}
                    >
                      {withdrawn ? 'Transfer initiated' : data.payoutCard.ctaLabel}
                    </button>
                  )}
                </div>
              </section>

              {/* 2×2 EXECUTIVE SNAPSHOT: Ongoing Collabs, Invitations, Applications, Saved */}
              <section
                aria-label="Workspace snapshot"
                className="grid grid-cols-1 md:grid-cols-2 gap-5"
              >
                {/* Bucket 1: Ongoing Collabs */}
                <div className="rounded-2xl bg-white border border-hairline p-5 sm:p-6 flex flex-col justify-between gap-4">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span className="w-8 h-8 rounded-lg bg-[#f4f6f1] text-[#3e6b48] flex items-center justify-center shrink-0">
                          <Briefcase className="w-4 h-4" />
                        </span>
                        <div>
                          <h2 className="font-display text-base font-medium text-ink">
                            {sectionCopy.deals.title}
                          </h2>
                          <p className="text-[11px] font-tabular text-ink-muted">
                            {data.deals.length} active · {formatMoney(totalDealsValue)} volume
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => navigateView('deals')}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#3e6b48] hover:underline underline-offset-4 whitespace-nowrap cursor-pointer"
                      >
                        <span>View all</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="divide-y divide-hairline border-t border-hairline">
                      {data.deals.slice(0, 3).map((deal) => (
                        <Link
                          key={deal.id}
                          href={deal.href}
                          className="py-3 -mx-2 px-2 rounded-lg hover:bg-[#faf7f5] transition-colors flex items-center justify-between gap-3 group"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="relative w-9 h-9 rounded-lg overflow-hidden bg-panel border border-hairline shrink-0">
                              {deal.avatar ? (
                                <SafeImage
                                  src={deal.avatar}
                                  alt={deal.name}
                                  fill
                                  sizes="36px"
                                  className="object-cover object-top"
                                  fallbackLabel={deal.initials}
                                />
                              ) : (
                                <span className="w-full h-full flex items-center justify-center text-[11px] font-semibold text-ink">
                                  {deal.initials}
                                </span>
                              )}
                            </div>
                            <div className="min-w-0">
                              <div className="text-xs font-semibold text-ink group-hover:underline underline-offset-4 truncate">
                                {deal.name}
                              </div>
                              <div
                                className={cn(
                                  'text-[11px] truncate',
                                  deal.statusTone === 'amber'
                                    ? 'text-[#8c5f21]'
                                    : deal.statusTone === 'emerald'
                                      ? 'text-[#3e6b48]'
                                      : 'text-ink-muted'
                                )}
                              >
                                {deal.status} · {deal.subtitle}
                              </div>
                            </div>
                          </div>
                          <span className="font-tabular text-xs font-semibold text-ink shrink-0">
                            {formatMoney(deal.amount)}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bucket 2: Invitations / Creator Pitches */}
                <div className="rounded-2xl bg-white border border-hairline p-5 sm:p-6 flex flex-col justify-between gap-4">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span className="w-8 h-8 rounded-lg bg-[#fbf1ef] text-[#c06b65] flex items-center justify-center shrink-0">
                          <Mail className="w-4 h-4" />
                        </span>
                        <div>
                          <h2 className="font-display text-base font-medium text-ink">
                            {sectionCopy.invitations.title}
                          </h2>
                          <p className="text-[11px] font-tabular text-ink-muted">
                            {pendingInvites} pending · {formatMoney(pendingInviteValue)} value
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => navigateView('invitations')}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#c06b65] hover:underline underline-offset-4 whitespace-nowrap cursor-pointer"
                      >
                        <span>Review</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="divide-y divide-hairline border-t border-hairline">
                      {invites.slice(0, 3).map((invite) => (
                        <div
                          key={invite.id}
                          className="py-3 flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-semibold text-ink truncate">
                              {invite.brandOrCreator}
                            </div>
                            <div className="text-[11px] text-ink-muted truncate">
                              {invite.deliverables} ·{' '}
                              <span
                                className={
                                  invite.status === 'accepted'
                                    ? 'text-[#3e6b48] font-medium'
                                    : invite.status === 'declined'
                                      ? 'text-[#86868b]'
                                      : 'text-[#8c5f21] font-medium'
                                }
                              >
                                {invite.status === 'pending'
                                  ? 'Pending'
                                  : invite.status === 'accepted'
                                    ? 'Accepted'
                                    : 'Declined'}
                              </span>
                            </div>
                          </div>
                          <span className="font-tabular text-xs font-semibold text-ink shrink-0">
                            {formatMoney(invite.amount)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bucket 3: Applications / Sent Offers */}
                <div className="rounded-2xl bg-white border border-hairline p-5 sm:p-6 flex flex-col justify-between gap-4">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span className="w-8 h-8 rounded-lg bg-[#fcfaeb] text-[#8c5f21] flex items-center justify-center shrink-0">
                          <Send className="w-4 h-4" />
                        </span>
                        <div>
                          <h2 className="font-display text-base font-medium text-ink">
                            {sectionCopy.applications.title}
                          </h2>
                          <p className="text-[11px] font-tabular text-ink-muted">
                            {applications.length} sent ·{' '}
                            {applications.filter((a) => a.status === 'shortlisted').length}{' '}
                            {role === 'brand' ? 'counteroffer' : 'shortlisted'}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => navigateView('applications')}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#8c5f21] hover:underline underline-offset-4 whitespace-nowrap cursor-pointer"
                      >
                        <span>Manage</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="divide-y divide-hairline border-t border-hairline">
                      {applications.slice(0, 3).map((app) => (
                        <div
                          key={app.id}
                          className="py-3 flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-semibold text-ink truncate">
                              {app.name}
                            </div>
                            <div className="text-[11px] text-ink-muted truncate">
                              {app.timeAgo} ·{' '}
                              <span
                                className={
                                  app.withdrawn
                                    ? 'text-[#86868b]'
                                    : app.status === 'accepted'
                                      ? 'text-[#3e6b48] font-medium'
                                      : app.status === 'shortlisted'
                                        ? 'text-[#8c5f21] font-medium'
                                        : 'text-ink-muted'
                                }
                              >
                                {app.withdrawn ? 'Withdrawn' : app.statusLabel}
                              </span>
                            </div>
                          </div>
                          <span className="font-tabular text-xs font-medium text-ink shrink-0">
                            {app.amountLabel.replace(/^(Offered|Proposed)\s+/i, '')}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bucket 4: Saved / Shortlisted */}
                <div className="rounded-2xl bg-white border border-hairline p-5 sm:p-6 flex flex-col justify-between gap-4">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span className="w-8 h-8 rounded-lg bg-[#ece9e5] text-ink flex items-center justify-center shrink-0">
                          <Bookmark className="w-4 h-4" />
                        </span>
                        <div>
                          <h2 className="font-display text-base font-medium text-ink">
                            {sectionCopy.saved.title}
                          </h2>
                          <p className="text-[11px] font-tabular text-ink-muted">
                            {savedItems.length} bookmarked · ready to pitch
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => navigateView('saved')}
                        className="inline-flex items-center gap-1 text-xs font-medium text-ink hover:underline underline-offset-4 whitespace-nowrap cursor-pointer"
                      >
                        <span>Open</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="divide-y divide-hairline border-t border-hairline">
                      {savedItems.slice(0, 3).map((item) => (
                        <div
                          key={item.id}
                          className="py-3 flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-semibold text-ink truncate">
                              {item.brandOrCreator}
                            </div>
                            <div className="text-[11px] text-ink-muted truncate">
                              {item.title}
                            </div>
                          </div>
                          <span className="font-tabular text-xs font-semibold text-ink shrink-0">
                            {item.budgetLabel}
                          </span>
                        </div>
                      ))}
                      {savedItems.length === 0 && (
                        <div className="py-4 text-xs text-ink-muted">
                          No bookmarks yet. Explore the marketplace to save items.
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </section>

              {/* Pipeline Value Distribution Strip */}
              <section
                aria-label="Pipeline snapshot"
                className="rounded-2xl bg-white border border-hairline p-5 sm:p-6 space-y-3.5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="text-xs font-medium text-ink-muted">
                    Total pipeline snapshot
                  </h2>
                  <span className="font-tabular text-sm font-semibold text-ink">
                    {formatMoney(availableAmount + pendingAmount + totalDealsValue)}
                  </span>
                </div>

                <div className="h-2.5 w-full rounded-full overflow-hidden flex gap-[2px] bg-surface-container">
                  <div
                    className="h-full bg-[#3e6b48]"
                    style={{ width: `${(availableAmount / capitalTotal) * 100}%` }}
                  />
                  <div
                    className="h-full bg-[#b7c4a2]"
                    style={{ width: `${(pendingAmount / capitalTotal) * 100}%` }}
                  />
                  <div
                    className="h-full bg-[#df9f9a]"
                    style={{ width: `${(totalDealsValue / capitalTotal) * 100}%` }}
                  />
                </div>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
                  <span className="inline-flex items-center gap-2 text-ink-muted">
                    <span className="w-2.5 h-2.5 rounded-[3px] bg-[#3e6b48] shrink-0" />
                    <span>Available</span>
                    <strong className="font-tabular text-ink font-medium">
                      {formatMoney(availableAmount)}
                    </strong>
                  </span>
                  <span className="inline-flex items-center gap-2 text-ink-muted">
                    <span className="w-2.5 h-2.5 rounded-[3px] bg-[#b7c4a2] shrink-0" />
                    <span>Pending approval</span>
                    <strong className="font-tabular text-ink font-medium">
                      {formatMoney(pendingAmount)}
                    </strong>
                  </span>
                  <span className="inline-flex items-center gap-2 text-ink-muted">
                    <span className="w-2.5 h-2.5 rounded-[3px] bg-[#df9f9a] shrink-0" />
                    <span>Active deal volume</span>
                    <strong className="font-tabular text-ink font-medium">
                      {formatMoney(totalDealsValue)}
                    </strong>
                  </span>
                </div>
              </section>
            </motion.div>
          )}

          {/* ================================================================= */}
          {/* 2. DEDICATED VIEW: MY DEALS / ACTIVE COLLABS                      */}
          {/* ================================================================= */}
          {activeView === 'deals' && (
            <motion.div
              key={`${role}-deals`}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: PREMIUM_EASE }}
              className="space-y-6"
            >
              <SubViewHeader
                title={sectionCopy.deals.title}
                description={sectionCopy.deals.description}
                statLabel={`${data.deals.length} active · ${formatMoney(totalDealsValue)} total`}
                onBack={() => navigateView('overview')}
                action={
                  <Link
                    href={role === 'brand' ? '/dashboard/brand-deals' : '/dashboard/creator-deals'}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#df9f9a] hover:bg-[#d8918b] text-ink text-xs font-semibold transition-colors btn-press whitespace-nowrap"
                  >
                    <span>Full deals manager</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                }
              />

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-surface-container border border-hairline">
                  {(
                    [
                      { id: 'all', label: `All (${data.deals.length})` },
                      {
                        id: 'amber',
                        label: `Needs action (${data.deals.filter((d) => d.statusTone === 'amber').length})`,
                      },
                      {
                        id: 'neutral',
                        label: `In progress (${data.deals.filter((d) => d.statusTone === 'neutral').length})`,
                      },
                      {
                        id: 'emerald',
                        label: `Completed (${data.deals.filter((d) => d.statusTone === 'emerald').length})`,
                      },
                    ] as const
                  ).map((pill) => {
                    const active = dealFilter === pill.id;
                    return (
                      <button
                        key={pill.id}
                        type="button"
                        onClick={() => setDealFilter(pill.id)}
                        className={cn(
                          'relative px-3.5 py-1.5 rounded-full text-xs transition-colors whitespace-nowrap cursor-pointer',
                          active ? 'text-[#2d4f35] font-semibold' : 'text-ink-muted hover:text-ink font-medium'
                        )}
                      >
                        {active && (
                          <motion.span
                            layoutId="deal-filter-pill"
                            transition={prefersReducedMotion ? { duration: 0 } : SPRING_SNAPPY}
                            className="absolute inset-0 rounded-full bg-white border border-[#b7c4a2]"
                          />
                        )}
                        <span className="relative z-10">{pill.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-hairline divide-y divide-hairline overflow-hidden">
                {filteredDeals.length === 0 ? (
                  <div className="p-12 text-center text-sm text-ink-muted">
                    No deals match this status filter.
                  </div>
                ) : (
                  filteredDeals.map((deal) => (
                    <Link
                      key={deal.id}
                      href={deal.href}
                      className="group px-5 sm:px-6 py-5 flex items-center justify-between gap-4 hover:bg-[#faf7f5] transition-colors"
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-panel border border-hairline shrink-0">
                          {deal.avatar ? (
                            <SafeImage
                              src={deal.avatar}
                              alt={deal.name}
                              fill
                              sizes="48px"
                              className="object-cover object-top"
                              fallbackLabel={deal.initials}
                            />
                          ) : (
                            <span className="w-full h-full flex items-center justify-center text-xs font-semibold text-ink">
                              {deal.initials}
                            </span>
                          )}
                        </div>
                        <div className="min-w-0 space-y-0.5">
                          <div className="text-[15px] font-medium text-ink group-hover:underline underline-offset-4 truncate">
                            {deal.name}
                          </div>
                          <div className="text-xs text-ink-muted truncate">
                            {deal.subtitle}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 sm:gap-5 shrink-0">
                        <span
                          className={cn(
                            'hidden sm:inline text-xs font-medium',
                            deal.statusTone === 'amber'
                              ? 'text-[#8c5f21]'
                              : deal.statusTone === 'emerald'
                                ? 'text-[#3e6b48]'
                                : 'text-ink-muted'
                          )}
                        >
                          {deal.status}
                        </span>
                        <span className="font-tabular text-sm font-semibold text-ink w-16 text-right">
                          {formatMoney(deal.amount)}
                        </span>
                        <ChevronRight className="w-4 h-4 text-[#86868b] group-hover:text-ink group-hover:translate-x-0.5 transition-all" />
                      </div>
                    </Link>
                  ))
                )}
              </div>
            </motion.div>
          )}

          {/* ================================================================= */}
          {/* 3. DEDICATED VIEW: INVITATIONS / CREATOR PITCHES                  */}
          {/* ================================================================= */}
          {activeView === 'invitations' && (
            <motion.div
              key={`${role}-invitations`}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: PREMIUM_EASE }}
              className="space-y-6"
            >
              <SubViewHeader
                title={sectionCopy.invitations.title}
                description={sectionCopy.invitations.description}
                statLabel={`${pendingInvites} pending · ${formatMoney(pendingInviteValue)}`}
                onBack={() => navigateView('overview')}
                action={
                  <Link
                    href={role === 'brand' ? '/hire-creators' : '/pitch-brief'}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#df9f9a] hover:bg-[#d8918b] text-ink text-xs font-semibold transition-colors btn-press whitespace-nowrap"
                  >
                    <span>{role === 'brand' ? 'Send direct invite' : 'Browse open briefs'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                }
              />

              <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-surface-container border border-hairline">
                {(
                  [
                    { id: 'all', label: `All (${invites.length})` },
                    { id: 'pending', label: `Pending (${pendingInvites})` },
                    {
                      id: 'accepted',
                      label: `Accepted (${invites.filter((i) => i.status === 'accepted').length})`,
                    },
                    {
                      id: 'declined',
                      label: `Declined (${invites.filter((i) => i.status === 'declined').length})`,
                    },
                  ] as const
                ).map((pill) => {
                  const active = inviteFilter === pill.id;
                  return (
                    <button
                      key={pill.id}
                      type="button"
                      onClick={() => setInviteFilter(pill.id)}
                      className={cn(
                        'relative px-3.5 py-1.5 rounded-full text-xs transition-colors whitespace-nowrap cursor-pointer',
                        active ? 'text-[#2d4f35] font-semibold' : 'text-ink-muted hover:text-ink font-medium'
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="invite-filter-pill"
                          transition={prefersReducedMotion ? { duration: 0 } : SPRING_SNAPPY}
                          className="absolute inset-0 rounded-full bg-white border border-[#b7c4a2]"
                        />
                      )}
                      <span className="relative z-10">{pill.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-2xl bg-white border border-hairline divide-y divide-hairline overflow-hidden">
                {filteredInvites.length === 0 ? (
                  <div className="p-12 text-center text-sm text-ink-muted">
                    No invitations in this status right now.
                  </div>
                ) : (
                  filteredInvites.map((invite) => (
                    <article key={invite.id} className="p-5 sm:p-6 flex flex-col gap-4">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                        <div className="flex items-start gap-4 min-w-0">
                          <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-panel border border-hairline shrink-0">
                            {invite.avatar ? (
                              <SafeImage
                                src={invite.avatar}
                                alt={invite.brandOrCreator}
                                fill
                                sizes="48px"
                                className="object-cover object-top"
                                fallbackLabel={invite.initials}
                              />
                            ) : (
                              <span className="w-full h-full flex items-center justify-center text-xs font-semibold text-ink">
                                {invite.initials}
                              </span>
                            )}
                          </div>
                          <div className="min-w-0 space-y-1.5">
                            <div className="flex flex-wrap items-center gap-2 text-[11px] font-tabular">
                              <span className="text-[#3e6b48] font-medium">Pre-funded</span>
                              <span aria-hidden="true" className="text-[#86868b]">
                                ·
                              </span>
                              <span className="text-ink-muted">{invite.code}</span>
                              <span aria-hidden="true" className="text-[#86868b]">
                                ·
                              </span>
                              <span className="text-ink-muted">{invite.meta}</span>
                            </div>
                            <h2 className="font-display text-[17px] font-medium text-ink leading-snug">
                              {invite.title}
                            </h2>
                            <p className="text-[13px] text-ink-muted leading-relaxed">
                              “{invite.quote}”
                            </p>
                          </div>
                        </div>

                        <div className="sm:text-right shrink-0">
                          <div className="font-tabular text-xl font-semibold text-ink">
                            {formatMoney(invite.amount)}
                          </div>
                          <div className="text-[11px] text-ink-muted">
                            {invite.deliverables}
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-hairline">
                        <Link
                          href="/dashboard/collab-flow"
                          className="text-xs font-medium text-ink underline underline-offset-4 hover:text-ink-muted transition-colors"
                        >
                          Read full brief
                        </Link>
                        <div className="flex flex-wrap items-center gap-2">
                          {invite.status === 'accepted' ? (
                            <span className="text-xs font-semibold text-[#3e6b48]">
                              Accepted · Moved to active
                            </span>
                          ) : invite.status === 'declined' ? (
                            <span className="text-xs font-medium text-[#86868b]">
                              Declined
                            </span>
                          ) : (
                            <>
                              <button
                                type="button"
                                onClick={() => handleInviteDecision(invite.id, 'declined')}
                                className="px-3.5 py-2 rounded-full border border-hairline bg-white hover:bg-[#faf7f5] text-xs font-medium text-ink-muted hover:text-ink transition-colors cursor-pointer"
                              >
                                Decline
                              </button>
                              <Link
                                href={role === 'brand' ? '/hire-creators' : '/pitch-brief'}
                                className="px-3.5 py-2 rounded-full border border-[#efd2cd] bg-[#fbf1ef] hover:bg-[#f5e4e0] text-xs font-medium text-ink transition-colors"
                              >
                                Counteroffer
                              </Link>
                              <button
                                type="button"
                                onClick={() => handleInviteDecision(invite.id, 'accepted')}
                                className="px-4 py-2 rounded-full bg-[#3e6b48] hover:bg-[#32583b] text-xs font-semibold text-white btn-press transition-colors cursor-pointer"
                              >
                                Accept
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    </article>
                  ))
                )}
              </div>
            </motion.div>
          )}

          {/* ================================================================= */}
          {/* 4. DEDICATED VIEW: APPLICATIONS / SENT OFFERS                     */}
          {/* ================================================================= */}
          {activeView === 'applications' && (
            <motion.div
              key={`${role}-applications`}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: PREMIUM_EASE }}
              className="space-y-6"
            >
              <SubViewHeader
                title={sectionCopy.applications.title}
                description={sectionCopy.applications.description}
                statLabel={`${applications.length} total sent`}
                onBack={() => navigateView('overview')}
                action={
                  <Link
                    href={role === 'brand' ? '/hire-creators' : '/marketplace?tab=briefs'}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#df9f9a] hover:bg-[#d8918b] text-ink text-xs font-semibold transition-colors btn-press whitespace-nowrap"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{role === 'brand' ? 'New brief offer' : 'Pitch new brief'}</span>
                  </Link>
                }
              />

              <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-surface-container border border-hairline">
                {(
                  [
                    { id: 'all', label: `All (${applications.length})` },
                    {
                      id: 'review',
                      label: `${role === 'brand' ? 'Awaiting' : 'In review'} (${applications.filter((a) => a.status === 'review').length})`,
                    },
                    {
                      id: 'shortlisted',
                      label: `${role === 'brand' ? 'Counteroffer' : 'Shortlisted'} (${applications.filter((a) => a.status === 'shortlisted').length})`,
                    },
                    {
                      id: 'accepted',
                      label: `Accepted (${applications.filter((a) => a.status === 'accepted').length})`,
                    },
                  ] as const
                ).map((pill) => {
                  const active = appFilter === pill.id;
                  return (
                    <button
                      key={pill.id}
                      type="button"
                      onClick={() => setAppFilter(pill.id)}
                      className={cn(
                        'relative px-3.5 py-1.5 rounded-full text-xs transition-colors whitespace-nowrap cursor-pointer',
                        active ? 'text-[#2d4f35] font-semibold' : 'text-ink-muted hover:text-ink font-medium'
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="app-status-pill"
                          transition={prefersReducedMotion ? { duration: 0 } : SPRING_SNAPPY}
                          className="absolute inset-0 rounded-full bg-white border border-[#b7c4a2]"
                        />
                      )}
                      <span className="relative z-10">{pill.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-2xl bg-white border border-hairline divide-y divide-hairline overflow-hidden">
                {filteredApps.length === 0 ? (
                  <div className="p-12 text-center text-sm text-ink-muted">
                    No sent pitches match this status.
                  </div>
                ) : (
                  filteredApps.map((app) => (
                    <article
                      key={app.id}
                      className={cn(
                        'px-5 sm:px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-opacity',
                        app.withdrawn && 'opacity-55'
                      )}
                    >
                      <div className="flex items-start gap-4 min-w-0">
                        <div className="relative w-11 h-11 rounded-xl overflow-hidden bg-panel border border-hairline text-ink shrink-0 flex items-center justify-center font-semibold text-xs">
                          {app.avatar ? (
                            <SafeImage
                              src={app.avatar}
                              alt={app.name}
                              fill
                              sizes="44px"
                              className="object-cover object-top"
                              fallbackLabel={app.initials}
                            />
                          ) : (
                            app.initials
                          )}
                        </div>
                        <div className="min-w-0 space-y-0.5">
                          <div className="flex flex-wrap items-center gap-2 text-[11px] font-tabular">
                            <span
                              className={cn(
                                'font-medium',
                                app.withdrawn
                                  ? 'text-[#86868b]'
                                  : app.status === 'accepted'
                                    ? 'text-[#3e6b48]'
                                    : app.status === 'shortlisted'
                                      ? 'text-[#8c5f21]'
                                      : 'text-ink-muted'
                              )}
                            >
                              {app.withdrawn ? 'Withdrawn' : app.statusLabel}
                            </span>
                            <span aria-hidden="true" className="text-[#86868b]">
                              ·
                            </span>
                            <span className="text-[#86868b]">
                              {app.code} · {app.timeAgo}
                            </span>
                          </div>
                          <div className="text-[15px] font-medium text-ink truncate">
                            {app.name}
                          </div>
                          <div className="text-xs text-ink-muted">
                            <span className="font-tabular font-medium text-ink">
                              {app.amountLabel}
                            </span>{' '}
                            · {app.deliverables}
                          </div>
                        </div>
                      </div>

                      {app.status === 'accepted' ? (
                        <Link
                          href="/dashboard/collab-flow"
                          className="shrink-0 px-4 py-2 rounded-full bg-[#3e6b48] hover:bg-[#32583b] text-xs font-semibold text-white transition-colors"
                        >
                          Open deal
                        </Link>
                      ) : app.status === 'shortlisted' ? (
                        <Link
                          href="/dashboard/collab-flow"
                          className="shrink-0 px-4 py-2 rounded-full border border-[#efd2cd] bg-[#fbf1ef] hover:bg-[#f5e4e0] text-xs font-medium text-ink transition-colors"
                        >
                          View details
                        </Link>
                      ) : (
                        <button
                          type="button"
                          disabled={app.withdrawn}
                          onClick={() => handleWithdrawApp(app.id)}
                          className="shrink-0 px-4 py-2 rounded-full border border-hairline bg-white hover:bg-[#faf7f5] text-xs font-medium text-ink-muted hover:text-ink disabled:opacity-60 transition-colors cursor-pointer"
                        >
                          {app.withdrawn ? 'Withdrawn' : 'Withdraw'}
                        </button>
                      )}
                    </article>
                  ))
                )}
              </div>
            </motion.div>
          )}

          {/* ================================================================= */}
          {/* 5. DEDICATED VIEW: SAVED / SHORTLISTED                            */}
          {/* ================================================================= */}
          {activeView === 'saved' && (
            <motion.div
              key={`${role}-saved`}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: PREMIUM_EASE }}
              className="space-y-6"
            >
              <SubViewHeader
                title={sectionCopy.saved.title}
                description={sectionCopy.saved.description}
                statLabel={`${savedItems.length} bookmarked`}
                onBack={() => navigateView('overview')}
                action={
                  <Link
                    href={
                      role === 'brand'
                        ? '/dashboard/find-creators'
                        : '/dashboard/find-creators?tab=briefs'
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#df9f9a] hover:bg-[#d8918b] text-ink text-xs font-semibold transition-colors btn-press whitespace-nowrap"
                  >
                    <Search className="w-3.5 h-3.5" />
                    <span>Browse directory</span>
                  </Link>
                }
              />

              {savedItems.length === 0 ? (
                <div className="rounded-2xl bg-white border border-hairline p-14 text-center space-y-3">
                  <Bookmark className="w-7 h-7 text-[#86868b] mx-auto" />
                  <h2 className="font-display text-lg font-medium text-ink">
                    Nothing bookmarked yet
                  </h2>
                  <p className="text-xs text-ink-muted max-w-sm mx-auto">
                    Explore the marketplace directory to save briefs or creators for later.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {savedItems.map((item) => (
                    <article
                      key={item.id}
                      className="rounded-2xl bg-white border border-hairline p-5 flex flex-col justify-between gap-5 hover:border-[#d6d0c8] transition-colors card-hover-lift"
                    >
                      <div className="space-y-3.5">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="relative w-10 h-10 rounded-xl overflow-hidden bg-panel border border-hairline shrink-0 flex items-center justify-center font-semibold text-xs text-ink">
                              {item.avatar ? (
                                <SafeImage
                                  src={item.avatar}
                                  alt={item.brandOrCreator}
                                  fill
                                  sizes="40px"
                                  className="object-cover object-top"
                                  fallbackLabel={item.initials}
                                />
                              ) : (
                                item.initials
                              )}
                            </div>
                            <div className="min-w-0">
                              <div className="text-xs font-semibold text-ink truncate">
                                {item.brandOrCreator}
                              </div>
                              <div
                                className={cn(
                                  'text-[11px] font-medium',
                                  item.badgeTone === 'amber'
                                    ? 'text-[#8c5f21]'
                                    : item.badgeTone === 'emerald'
                                      ? 'text-[#3e6b48]'
                                      : 'text-ink-muted'
                                )}
                              >
                                {item.badge}
                              </div>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleRemoveSaved(item.id)}
                            aria-label={`Remove ${item.brandOrCreator}`}
                            className="w-8 h-8 rounded-full bg-[#fbf1ef] text-[#c06b65] hover:bg-[#f5e4e0] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                          >
                            <Bookmark className="w-4 h-4 fill-current" />
                          </button>
                        </div>

                        <div className="space-y-1">
                          <h2 className="font-display text-base font-medium text-ink leading-snug">
                            {item.title}
                          </h2>
                          <p className="text-xs text-ink-muted leading-relaxed">
                            {item.summary}
                          </p>
                        </div>
                      </div>

                      <div className="pt-3.5 border-t border-hairline flex items-center justify-between gap-2">
                        <span className="font-tabular text-xs font-semibold text-ink">
                          {item.budgetLabel}
                        </span>
                        <button
                          type="button"
                          disabled={item.applied}
                          onClick={() => openApplyModal(item)}
                          className={cn(
                            'px-4 py-1.5 rounded-full text-xs font-semibold transition-colors btn-press cursor-pointer',
                            item.applied
                              ? 'bg-[#f4f6f1] text-[#3e6b48] border border-[#b7c4a2] cursor-default'
                              : 'bg-[#df9f9a] hover:bg-[#d8918b] text-ink'
                          )}
                        >
                          {item.applied
                            ? 'Sent'
                            : role === 'brand'
                              ? 'Invite now'
                              : 'Apply now'}
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Quick Apply / Send Offer Modal */}
      <ModalShell
        open={Boolean(applyTarget)}
        onClose={() => setApplyTarget(null)}
        title={applyTarget?.title ?? data.labels.applyModalTitlePrefix}
        subtitle={
          applyTarget
            ? `${applyTarget.brandOrCreator} · ${applyTarget.summary}`
            : ''
        }
      >
        {applyTarget && (
          <form onSubmit={submitApplyModal} className="flex flex-col gap-5">
            <div className="grid grid-cols-3 gap-3 py-3 border-t border-b border-hairline">
              <div>
                <div className="text-[10px] font-tabular text-[#86868b] uppercase">
                  Budget
                </div>
                <div className="text-xs font-semibold font-tabular text-ink mt-0.5">
                  {applyTarget.budgetLabel}
                </div>
              </div>
              <div>
                <div className="text-[10px] font-tabular text-[#86868b] uppercase">
                  Scope
                </div>
                <div className="text-xs font-semibold text-ink mt-0.5 truncate">
                  {applyTarget.summary}
                </div>
              </div>
              <div>
                <div className="text-[10px] font-tabular text-[#86868b] uppercase">
                  Deadline
                </div>
                <div className="text-xs font-semibold text-ink mt-0.5">
                  {applyTarget.deadline}
                </div>
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-xs font-semibold text-ink">Brief summary</div>
              <p className="text-xs text-ink-muted leading-relaxed">
                {applyTarget.brief}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <FormField
                id="dash-apply-rate"
                label={role === 'brand' ? 'Offer amount (USD)' : 'Proposed rate (USD)'}
              >
                <Input
                  id="dash-apply-rate"
                  value={applyRate}
                  onChange={(e) => setApplyRate(e.target.value)}
                  className="font-tabular font-semibold"
                />
              </FormField>
              <FormField id="dash-apply-turnaround" label="Draft turnaround">
                <Select
                  id="dash-apply-turnaround"
                  value={applyTurnaround}
                  onChange={(e) => setApplyTurnaround(e.target.value)}
                >
                  <option>5 business days after product delivery</option>
                  <option>7 business days after product delivery</option>
                  <option>10 business days after product delivery</option>
                </Select>
              </FormField>
            </div>

            <FormField
              id="dash-apply-pitch"
              label={role === 'brand' ? 'Invitation note' : 'Pitch & creative concept'}
            >
              <Textarea
                id="dash-apply-pitch"
                rows={3}
                value={applyPitch}
                onChange={(e) => setApplyPitch(e.target.value)}
              />
            </FormField>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-hairline">
              <button
                type="button"
                onClick={() => setApplyTarget(null)}
                className="px-4 py-2 rounded-full border border-hairline bg-white hover:bg-[#faf7f5] text-xs font-medium text-ink transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-full bg-[#3e6b48] hover:bg-[#32583b] text-xs font-semibold text-white transition-colors btn-press cursor-pointer"
              >
                {role === 'brand' ? 'Send offer' : 'Submit application'}
              </button>
            </div>
          </form>
        )}
      </ModalShell>

      <LaunchCampaignModal open={launchOpen} onClose={() => setLaunchOpen(false)} />
    </div>
  );
}

function SubViewHeader({
  title,
  description,
  statLabel,
  onBack,
  action,
}: {
  title: string;
  description: string;
  statLabel: string;
  onBack: () => void;
  action?: React.ReactNode;
}) {
  return (
    <header className="space-y-4">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted hover:text-ink transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Overview</span>
      </button>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-hairline">
        <div className="space-y-1.5 max-w-2xl">
          <div className="text-xs font-tabular text-ink-muted">{statLabel}</div>
          <h1 className="font-display text-[28px] sm:text-[34px] font-medium tracking-[-0.025em] leading-[1.08] text-ink">
            {title}
          </h1>
          <p className="text-sm text-ink-muted">{description}</p>
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
    </header>
  );
}

export function FocusDashboard() {
  return (
    <Suspense fallback={<div className="px-6 sm:px-8 py-8 max-w-[1200px] mx-auto" />}>
      <FocusDashboardInner />
    </Suspense>
  );
}
