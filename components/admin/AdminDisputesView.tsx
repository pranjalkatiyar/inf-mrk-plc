'use client';

import { useState } from 'react';
import type { AdminDisputeRecord } from '@/lib/mock-data';
import { formatCurrency } from '@/lib/collabs-data';
import { AdminStatusDot } from './AdminPrimitives';
import { cn } from '@/lib/utils';

interface AdminDisputesViewProps {
  disputes: AdminDisputeRecord[];
  initialSelectedId?: string;
  onResolve: (id: string, action: 'resolved' | 'refunded' | 'extended', creatorPct: number) => void;
}

export function AdminDisputesView({
  disputes,
  initialSelectedId,
  onResolve,
}: AdminDisputesViewProps) {
  const [selectedId, setSelectedId] = useState<string>(
    initialSelectedId ?? disputes[0]?.id ?? ''
  );
  const [creatorPct, setCreatorPct] = useState(100);
  const [toast, setToast] = useState<string | null>(null);

  const activeCase = disputes.find((d) => d.id === selectedId) ?? disputes[0] ?? null;
  const openCount = disputes.filter((d) => d.status === 'open' || d.status === 'extended').length;

  const creatorAmount = activeCase ? Math.round((activeCase.amount * creatorPct) / 100) : 0;
  const brandAmount = activeCase ? activeCase.amount - creatorAmount : 0;

  return (
    <div className="flex-1 px-5 sm:px-8 py-6 grid grid-cols-1 xl:grid-cols-12 gap-6">
      {/* Left Case List (4 cols) */}
      <section className="xl:col-span-4 space-y-3">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-ink-muted font-mono">
          Active Cases ({openCount})
        </h2>

        {disputes.map((item) => {
          const active = activeCase?.id === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setSelectedId(item.id);
                setToast(null);
                setCreatorPct(100);
              }}
              className={cn(
                'w-full text-left bg-card rounded-2xl p-4 space-y-2 transition-colors cursor-pointer',
                active
                  ? 'border-2 border-ink'
                  : 'border border-hairline hover:border-ink/50'
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-ink">
                  {item.caseCode}
                </span>
                <span className="font-tabular text-[13px] font-semibold text-ink">
                  {formatCurrency(item.amount)}
                </span>
              </div>
              <p className="font-semibold text-ink text-sm">{item.title}</p>
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs text-ink-muted truncate">
                  {item.summary} · {item.lockedAge}
                </p>
                {item.status === 'resolved' && (
                  <AdminStatusDot label="Settled" tone="emerald" />
                )}
                {item.status === 'refunded' && (
                  <AdminStatusDot label="Refunded" tone="muted" />
                )}
                {item.status === 'extended' && (
                  <AdminStatusDot label="+48h" tone="ink" />
                )}
              </div>
            </button>
          );
        })}
      </section>

      {/* Right Mediation Workbench (8 cols) */}
      <section className="xl:col-span-8 bg-card border border-hairline rounded-2xl p-6 space-y-6 h-fit">
        {activeCase && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-xs font-semibold px-2.5 py-0.5 rounded-full bg-ink text-white">
                    {activeCase.caseCode}
                  </span>
                  <h2 className="text-lg font-semibold text-ink">{activeCase.title}</h2>
                </div>
                <p className="text-xs text-ink-muted mt-1">{activeCase.packageSubtitle}</p>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-[11px] font-mono uppercase text-ink-muted">
                  Escrow Locked
                </p>
                <p className="text-[22px] font-semibold text-ink font-tabular">
                  {formatCurrency(activeCase.amount)}.00
                </p>
              </div>
            </div>

            {/* Side-by-Side Claims */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-xl border border-hairline bg-white p-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-ink">Creator Claim</span>
                  <span className="font-mono text-[11px] text-emerald-700">
                    {activeCase.creatorStatusLabel}
                  </span>
                </div>
                <p className="text-[13px] text-ink-muted leading-relaxed">
                  &ldquo;{activeCase.creatorClaim}&rdquo;
                </p>
              </div>
              <div className="rounded-xl border border-hairline bg-white p-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-ink">Brand Claim</span>
                  <span className="font-mono text-[11px] text-amber-800">
                    {activeCase.brandStatusLabel}
                  </span>
                </div>
                <p className="text-[13px] text-ink-muted leading-relaxed">
                  &ldquo;{activeCase.brandClaim}&rdquo;
                </p>
              </div>
            </div>

            {/* Escrow Split Control */}
            <div className="rounded-xl bg-panel p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-ink">
                    Escrow Settlement Split
                  </h3>
                  <p className="text-xs text-ink-muted">
                    Adjust payout ratio or issue a 48h extension
                  </p>
                </div>
                <span className="font-mono text-xs sm:text-[13px] font-semibold text-ink">
                  {creatorPct}% Creator ({formatCurrency(creatorAmount)}) /{' '}
                  {100 - creatorPct}% Brand ({formatCurrency(brandAmount)})
                </span>
              </div>

              <input
                type="range"
                min={0}
                max={100}
                step={25}
                value={creatorPct}
                onChange={(e) => setCreatorPct(Number(e.target.value))}
                aria-label="Creator payout percentage"
                className="w-full accent-ink cursor-pointer"
              />

              <div className="flex items-center justify-between text-[11px] font-mono text-ink-muted">
                <span>0% (Full Refund)</span>
                <span>25%</span>
                <span>50% / 50%</span>
                <span>75%</span>
                <span>100% (Full Release)</span>
              </div>
            </div>

            {/* Resolution Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-hairline">
              <span className="font-mono text-xs font-medium text-emerald-700">
                {toast ?? ''}
              </span>
              <div className="flex flex-wrap items-center gap-2.5 ml-auto">
                <button
                  type="button"
                  onClick={() => {
                    onResolve(activeCase.id, 'extended', creatorPct);
                    setToast('✓ 48h mediation extension recorded');
                  }}
                  className="px-4 py-2 rounded-full border border-hairline bg-white hover:border-ink text-[13px] font-medium text-ink transition-colors cursor-pointer"
                >
                  Extend 48h
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCreatorPct(0);
                    onResolve(activeCase.id, 'refunded', 0);
                    setToast('✓ Full refund issued to brand');
                  }}
                  className="px-4 py-2 rounded-full border border-hairline bg-white hover:border-ink text-[13px] font-medium text-ink transition-colors cursor-pointer"
                >
                  Refund Brand
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onResolve(activeCase.id, 'resolved', creatorPct);
                    setToast(
                      `✓ Settlement recorded (${creatorPct}% creator / ${100 - creatorPct}% brand)`
                    );
                  }}
                  className="px-5 py-2 rounded-full bg-ink hover:bg-zinc-800 text-white text-[13px] font-medium transition-colors btn-press cursor-pointer"
                >
                  Execute Settlement
                </button>
              </div>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
