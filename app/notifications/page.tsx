'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import {
  Banknote,
  BellOff,
  CheckCheck,
  ReceiptText,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import { AccountSubNav } from '@/components/account/AccountSubNav';
import { useCollabs } from '@/components/CollabsProvider';
import { SafeImage } from '@/components/SafeImage';
import { PREMIUM_EASE, SPRING_SNAPPY } from '@/components/motion/MotionPrimitives';
import { notificationsApi } from '@/lib/api/notifications';
import type {
  NotificationCategory,
  NotificationIcon,
  NotificationItem,
} from '@/lib/mock-data';
import { cn } from '@/lib/utils';

type NotificationFilter = 'all' | 'unread' | NotificationCategory;

function NotifIconTile({ icon }: { icon: NotificationIcon }) {
  if (icon === 'payments') {
    return (
      <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 shrink-0">
        <Banknote className="w-5 h-5" />
      </div>
    );
  }
  if (icon === 'receipt') {
    return (
      <div className="w-11 h-11 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-800 shrink-0">
        <ReceiptText className="w-5 h-5" />
      </div>
    );
  }
  return (
    <div className="w-11 h-11 rounded-xl bg-panel border border-hairline flex items-center justify-center text-ink shrink-0">
      <ShieldCheck className="w-5 h-5" />
    </div>
  );
}

