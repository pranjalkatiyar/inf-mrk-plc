'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  CheckCircle2,
  CreditCard,
  Globe,
  Lock,
  ReceiptText,
  ShieldCheck,
} from 'lucide-react';
import { formatCurrency } from '@/lib/collabs-data';
import { useCollabs } from '@/components/CollabsProvider';
import { ConnectPayoutModal } from '@/components/ConnectPayoutModal';
import {
  AnimatedCollapse,
  Reveal,
  SPRING_SNAPPY,
  StaggerGroup,
  StaggerItem,
} from '@/components/motion/MotionPrimitives';

const TRUST_PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Pre-Funded Milestones',
    description:
      'Brands deposit 100% of the campaign budget into Collabs Escrow before production starts.',
  },
  {
    icon: Globe,
    title: '135+ Currencies',
    description:
      'Pay international creators in local currency via ACH, SEPA, Faster Payments, or instant debit.',
  },
  {
    icon: ReceiptText,
    title: 'Automated W-9 & 1099s',
    description:
      'Tax forms are collected during onboarding and consolidated into one-click year-end filings.',
  },
];

export default function PayoutsPage() {
  const {
    joinedProfile,
    ledgerEntries,
    payoutMethods,
    releaseEscrowEntry,
    setDefaultPayoutMethod,
  } = useCollabs();
  const isBrandUser = joinedProfile?.role === 'brand';
  const isCreatorUser = joinedProfile?.role === 'creator';
  const [connectOpen, setConnectOpen] = useState(false);
  const [filter, setFilter] = useState<'all' | 'released' | 'locked'>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const monthlyPaidTotal = useMemo(
    () =>
      ledgerEntries
        .filter((entry) => entry.status === 'released')
        .reduce((sum, entry) => sum + entry.amount, 0),
    [ledgerEntries]
  );

  const filteredEntries = useMemo(() => {
    if (filter === 'all') return ledgerEntries;
    return ledgerEntries.filter((entry) => entry.status === filter);
  }, [ledgerEntries, filter]);

  return (
    <div className="pt-14 sm:pt-20 pb-20">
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
                Escrow &amp; Payouts
              </span>
            </StaggerItem>
            <StaggerItem y={20}>
              <h1 className="font-display text-[clamp(2.6rem,5vw,4.75rem)] font-semibold leading-[1.04] tracking-[-0.04em] text-ink headline-balance">
                Escrow-backed payouts in under two minutes
              </h1>
            </StaggerItem>
            <StaggerItem y={16}>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                {isBrandUser ? (
                  <Link
                    href="/hire-creators"
                    className="bg-ink text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-ink/90 btn-press whitespace-nowrap"
                  >
                    Launch campaign brief
                  </Link>
                ) : (
                  <Link
                    href="/connect-payout"
                    className="bg-ink text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-ink/90 btn-press whitespace-nowrap"
                  >
                    Connect payout method
                  </Link>
                )}
                <Link
                  href="/collab-flow"
                  className="border border-hairline bg-card text-ink px-6 py-3 rounded-full text-sm font-medium hover:bg-panel btn-press whitespace-nowrap"
                >
                  Active collab flow
                </Link>
              </div>
            </StaggerItem>
          </div>

          <StaggerItem y={18} className="lg:col-span-4 lg:col-start-9 lg:pt-10">
            <p className="text-lg leading-[1.6] tracking-[-0.01em] text-ink-muted">
              No net-60 invoices or awkward follow-ups. Brands fund campaign milestones upfront, and
              Collabs releases earnings the moment deliverables are approved.
            </p>
          </StaggerItem>
        </StaggerGroup>
      </section>

      {/* Escrow Ledger Preview */}
      <section className="max-w-[1280px] mx-auto px-6 sm:px-8 mb-20 sm:mb-28">
        <Reveal scale={0.988} y={20}>
        <div className="bg-panel rounded-3xl p-6 sm:p-10 lg:p-12 border border-hairline">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
            <div>
              <div className="text-xs font-medium text-ink-muted mb-1">
                {isBrandUser ? 'Brand Campaign Funding Ledger' : 'Creator Payout Ledger'}
              </div>
              <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
                Recent Milestone Releases
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="bg-card px-4 py-2 rounded-full border border-hairline text-sm font-tabular font-semibold text-ink">
                {formatCurrency(monthlyPaidTotal, true)} Paid This Month
              </div>
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-5 border-b border-hairline">
            <div className="flex items-center gap-1 p-1 bg-card rounded-full border border-hairline">
              {(
                [
                  { id: 'all', label: 'All Milestones' },
                  { id: 'released', label: 'Released' },
                  { id: 'locked', label: 'Escrow Locked' },
                ] as const
              ).map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={`relative px-4 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap ${
                      active ? 'text-white' : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="payouts-filter-pill"
                        transition={SPRING_SNAPPY}
                        className="absolute inset-0 rounded-full bg-ink shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="text-xs text-ink-muted font-tabular">
              {filteredEntries.length} ledger {filteredEntries.length === 1 ? 'entry' : 'entries'}
            </div>
          </div>

          {/* Ledger Rows */}
          <div className="flex flex-col gap-3.5">
            {filteredEntries.map((entry) => {
              const isExpanded = expandedId === entry.id;
              return (
                <div
                  key={entry.id}
                  className="bg-card rounded-2xl border border-hairline overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : entry.id)}
                    aria-expanded={isExpanded}
                    className="w-full p-5 flex flex-wrap justify-between items-center gap-4 text-left hover:bg-canvas/50 transition-colors"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      {entry.status === 'released' ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                      ) : (
                        <Lock className="w-5 h-5 text-amber-700 shrink-0" />
                      )}
                      <div className="min-w-0">
                        <div className="font-semibold text-sm text-ink truncate">
                          {entry.campaignTitle}
                        </div>
                        <div className="text-xs text-ink-muted mt-0.5">
                          {entry.milestoneLabel} · {entry.releaseMeta}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-5 shrink-0">
                      <span
                        className={`text-xs font-semibold ${
                          entry.status === 'released' ? 'text-emerald-700' : 'text-amber-700'
                        }`}
                      >
                        {entry.method}
                      </span>
                      <span className="font-tabular font-bold text-sm text-ink">
                        {formatCurrency(entry.amount, true)}
                      </span>
                    </div>
                  </button>

                  <AnimatedCollapse open={isExpanded}>
                    <div className="px-5 pb-5 pt-3 border-t border-hairline bg-canvas/40 flex flex-wrap items-center justify-between gap-4 text-xs text-ink-muted">
                      <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
                        <span>
                          Reference:{' '}
                          <span className="font-tabular text-ink font-medium">
                            {entry.referenceId}
                          </span>
                        </span>
                        <span>
                          Date: <span className="text-ink font-medium">{entry.date}</span>
                        </span>
                        <span>
                          Fee: <span className="font-tabular text-ink font-medium">$0.00 (0%)</span>
                        </span>
                      </div>
                      {entry.status === 'locked' && !isCreatorUser && (
                        <button
                          type="button"
                          onClick={() => releaseEscrowEntry(entry.id)}
                          className="px-4 py-2 rounded-full bg-ink text-white text-xs font-medium hover:bg-ink/90 btn-press whitespace-nowrap"
                        >
                          Approve &amp; release funds
                        </button>
                      )}
                      {entry.status === 'locked' && isCreatorUser && (
                        <span className="text-xs font-medium text-amber-800">
                          Awaiting brand approval
                        </span>
                      )}
                    </div>
                  </AnimatedCollapse>
                </div>
              );
            })}
          </div>

          {/* Connected Payout Methods Strip (creator receiving rails) */}
          {!isBrandUser && (
          <div className="mt-8 pt-6 border-t border-hairline flex flex-col gap-3">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-semibold text-ink">Connected payout rails</span>
              <button
                type="button"
                onClick={() => setConnectOpen(true)}
                className="text-xs font-medium text-ink hover:underline underline-offset-4 whitespace-nowrap"
              >
                Add another rail
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {payoutMethods.map((method) => (
                <div
                  key={method.id}
                  className="bg-card rounded-xl px-4 py-3.5 border border-hairline flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <CreditCard className="w-4 h-4 text-ink-muted shrink-0" />
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-ink truncate">
                        {method.institution} · •••• {method.lastFour}
                      </div>
                      <div className="text-xs text-ink-muted">
                        {method.type} · {method.currency}
                      </div>
                    </div>
                  </div>
                  {method.isDefault ? (
                    <span className="text-xs font-semibold text-emerald-700 shrink-0">Default</span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setDefaultPayoutMethod(method.id)}
                      className="text-xs text-ink-muted hover:text-ink underline underline-offset-2 shrink-0"
                    >
                      Set default
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
          )}
        </div>
        </Reveal>
      </section>

      {/* 3 Trust Pillars */}
      <section className="max-w-[1280px] mx-auto px-6 sm:px-8">
        <StaggerGroup stagger={0.08} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TRUST_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <StaggerItem key={pillar.title}>
                <div className="bg-card rounded-2xl p-8 border border-hairline flex flex-col gap-3 h-full group card-hover-lift">
                  <Icon
                    className="w-5 h-5 text-ink transition-transform duration-300 group-hover:scale-110"
                    strokeWidth={1.75}
                  />
                  <h3 className="font-display text-[20px] font-semibold tracking-tight text-ink">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed">{pillar.description}</p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </section>

      <ConnectPayoutModal open={connectOpen} onClose={() => setConnectOpen(false)} />
    </div>
  );
}
