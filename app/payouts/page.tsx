'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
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
    ledgerEntries,
    payoutMethods,
    releaseEscrowEntry,
    setDefaultPayoutMethod,
  } = useCollabs();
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <span className="text-xs font-semibold tracking-[0.08em] text-ink-muted">
              Escrow &amp; Payouts
            </span>
            <h1 className="font-display text-[clamp(2.6rem,5vw,4.75rem)] font-semibold leading-[1.04] tracking-[-0.04em] text-ink headline-balance">
              Escrow-backed payouts in under two minutes
            </h1>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/connect-payout"
                className="bg-ink text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-ink/90 transition-colors whitespace-nowrap"
              >
                Connect payout method
              </Link>
              <Link
                href="/collab-flow"
                className="border border-hairline bg-card text-ink px-6 py-3 rounded-full text-sm font-medium hover:bg-panel transition-colors whitespace-nowrap"
              >
                Active collab flow
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 lg:col-start-9 lg:pt-10">
            <p className="text-lg leading-[1.6] tracking-[-0.01em] text-ink-muted">
              No net-60 invoices or awkward follow-ups. Brands fund campaign milestones upfront, and
              Collabs releases earnings the moment deliverables are approved.
            </p>
          </div>
        </div>
      </section>

      {/* Escrow Ledger Preview */}
      <section className="max-w-[1280px] mx-auto px-6 sm:px-8 mb-20 sm:mb-28">
        <div className="bg-panel rounded-3xl p-6 sm:p-10 lg:p-12 border border-hairline">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
            <div>
              <div className="text-xs font-medium text-ink-muted mb-1">Creator Payout Ledger</div>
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
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap ${
                    filter === tab.id ? 'bg-ink text-white' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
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

                  {isExpanded && (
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
                      {entry.status === 'locked' && (
                        <button
                          type="button"
                          onClick={() => releaseEscrowEntry(entry.id)}
                          className="px-4 py-2 rounded-full bg-ink text-white text-xs font-medium hover:bg-ink/90 transition-colors whitespace-nowrap"
                        >
                          Approve &amp; release funds
                        </button>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Connected Payout Methods Strip */}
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
        </div>
      </section>

      {/* 3 Trust Pillars */}
      <section className="max-w-[1280px] mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TRUST_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="bg-card rounded-2xl p-8 border border-hairline flex flex-col gap-3"
              >
                <Icon className="w-5 h-5 text-ink" strokeWidth={1.75} />
                <h3 className="font-display text-[20px] font-semibold tracking-tight text-ink">
                  {pillar.title}
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed">{pillar.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      <ConnectPayoutModal open={connectOpen} onClose={() => setConnectOpen(false)} />
    </div>
  );
}