export default function NotificationsPage() {
  const { joinedProfile, showToast } = useCollabs();
  const [items, setItems] = useState<NotificationItem[] | null>(null);
  const [filter, setFilter] = useState<NotificationFilter>('all');

  const activeRole: 'creator' | 'brand' =
    joinedProfile?.role === 'brand' ? 'brand' : 'creator';

  useEffect(() => {
    let active = true;
    notificationsApi.getNotifications(activeRole).then((res) => {
      if (!active) return;
      setItems(res.data.notifications);
    });
    return () => {
      active = false;
    };
  }, [activeRole]);

  const unreadCount = useMemo(
    () => (items ? items.filter((item) => item.unread).length : 0),
    [items]
  );

  const filteredItems = useMemo(() => {
    if (!items) return [];
    return items.filter((item) => {
      if (filter === 'all') return true;
      if (filter === 'unread') return item.unread;
      return item.category === filter;
    });
  }, [items, filter]);

  function markOneRead(id: string) {
    setItems((prev) =>
      prev ? prev.map((item) => (item.id === id ? { ...item, unread: false } : item)) : prev
    );
  }

  function markAllRead() {
    setItems((prev) => (prev ? prev.map((item) => ({ ...item, unread: false })) : prev));
    showToast('All notifications marked as read.');
  }

  const handleLabel = joinedProfile?.handleOrCompany || '@mayalin';

  if (!items) {
    return (
      <div className="min-h-[calc(100vh-72px)] bg-[#F7F7F5]">
        <AccountSubNav active="notifications" />
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8 py-8 space-y-6">
          <div className="h-24 rounded-2xl skeleton-shimmer" />
          <div className="h-10 w-96 max-w-full rounded-full skeleton-shimmer" />
          <div className="h-[420px] rounded-2xl skeleton-shimmer" />
        </div>
      </div>
    );
  }

  const filterTabs: Array<{ id: NotificationFilter; label: string }> = [
    { id: 'all', label: `All (${items.length})` },
    { id: 'unread', label: `Unread (${unreadCount})` },
    { id: 'deals', label: 'Deals & Offers' },
    { id: 'payouts', label: 'Payouts' },
    { id: 'system', label: 'Account' },
  ];

  return (
    <div className="min-h-[calc(100vh-72px)] bg-[#F7F7F5]">
      <AccountSubNav active="notifications" />

      <div className="max-w-[1280px] w-full mx-auto px-6 sm:px-8 py-8 space-y-6">
        {/* PAGE HEADER */}
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-hairline pb-6">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="font-display text-[28px] font-bold tracking-tight text-ink">
                Notifications
              </h1>
              <span
                className={cn(
                  'inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold font-tabular transition-colors',
                  unreadCount > 0
                    ? 'bg-ink text-white'
                    : 'bg-panel text-ink-muted border border-hairline'
                )}
              >
                {unreadCount} unread
              </span>
            </div>
            <p className="text-[13px] text-ink-muted mt-1">
              {activeRole === 'brand'
                ? 'Incoming creator pitches, draft approvals, milestone releases, and billing alerts.'
                : 'Campaign invitations, milestone payouts, deliverable approvals, and account alerts.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={markAllRead}
              disabled={unreadCount === 0}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#D8D8D4] bg-[#FCFCFB] hover:border-ink text-[13px] font-medium text-ink transition-colors disabled:opacity-50 btn-press"
            >
              <CheckCheck className="w-4 h-4" />
              <span>Mark all as read</span>
            </button>
            <Link
              href="/onboarding/status"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-ink hover:bg-zinc-800 text-[13px] font-medium text-white transition-colors btn-press"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Preferences</span>
            </Link>
          </div>
        </header>

        {/* FILTER TABS + SUMMARY */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-panel border border-hairline"
            role="tablist"
            aria-label="Notification filters"
          >
            {filterTabs.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={cn(
                    'relative px-4 py-1.5 rounded-full text-[12px] transition-colors whitespace-nowrap',
                    active
                      ? 'text-white font-semibold'
                      : 'text-ink-muted hover:text-ink font-medium'
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="notifications-filter-pill"
                      transition={SPRING_SNAPPY}
                      className="absolute inset-0 rounded-full bg-ink"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <span className="font-tabular text-[12px] text-ink-muted">
            Syncing {handleLabel} · Last updated just now
          </span>
        </div>

        {/* NOTIFICATION LIST */}
        {filteredItems.length === 0 ? (
          <div className="rounded-2xl border border-hairline bg-[#FCFCFB] p-12 text-center space-y-3">
            <BellOff className="w-9 h-9 text-ink-muted mx-auto" />
            <h2 className="font-display text-[16px] font-semibold text-ink">
              You&apos;re all caught up
            </h2>
            <p className="text-[13px] text-ink-muted max-w-md mx-auto">
              {activeRole === 'brand'
                ? 'No notifications match this filter right now. New creator pitches and billing alerts will appear here.'
                : 'No notifications match this filter right now. New campaign invites and payout alerts will appear here.'}
            </p>
          </div>
        ) : (
          <section
            className="rounded-2xl border border-hairline bg-[#FCFCFB] divide-y divide-hairline overflow-hidden"
            aria-label="Notifications list"
          >
            <AnimatePresence initial={false}>
              {filteredItems.map((item) => (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2, ease: PREMIUM_EASE }}
                  className="p-5 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#F7F7F5]/60 transition-colors"
                >
                  <div className="flex items-start gap-4 min-w-0">
                    <div className="relative shrink-0">
                      {item.avatar ? (
                        <div className="relative w-11 h-11 rounded-xl overflow-hidden border border-hairline bg-panel">
                          <SafeImage
                            src={item.avatar}
                            alt={item.title}
                            fill
                            sizes="44px"
                            className="object-cover object-top"
                            fallbackLabel={item.badge.slice(0, 2).toUpperCase()}
                          />
                        </div>
                      ) : (
                        <NotifIconTile icon={item.icon ?? 'verified'} />
                      )}
                      {item.unread && (
                        <span
                          aria-label="Unread"
                          className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-ink border-2 border-[#FCFCFB]"
                        />
                      )}
                    </div>

                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={cn(
                            'text-[11px] px-2 py-0.5 rounded-full',
                            item.badgeTone === 'emerald'
                              ? 'font-semibold bg-emerald-700 text-white'
                              : item.badgeTone === 'amber'
                                ? 'font-semibold bg-amber-50 border border-amber-200 text-amber-800'
                                : item.badgeTone === 'neutral'
                                  ? 'font-semibold uppercase tracking-wider bg-panel border border-hairline text-ink'
                                  : 'font-medium bg-panel border border-hairline text-ink-muted'
                          )}
                        >
                          {item.badge}
                        </span>
                        <span className="font-tabular text-[11px] text-ink-muted">
                          {item.code} · {item.timeAgo}
                        </span>
                      </div>
                      <p
                        className={cn(
                          'text-[14px] text-ink',
                          item.unread ? 'font-semibold' : 'font-medium'
                        )}
                      >
                        {item.title}
                      </p>
                      <p className="text-[13px] text-ink-muted">
                        {item.description}
                        {item.highlight && (
                          <>
                            {' '}
                            <span className="font-tabular font-semibold text-ink">
                              {item.highlight}
                            </span>
                            .
                          </>
                        )}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {item.unread && (
                      <button
                        type="button"
                        onClick={() => markOneRead(item.id)}
                        className="px-3 py-1.5 rounded-full border border-[#D8D8D4] bg-white hover:border-ink text-[12px] font-medium text-ink-muted hover:text-ink transition-colors whitespace-nowrap"
                      >
                        Mark read
                      </button>
                    )}
                    <Link
                      href={item.actionHref}
                      className={cn(
                        'px-4 py-1.5 rounded-full text-[12px] transition-colors whitespace-nowrap',
                        item.actionVariant === 'primary'
                          ? 'bg-ink hover:bg-zinc-800 font-semibold text-white'
                          : 'border border-[#D8D8D4] bg-[#FCFCFB] hover:border-ink font-medium text-ink'
                      )}
                    >
                      {item.actionLabel}
                    </Link>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </section>
        )}
      </div>
    </div>
  );
}
