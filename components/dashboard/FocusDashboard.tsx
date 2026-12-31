'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Bell,
  Bookmark,
  ChevronRight,
  Clock,
  Compass,
  Handshake,
  LayoutDashboard,
  Link2,
  Lock,
  Mail,
  Search,
  Send,
  Settings,
  Wallet,
} from 'lucide-react';
import { useCollabs } from '@/components/CollabsProvider';
import { ModalShell } from '@/components/ModalShell';
import { SafeImage } from '@/components/SafeImage';
import { Button } from '@/components/ui/button';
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

type WorkspaceView = 'deals' | 'invitations' | 'applications' | 'saved';
type AppFilter = 'all' | 'review' | 'shortlisted' | 'accepted';

function formatMoney(amount: number, decimals = 0): string {
  return amount.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function FocusDashboard() {
  const { hydrated, joinedProfile, openJoinModal, showToast } = useCollabs();

  const role: 'creator' | 'brand' =
    joinedProfile?.role === 'brand' ? 'brand' : 'creator';

  const [data, setData] = useState<DashboardPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeView, setActiveView] = useState<WorkspaceView>('deals');
  const [appFilter, setAppFilter] = useState<AppFilter>('all');
  const [copiedLink, setCopiedLink] = useState(false);
  const [withdrawn, setWithdrawn] = useState(false);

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
        setActiveView('deals');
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
  const avatarSrc =
    role === 'brand'
      ? '/images/collabs-campaign-set.jpg'
      : '/images/creator-maya-lin.jpg';

  const handleCopyLink = () => {
    const label = role === 'brand' ? 'https://collabs.io/brand/solstice' : `https://collabs.io/${handleOrCompany.replace(/^@+/, '')}`;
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
          : `Invitation from ${target.brandOrCreator} accepted and moved to Active Deals.`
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
      role === 'brand' ? 'Removed from Shortlist.' : 'Removed from Saved Campaigns.'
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
        : `Application submitted to ${label}! Track it in My Applications.`
    );
  };

  if (!hydrated || (loading && !data)) {
    return (
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-3 h-[540px] rounded-3xl skeleton-shimmer" />
          <div className="lg:col-span-9 flex flex-col gap-5">
            <div className="h-16 rounded-2xl skeleton-shimmer" />
            <div className="grid grid-cols-3 gap-4">
              <div className="h-24 rounded-2xl skeleton-shimmer" />
              <div className="h-24 rounded-2xl skeleton-shimmer" />
              <div className="h-24 rounded-2xl skeleton-shimmer" />
            </div>
            <div className="h-20 rounded-2xl skeleton-shimmer" />
            <div className="h-80 rounded-2xl skeleton-shimmer" />
          </div>
        </div>
      </div>
    );
  }

  if (!joinedProfile) {
    return (
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8 py-16">
        <div className="max-w-xl mx-auto bg-card border border-hairline rounded-3xl p-8 sm:p-10 text-center flex flex-col items-center gap-5">
          <div className="w-12 h-12 rounded-2xl bg-panel border border-hairline flex items-center justify-center text-ink">
            <Lock className="w-5 h-5" />
          </div>
          <div className="space-y-2">
            <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
              Sign in to view your Dashboard
            </h1>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              Manage active collaborations, invitations, applications, saved items, and
              payouts from one focused creator or brand workspace.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/auth?mode=login"
              className="bg-ink text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-ink/90 btn-press"
            >
              Sign in
            </Link>
            <Button
              type="button"
              variant="outline"
              size="md"
              onClick={() => openJoinModal('creator')}
            >
              Quick Join Preview
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (!data) return null;

  const availableAmount = withdrawn ? 0 : data.metrics.primaryAmount;
  const payoutCardAmount = withdrawn ? 0 : data.payoutCard.amount;

  const flowCounts = [
    `${savedItems.length} ${data.labels.flowLabels[0].sub}`,
    `${pendingInvites} ${data.labels.flowLabels[1].sub}`,
    `${applications.length} ${data.labels.flowLabels[2].sub}`,
    `${data.deals.length} ${data.labels.flowLabels[3].sub}`,
    `${formatMoney(availableAmount)} ${data.labels.flowLabels[4].sub}`,
  ];

  const contextLink =
    activeView === 'deals'
      ? { href: data.labels.dealsAllHref, label: 'View all →' }
      : activeView === 'invitations'
        ? { href: role === 'brand' ? '/brand-deals' : '/creator-deals', label: 'Full page →' }
        : activeView === 'applications'
          ? { href: '/collab-flow', label: 'Open Collab Flow →' }
          : { href: '/marketplace', label: 'Browse more →' };

  return (
    <div className="flex flex-col lg:flex-row min-h-[calc(100vh-56px)] lg:h-[calc(100vh-56px)] lg:overflow-hidden bg-canvas">
      {/* LEFT APP RAIL */}
      <aside className="lg:w-60 shrink-0 bg-card border-b lg:border-b-0 lg:border-r border-hairline flex flex-col justify-between p-5 lg:h-full lg:overflow-y-auto">
        <div className="space-y-6">
          {/* Workspace role badge (locked to signed-in account role) */}
          <div className="flex items-center justify-between px-1 gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted font-tabular">
              {role === 'brand' ? 'Brand Workspace' : 'Creator Workspace'}
            </span>
            <span className="px-2 py-0.5 rounded-full bg-panel border border-hairline text-[10px] font-semibold font-tabular text-ink">
              {role === 'brand' ? 'Brand' : 'Creator'}
            </span>
          </div>

          {/* Dynamic Profile Chip -> /profile */}
          <Link
            href="/profile"
            className="flex items-center gap-3 p-2.5 rounded-2xl bg-panel border border-hairline hover:border-ink/40 transition-colors"
          >
            <div className="relative w-9 h-9 rounded-full overflow-hidden border border-hairline shrink-0 bg-card">
              <SafeImage
                src={avatarSrc}
                alt={displayName}
                fill
                sizes="36px"
                className="object-cover object-top"
                fallbackLabel={displayName.slice(0, 2).toUpperCase()}
              />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-semibold text-ink truncate">{displayName}</div>
              <div className="text-xs font-tabular text-ink-muted truncate">
                {handleOrCompany} · 4.9 ★
              </div>
            </div>
          </Link>

          {/* Nav items */}
          <nav
            className="flex lg:flex-col gap-1 overflow-x-auto no-scrollbar text-sm pb-1 lg:pb-0"
            aria-label="Dashboard workspace"
          >
            <button
              type="button"
              onClick={() => setActiveView('deals')}
              className={cn(
                'shrink-0 lg:w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left transition-colors gap-2',
                activeView === 'deals'
                  ? 'bg-ink text-white font-semibold'
                  : 'text-ink-muted hover:text-ink hover:bg-panel font-medium'
              )}
            >
              <span className="flex items-center gap-2.5 whitespace-nowrap">
                <LayoutDashboard className="w-4 h-4 shrink-0" />
                <span>{data.labels.navPrimary}</span>
              </span>
            </button>

            <Link
              href={data.labels.exploreHref}
              className="shrink-0 lg:w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-ink-muted hover:text-ink hover:bg-panel font-medium transition-colors"
            >
              <span className="flex items-center gap-2.5 whitespace-nowrap">
                <Compass className="w-4 h-4 shrink-0" />
                <span>{data.labels.navExplore}</span>
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setActiveView('invitations')}
              className={cn(
                'shrink-0 lg:w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left transition-colors gap-2',
                activeView === 'invitations'
                  ? 'bg-ink text-white font-semibold'
                  : 'text-ink-muted hover:text-ink hover:bg-panel font-medium'
              )}
            >
              <span className="flex items-center gap-2.5 whitespace-nowrap">
                <Mail className="w-4 h-4 shrink-0" />
                <span>{data.labels.navInvites}</span>
              </span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-700 text-white text-[11px] font-semibold font-tabular">
                {pendingInvites}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveView('applications')}
              className={cn(
                'shrink-0 lg:w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left transition-colors gap-2',
                activeView === 'applications'
                  ? 'bg-ink text-white font-semibold'
                  : 'text-ink-muted hover:text-ink hover:bg-panel font-medium'
              )}
            >
              <span className="flex items-center gap-2.5 whitespace-nowrap">
                <Send className="w-4 h-4 shrink-0" />
                <span>{data.labels.navApps}</span>
              </span>
              <span
                className={cn(
                  'text-xs font-tabular',
                  activeView === 'applications' ? 'text-zinc-300' : 'text-ink-muted'
                )}
              >
                {applications.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveView('saved')}
              className={cn(
                'shrink-0 lg:w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left transition-colors gap-2',
                activeView === 'saved'
                  ? 'bg-ink text-white font-semibold'
                  : 'text-ink-muted hover:text-ink hover:bg-panel font-medium'
              )}
            >
              <span className="flex items-center gap-2.5 whitespace-nowrap">
                <Bookmark className="w-4 h-4 shrink-0" />
                <span>{data.labels.navSaved}</span>
              </span>
              <span
                className={cn(
                  'text-xs font-tabular',
                  activeView === 'saved' ? 'text-zinc-300' : 'text-ink-muted'
                )}
              >
                {savedItems.length}
              </span>
            </button>

            <Link
              href="/payouts"
              className="shrink-0 lg:w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-ink-muted hover:text-ink hover:bg-panel font-medium transition-colors"
            >
              <span className="flex items-center gap-2.5 whitespace-nowrap">
                <Wallet className="w-4 h-4 shrink-0" />
                <span>{data.labels.navPayouts}</span>
              </span>
            </Link>
          </nav>
        </div>

        {/* Bottom Utility */}
        <div className="hidden lg:flex flex-col gap-2 pt-4 border-t border-hairline">
          <Link
            href={role === 'brand' ? '/payouts' : '/connect-payout'}
            className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-ink-muted hover:text-ink hover:bg-panel transition-colors"
          >
            <Settings className="w-4 h-4 shrink-0" />
            <span>{role === 'brand' ? 'Billing & Payouts' : 'Settings & Payouts'}</span>
          </Link>
          <button
            type="button"
            onClick={handleCopyLink}
            className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-full bg-panel border border-hairline hover:border-ink/40 text-xs font-semibold text-ink transition-colors btn-press"
          >
            <Link2 className="w-3.5 h-3.5 shrink-0" />
            <span>{copiedLink ? 'Copied Link!' : data.labels.copyLabel}</span>
          </button>
        </div>
      </aside>

      {/* MAIN WORKSPACE */}
      <div className="flex-1 min-w-0 lg:h-full lg:overflow-y-auto">
        <div className="px-6 sm:px-8 py-8 max-w-[1080px] mx-auto w-full flex flex-col gap-6">
        {/* Top Greeting Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-[28px] font-semibold tracking-tight text-ink">
              Good morning, {firstName}
            </h1>
            <p className="text-sm text-ink-muted mt-0.5">{data.greetingSummary}</p>
          </div>
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              href="/notifications"
              aria-label="Notifications"
              className="relative w-10 h-10 rounded-full bg-card border border-hairline hover:border-ink/40 flex items-center justify-center text-ink transition-colors"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-emerald-700 text-white text-[10px] font-bold flex items-center justify-center font-tabular">
                {Math.max(1, pendingInvites + 1)}
              </span>
            </Link>
            <Link
              href={data.labels.exploreHref}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-ink hover:bg-ink/90 text-white text-xs font-semibold btn-press whitespace-nowrap"
            >
              <Search className="w-3.5 h-3.5 shrink-0" />
              <span>{data.labels.exploreCta}</span>
            </Link>
          </div>
        </div>

        {/* 3-NUMBER SUMMARY STRIP */}
        <section
          className="grid grid-cols-1 sm:grid-cols-3 gap-4"
          aria-label="Key metrics"
        >
          <div className="bg-card border border-hairline rounded-2xl p-5 flex items-center justify-between gap-3">
            <div>
              <div className="text-xs font-medium text-ink-muted">
                {data.metrics.primaryLabel}
              </div>
              <div className="text-[28px] font-semibold tracking-tight font-tabular mt-1 text-ink">
                {formatMoney(availableAmount)}
              </div>
            </div>
            <span className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0">
              <Wallet className="w-5 h-5" />
            </span>
          </div>

          <div className="bg-card border border-hairline rounded-2xl p-5 flex items-center justify-between gap-3">
            <div>
              <div className="text-xs font-medium text-ink-muted">
                {data.metrics.secondaryLabel}
              </div>
              <div className="text-[28px] font-semibold tracking-tight font-tabular mt-1 text-ink">
                {formatMoney(data.metrics.secondaryAmount)}
              </div>
            </div>
            <span className="w-10 h-10 rounded-xl bg-panel border border-hairline text-ink flex items-center justify-center shrink-0">
              <Lock className="w-5 h-5" />
            </span>
          </div>

          <div className="bg-card border border-hairline rounded-2xl p-5 flex items-center justify-between gap-3">
            <div>
              <div className="text-xs font-medium text-ink-muted">
                {data.metrics.activeLabel}
              </div>
              <div className="text-[28px] font-semibold tracking-tight font-tabular mt-1 text-ink">
                {data.metrics.activeCount}
              </div>
            </div>
            <span className="w-10 h-10 rounded-xl bg-panel border border-hairline text-ink flex items-center justify-center shrink-0">
              <Handshake className="w-5 h-5" />
            </span>
          </div>
        </section>

        {/* PRIORITY ACTION BANNER */}
        <section className="bg-ink text-white rounded-2xl px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <span className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5 text-amber-300" />
            </span>
            <div className="min-w-0">
              <div className="text-xs font-tabular uppercase tracking-wider text-zinc-300">
                {data.priorityBanner.eyebrow}
              </div>
              <div className="text-base font-semibold truncate">
                {data.priorityBanner.title}
              </div>
            </div>
          </div>
          <Link
            href="/collab-flow"
            onClick={() => showToast(data.priorityBanner.toastMessage)}
            className="shrink-0 inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-white text-ink hover:bg-zinc-200 text-xs font-semibold btn-press whitespace-nowrap"
          >
            {data.priorityBanner.ctaLabel}
          </Link>
        </section>

        {/* 5-STAGE COLLAB FLOW STRIP */}
        <section
          className="bg-card border border-hairline rounded-2xl p-4"
          aria-label="Collaboration workflow"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3 px-1">
            <div className="text-xs font-semibold uppercase tracking-wider text-ink-muted font-tabular">
              {data.labels.flowTitle}
            </div>
            <span className="text-xs text-ink-muted">Click any stage to manage</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            {(
              [
                { view: 'saved', idx: 0 },
                { view: 'invitations', idx: 1 },
                { view: 'applications', idx: 2 },
                { view: 'deals', idx: 3 },
              ] as const
            ).map(({ view, idx }) => {
              const step = data.labels.flowLabels[idx];
              const active = activeView === view;
              return (
                <button
                  key={view}
                  type="button"
                  onClick={() => setActiveView(view)}
                  className={cn(
                    'text-left p-3 rounded-xl border transition-colors',
                    active
                      ? 'border-ink bg-ink text-white'
                      : 'border-hairline bg-panel hover:border-ink/40 text-ink'
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        'text-[11px] font-tabular',
                        active ? 'text-zinc-300' : 'text-ink-muted'
                      )}
                    >
                      {step.code}
                    </span>
                    {idx === 1 && pendingInvites > 0 && (
                      <span className="w-2 h-2 rounded-full bg-emerald-600" />
                    )}
                  </div>
                  <div className="text-sm font-semibold mt-0.5">{step.title}</div>
                  <div
                    className={cn(
                      'text-xs mt-1',
                      active
                        ? 'text-zinc-300'
                        : idx === 1
                          ? 'text-emerald-700 font-medium'
                          : 'text-ink-muted'
                    )}
                  >
                    {flowCounts[idx]}
                  </div>
                </button>
              );
            })}

            <Link
              href="/payouts"
              className="text-left p-3 rounded-xl border border-hairline bg-panel hover:border-ink/40 transition-colors"
            >
              <div className="text-[11px] font-tabular text-ink-muted">
                {data.labels.flowLabels[4].code}
              </div>
              <div className="text-sm font-semibold text-ink mt-0.5">
                {data.labels.flowLabels[4].title}
              </div>
              <div className="text-xs text-emerald-700 font-medium mt-1">
                {flowCounts[4]}
              </div>
            </Link>
          </div>
        </section>

        {/* 2-COLUMN WORKSPACE */}
        <div className="grid grid-cols-12 gap-6 items-start">
          {/* Left Focus Panel */}
          <section className="col-span-12 lg:col-span-8 bg-card border border-hairline rounded-2xl overflow-hidden">
            <div className="px-6 py-3.5 border-b border-hairline flex flex-wrap items-center justify-between gap-3 bg-card">
              <div
                className="flex flex-wrap items-center gap-1.5"
                role="tablist"
                aria-label="Dashboard pipeline views"
              >
                {(
                  [
                    { id: 'deals', label: `${data.labels.tabDeals} (${data.deals.length})` },
                    { id: 'invitations', label: `${data.labels.tabInvites} (${pendingInvites})` },
                    { id: 'applications', label: `${data.labels.tabApps} (${applications.length})` },
                    { id: 'saved', label: `${data.labels.tabSaved} (${savedItems.length})` },
                  ] as const
                ).map((tab) => {
                  const active = activeView === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveView(tab.id)}
                      className={cn(
                        'relative px-3.5 py-1.5 rounded-full text-xs transition-colors whitespace-nowrap',
                        active
                          ? 'text-white font-semibold'
                          : 'bg-panel text-ink-muted hover:text-ink font-medium'
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="dashboard-ws-tab"
                          transition={SPRING_SNAPPY}
                          className="absolute inset-0 rounded-full bg-ink"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
              <Link
                href={contextLink.href}
                className="text-xs font-medium text-ink-muted hover:text-ink whitespace-nowrap"
              >
                {contextLink.label}
              </Link>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`${role}-${activeView}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2, ease: PREMIUM_EASE }}
              >
                {activeView === 'deals' && (
                  <div className="divide-y divide-hairline">
                    {data.deals.map((deal) => (
                      <div
                        key={deal.id}
                        className="px-6 py-4 flex items-center justify-between gap-4 hover:bg-panel/60 transition-colors"
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <div className="relative w-10 h-10 rounded-xl overflow-hidden border border-hairline bg-panel shrink-0">
                            {deal.avatar ? (
                              <SafeImage
                                src={deal.avatar}
                                alt={deal.name}
                                fill
                                sizes="40px"
                                className="object-cover object-top"
                                fallbackLabel={deal.initials}
                              />
                            ) : (
                              <span className="w-full h-full flex items-center justify-center text-xs font-bold text-ink">
                                {deal.initials}
                              </span>
                            )}
                          </div>
                          <div className="min-w-0">
                            <div className="text-sm font-semibold text-ink truncate">
                              {deal.name}
                            </div>
                            <div className="text-xs text-ink-muted truncate">
                              {deal.subtitle}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
                          <span
                            className={cn(
                              'hidden sm:inline-block px-2.5 py-1 rounded-full text-xs font-semibold',
                              deal.statusTone === 'amber'
                                ? 'bg-amber-50 border border-amber-200 text-amber-900'
                                : deal.statusTone === 'emerald'
                                  ? 'bg-emerald-700 text-white'
                                  : 'bg-panel border border-hairline text-ink font-medium'
                            )}
                          >
                            {deal.status}
                          </span>
                          <span className="text-sm font-semibold font-tabular w-16 text-right text-ink">
                            {formatMoney(deal.amount)}
                          </span>
                          <Link
                            href={deal.href}
                            aria-label={`Open ${deal.name}`}
                            className="w-8 h-8 rounded-full border border-hairline bg-card hover:border-ink/40 flex items-center justify-center text-ink"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {activeView === 'invitations' && (
                  <div className="divide-y divide-hairline">
                    <div className="px-6 py-3.5 bg-panel/50">
                      <p className="text-xs text-ink-muted">{data.labels.invitesIntro}</p>
                    </div>
                    {invites.map((invite) => (
                      <article key={invite.id} className="p-6 flex flex-col gap-4">
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                          <div className="flex items-start gap-3.5 min-w-0">
                            <div className="relative w-11 h-11 rounded-xl overflow-hidden border border-hairline bg-panel shrink-0">
                              {invite.avatar ? (
                                <SafeImage
                                  src={invite.avatar}
                                  alt={invite.brandOrCreator}
                                  fill
                                  sizes="44px"
                                  className="object-cover object-top"
                                  fallbackLabel={invite.initials}
                                />
                              ) : (
                                <span className="w-full h-full flex items-center justify-center text-xs font-bold text-ink">
                                  {invite.initials}
                                </span>
                              )}
                            </div>
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="px-2.5 py-0.5 rounded-full bg-emerald-700 text-white text-[11px] font-semibold">
                                  Pre-Funded
                                </span>
                                <span className="font-tabular text-[11px] text-ink-muted">
                                  {invite.code} · {invite.meta}
                                </span>
                              </div>
                              <h3 className="text-sm font-semibold text-ink mt-1.5">
                                {invite.title}
                              </h3>
                              <p className="text-xs text-ink-muted mt-0.5 leading-relaxed">
                                “{invite.quote}”
                              </p>
                            </div>
                          </div>
                          <div className="sm:text-right shrink-0">
                            <div className="font-tabular text-lg font-bold text-ink">
                              {formatMoney(invite.amount)}
                            </div>
                            <div className="text-[11px] text-ink-muted">
                              {invite.deliverables}
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-hairline">
                          <Link
                            href="/collab-flow"
                            className="text-xs font-semibold text-ink underline underline-offset-4"
                          >
                            Read full brief
                          </Link>
                          <div className="flex flex-wrap items-center gap-2">
                            {invite.status === 'accepted' ? (
                              <span className="px-3 py-1.5 rounded-full bg-emerald-700 text-white text-xs font-semibold">
                                Accepted · Moved to Active
                              </span>
                            ) : invite.status === 'declined' ? (
                              <span className="px-3 py-1.5 rounded-full bg-panel border border-hairline text-ink-muted text-xs font-medium">
                                Declined
                              </span>
                            ) : (
                              <>
                                <button
                                  type="button"
                                  onClick={() => handleInviteDecision(invite.id, 'declined')}
                                  className="px-3.5 py-1.5 rounded-full border border-hairline bg-card hover:border-ink/40 text-xs font-semibold text-ink-muted hover:text-ink btn-press"
                                >
                                  Decline
                                </button>
                                <Link
                                  href={role === 'brand' ? '/hire-creators' : '/pitch-brief'}
                                  className="px-3.5 py-1.5 rounded-full border border-hairline bg-card hover:border-ink/40 text-xs font-semibold text-ink btn-press"
                                >
                                  Counteroffer
                                </Link>
                                <button
                                  type="button"
                                  onClick={() => handleInviteDecision(invite.id, 'accepted')}
                                  className="px-4 py-1.5 rounded-full bg-ink hover:bg-ink/90 text-xs font-semibold text-white btn-press"
                                >
                                  Accept
                                </button>
                              </>
                            )}
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                )}

                {activeView === 'applications' && (
                  <div className="divide-y divide-hairline">
                    <div className="px-6 py-3.5 bg-panel/50 flex flex-wrap items-center justify-between gap-3">
                      <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-card border border-hairline">
                        {(
                          [
                            { id: 'all', label: `All (${applications.length})` },
                            {
                              id: 'review',
                              label: `${role === 'brand' ? 'Awaiting' : 'Under Review'} (${applications.filter((a) => a.status === 'review').length})`,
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
                        ).map((pill) => (
                          <button
                            key={pill.id}
                            type="button"
                            onClick={() => setAppFilter(pill.id)}
                            className={cn(
                              'px-3 py-1 rounded-full text-[11px] transition-colors',
                              appFilter === pill.id
                                ? 'bg-ink text-white font-semibold'
                                : 'text-ink-muted hover:text-ink font-medium'
                            )}
                          >
                            {pill.label}
                          </button>
                        ))}
                      </div>
                      <Link
                        href={role === 'brand' ? '/hire-creators' : '/marketplace'}
                        className="text-xs font-semibold text-ink hover:underline"
                      >
                        {role === 'brand' ? '+ New brief' : '+ Pitch new brief'}
                      </Link>
                    </div>

                    {filteredApps.map((app) => (
                      <article
                        key={app.id}
                        className={cn(
                          'px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-opacity',
                          app.withdrawn && 'opacity-55'
                        )}
                      >
                        <div className="flex items-start gap-3.5 min-w-0">
                          <div className="relative w-10 h-10 rounded-xl overflow-hidden border border-hairline bg-ink text-white shrink-0 flex items-center justify-center font-bold text-xs">
                            {app.avatar ? (
                              <SafeImage
                                src={app.avatar}
                                alt={app.name}
                                fill
                                sizes="40px"
                                className="object-cover object-top"
                                fallbackLabel={app.initials}
                              />
                            ) : (
                              app.initials
                            )}
                          </div>
                          <div className="min-w-0 space-y-0.5">
                            <div className="flex flex-wrap items-center gap-2">
                              <span
                                className={cn(
                                  'px-2 py-0.5 rounded-full text-[11px] font-semibold',
                                  app.status === 'accepted'
                                    ? 'bg-emerald-700 text-white'
                                    : app.status === 'shortlisted'
                                      ? 'bg-amber-50 border border-amber-200 text-amber-900'
                                      : 'bg-panel border border-hairline text-ink'
                                )}
                              >
                                {app.withdrawn ? 'Withdrawn' : app.statusLabel}
                              </span>
                              <span className="font-tabular text-[11px] text-ink-muted">
                                {app.code} · {app.timeAgo}
                              </span>
                            </div>
                            <div className="text-sm font-semibold text-ink truncate">
                              {app.name}
                            </div>
                            <div className="text-xs text-ink-muted">
                              <span className="font-tabular font-semibold text-ink">
                                {app.amountLabel}
                              </span>{' '}
                              · {app.deliverables}
                            </div>
                          </div>
                        </div>

                        {app.status === 'accepted' ? (
                          <Link
                            href="/collab-flow"
                            className="shrink-0 px-3.5 py-1.5 rounded-full bg-ink hover:bg-ink/90 text-xs font-semibold text-white"
                          >
                            Open deal
                          </Link>
                        ) : app.status === 'shortlisted' ? (
                          <Link
                            href="/collab-flow"
                            className="shrink-0 px-3.5 py-1.5 rounded-full border border-hairline bg-card hover:border-ink/40 text-xs font-semibold text-ink"
                          >
                            View details
                          </Link>
                        ) : (
                          <button
                            type="button"
                            disabled={app.withdrawn}
                            onClick={() => handleWithdrawApp(app.id)}
                            className="shrink-0 px-3.5 py-1.5 rounded-full border border-hairline bg-card hover:border-ink/40 text-xs font-medium text-ink-muted hover:text-ink disabled:opacity-60"
                          >
                            {app.withdrawn ? 'Withdrawn' : 'Withdraw'}
                          </button>
                        )}
                      </article>
                    ))}
                  </div>
                )}

                {activeView === 'saved' && (
                  <div className="p-6 space-y-4">
                    <p className="text-xs text-ink-muted">{data.labels.savedIntro}</p>
                    {savedItems.length === 0 ? (
                      <div className="rounded-xl border border-hairline bg-panel/40 p-8 text-center space-y-2">
                        <Bookmark className="w-6 h-6 text-ink-muted mx-auto" />
                        <div className="text-sm font-semibold text-ink">
                          Nothing saved yet
                        </div>
                        <p className="text-xs text-ink-muted">
                          Explore the marketplace to bookmark opportunities.
                        </p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {savedItems.map((item) => (
                          <article
                            key={item.id}
                            className="rounded-xl border border-hairline bg-panel/60 p-4 flex flex-col justify-between gap-4"
                          >
                            <div className="space-y-3">
                              <div className="flex items-start justify-between gap-2">
                                <div className="flex items-center gap-2.5 min-w-0">
                                  <div className="relative w-9 h-9 rounded-lg overflow-hidden border border-hairline bg-card shrink-0 flex items-center justify-center font-bold text-xs text-ink">
                                    {item.avatar ? (
                                      <SafeImage
                                        src={item.avatar}
                                        alt={item.brandOrCreator}
                                        fill
                                        sizes="36px"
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
                                    <span
                                      className={cn(
                                        'inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold',
                                        item.badgeTone === 'amber'
                                          ? 'bg-amber-50 border border-amber-200 text-amber-900'
                                          : item.badgeTone === 'emerald'
                                            ? 'bg-emerald-700 text-white'
                                            : 'bg-card border border-hairline text-ink-muted'
                                      )}
                                    >
                                      {item.badge}
                                    </span>
                                  </div>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => handleRemoveSaved(item.id)}
                                  aria-label={`Remove ${item.brandOrCreator}`}
                                  className="w-7 h-7 rounded-full bg-ink text-white flex items-center justify-center shrink-0"
                                >
                                  <Bookmark className="w-3.5 h-3.5 fill-current" />
                                </button>
                              </div>
                              <div>
                                <h3 className="text-sm font-semibold text-ink">
                                  {item.title}
                                </h3>
                                <p className="text-xs text-ink-muted mt-0.5">{item.summary}</p>
                              </div>
                            </div>

                            <div className="pt-3 border-t border-hairline flex items-center justify-between gap-2">
                              <span className="font-tabular text-xs font-bold text-ink">
                                {item.budgetLabel}
                              </span>
                              <button
                                type="button"
                                disabled={item.applied}
                                onClick={() => openApplyModal(item)}
                                className={cn(
                                  'px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors btn-press',
                                  item.applied
                                    ? 'bg-emerald-700 text-white cursor-default'
                                    : 'bg-ink hover:bg-ink/90 text-white'
                                )}
                              >
                                {item.applied
                                  ? 'Sent ✓'
                                  : role === 'brand'
                                    ? 'Invite now'
                                    : 'Apply now'}
                              </button>
                            </div>
                          </article>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </section>

          {/* Right Sidebar Cards */}
          <aside className="col-span-12 lg:col-span-4 flex flex-col gap-5">
            <section className="bg-card border border-hairline rounded-2xl p-5 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-base font-semibold text-ink">
                  {data.payoutCard.title}
                </h2>
                <span className="text-xs font-medium text-emerald-700">
                  {data.payoutCard.badge}
                </span>
              </div>
              <div className="text-[32px] font-semibold tracking-tight font-tabular text-ink">
                {formatMoney(payoutCardAmount, 2)}
              </div>
              {role === 'brand' ? (
                <Link
                  href="/payouts"
                  className="w-full inline-flex items-center justify-center rounded-full bg-ink text-white text-sm font-medium px-5 py-2.5 hover:bg-ink/90 transition-colors btn-press"
                >
                  {data.payoutCard.ctaLabel}
                </Link>
              ) : (
                <Button
                  type="button"
                  fullWidth
                  size="md"
                  onClick={() => {
                    setWithdrawn(true);
                    showToast(data.payoutCard.toastMessage);
                  }}
                >
                  {data.payoutCard.ctaLabel}
                </Button>
              )}
            </section>

            <section className="bg-card border border-hairline rounded-2xl p-5 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-base font-semibold text-ink">
                  {data.labels.sideInvitesTitle}
                </h2>
                <button
                  type="button"
                  onClick={() => setActiveView('invitations')}
                  className="text-xs font-medium text-ink-muted hover:text-ink"
                >
                  Open ({pendingInvites})
                </button>
              </div>
              <div className="flex flex-col gap-2.5">
                {invites.map((invite) => (
                  <button
                    key={invite.id}
                    type="button"
                    onClick={() => setActiveView('invitations')}
                    className="w-full text-left flex items-center justify-between gap-3 p-3 rounded-xl bg-panel border border-hairline hover:border-ink/40 transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-ink truncate">
                        {invite.brandOrCreator}
                      </div>
                      <div className="text-[11px] text-ink-muted truncate">
                        {invite.deliverables}
                      </div>
                    </div>
                    <span className="text-sm font-semibold font-tabular text-ink shrink-0">
                      {formatMoney(invite.amount)}
                    </span>
                  </button>
                ))}
              </div>
            </section>
          </aside>
        </div>
        </div>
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
            <div className="grid grid-cols-3 gap-3 p-3.5 rounded-xl bg-panel border border-hairline">
              <div>
                <div className="text-[10px] font-tabular text-ink-muted uppercase">
                  Budget
                </div>
                <div className="text-xs font-semibold font-tabular text-ink mt-0.5">
                  {applyTarget.budgetLabel}
                </div>
              </div>
              <div>
                <div className="text-[10px] font-tabular text-ink-muted uppercase">
                  Scope
                </div>
                <div className="text-xs font-semibold text-ink mt-0.5 truncate">
                  {applyTarget.summary}
                </div>
              </div>
              <div>
                <div className="text-[10px] font-tabular text-ink-muted uppercase">
                  Deadline
                </div>
                <div className="text-xs font-semibold text-ink mt-0.5">
                  {applyTarget.deadline}
                </div>
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-xs font-semibold text-ink">Brief Summary</div>
              <p className="text-xs text-ink-muted leading-relaxed">{applyTarget.brief}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <FormField
                id="dash-apply-rate"
                label={role === 'brand' ? 'Offer Amount (USD)' : 'Proposed Rate (USD)'}
              >
                <Input
                  id="dash-apply-rate"
                  value={applyRate}
                  onChange={(e) => setApplyRate(e.target.value)}
                  className="font-tabular font-semibold"
                />
              </FormField>
              <FormField id="dash-apply-turnaround" label="Draft Turnaround">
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
              label={role === 'brand' ? 'Invitation Note' : 'Pitch & Creative Concept'}
            >
              <Textarea
                id="dash-apply-pitch"
                rows={3}
                value={applyPitch}
                onChange={(e) => setApplyPitch(e.target.value)}
              />
            </FormField>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-hairline">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setApplyTarget(null)}
              >
                Cancel
              </Button>
              <Button type="submit" size="sm">
                {role === 'brand' ? 'Send Offer' : 'Submit Application'}
              </Button>
            </div>
          </form>
        )}
      </ModalShell>
    </div>
  );
}
