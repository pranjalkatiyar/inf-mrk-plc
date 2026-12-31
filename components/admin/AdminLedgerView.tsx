'use client';

import { useMemo, useState } from 'react';
import type {
  AdminLedgerRecord,
  AdminLedgerStatus,
  AdminPlatformRules,
} from '@/lib/mock-data';
import { formatCurrency } from '@/lib/collabs-data';
import { SearchFilterBar } from '@/components/ui/search-filter-bar';
import { AdminStatusDot } from './AdminPrimitives';

type LedgerFilter = 'all' | 'paid' | 'locked' | 'refunded';

interface AdminLedgerViewProps {
  ledger: AdminLedgerRecord[];
  rules: AdminPlatformRules;
  onSaveRules: (next: AdminPlatformRules) => void;
  onInspectTransaction?: (tx: AdminLedgerRecord) => void;
}

export function AdminLedgerView({
  ledger,
  rules,
  onSaveRules,
  onInspectTransaction,
}: AdminLedgerViewProps) {
  const [statusFilter, setStatusFilter] = useState<LedgerFilter>('all');
  const [query, setQuery] = useState('');
  const [draftRules, setDraftRules] = useState<AdminPlatformRules | null>(null);
  const [savedToast, setSavedToast] = useState(false);

  const effectiveRules = draftRules ?? rules;

  const filteredLedger = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ledger.filter((row) => {
      const matchesStatus =
        statusFilter === 'all' ||
        (statusFilter === 'locked'
          ? row.status === 'locked' || row.status === 'disputed'
          : row.status === statusFilter);
      const matchesQuery =
        !q ||
        row.title.toLowerCase().includes(q) ||
        row.txCode.toLowerCase().includes(q) ||
        row.counterparty.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [ledger, statusFilter, query]);

  const renderStatus = (status: AdminLedgerStatus) => {
    if (status === 'paid') return <AdminStatusDot label="Paid" tone="emerald" />;
    if (status === 'disputed') return <AdminStatusDot label="Disputed" tone="amber" />;
    if (status === 'refunded') return <AdminStatusDot label="Refunded" tone="muted" />;
    return <AdminStatusDot label="Locked" tone="ink" />;
  };

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    onSaveRules(effectiveRules);
    setDraftRules(null);
    setSavedToast(true);
  }

  return (
    <div className="flex-1 px-5 sm:px-8 py-6 grid grid-cols-1 xl:grid-cols-12 gap-6">
      {/* Ledger Table (8 cols) */}
      <section className="xl:col-span-8 space-y-4">
        <SearchFilterBar<LedgerFilter>
          variant="compact"
          layoutIdPrefix="admin-ledger-filter"
          query={query}
          onQueryChange={setQuery}
          searchPlaceholder="Search transaction ID, brand, or creator..."
          searchAriaLabel="Search escrow ledger"
          primaryFilters={[
            { id: 'all', label: 'All' },
            { id: 'paid', label: 'Paid' },
            { id: 'locked', label: 'Locked' },
            { id: 'refunded', label: 'Refunded' },
          ]}
          primaryValue={statusFilter}
          onPrimaryChange={setStatusFilter}
          primaryAriaLabel="Filter transactions by status"
          resultCountLabel="Platform Fee Revenue (30d): $9,210.00"
        />

        <div className="bg-card border border-hairline rounded-2xl overflow-x-auto">
          <table className="w-full text-left border-collapse text-[13px] min-w-[680px]">
            <thead>
              <tr className="border-b border-hairline text-xs font-medium text-ink-muted">
                <th className="py-3.5 pl-5 pr-3">Transaction / ID</th>
                <th className="py-3.5 px-3">Counterparty</th>
                <th className="py-3.5 px-3">Gross</th>
                <th className="py-3.5 px-3">Fee ({rules.brandFee})</th>
                <th className="py-3.5 px-3">Status</th>
                <th className="py-3.5 pr-5 pl-3 text-right">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {filteredLedger.map((tx) => (
                <tr
                  key={tx.id}
                  onClick={() => onInspectTransaction?.(tx)}
                  className={
                    onInspectTransaction
                      ? 'hover:bg-panel/45 transition-colors cursor-pointer group'
                      : 'hover:bg-panel/45 transition-colors'
                  }
                >
                  <td className="py-3.5 pl-5 pr-3 font-semibold text-ink">
                    {onInspectTransaction ? (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onInspectTransaction(tx);
                        }}
                        className="text-left group-hover:underline cursor-pointer focus:outline-none focus-visible:underline"
                      >
                        {tx.title}
                        <span className="block font-tabular text-[11px] font-normal text-ink-muted">
                          {tx.txCode}
                        </span>
                      </button>
                    ) : (
                      <>
                        {tx.title}
                        <span className="block font-tabular text-[11px] font-normal text-ink-muted">
                          {tx.txCode}
                        </span>
                      </>
                    )}
                  </td>
                  <td className="py-3.5 px-3 text-ink-muted">{tx.counterparty}</td>
                  <td className="py-3.5 px-3 font-tabular font-semibold text-ink">
                    {formatCurrency(tx.gross)}.00
                  </td>
                  <td className="py-3.5 px-3 font-tabular text-ink-muted">
                    ${tx.fee.toFixed(2)}
                  </td>
                  <td className="py-3.5 px-3">{renderStatus(tx.status)}</td>
                  <td className="py-3.5 pr-5 pl-3 text-right font-tabular text-xs text-ink-muted">
                    {tx.date}
                  </td>
                </tr>
              ))}
              {filteredLedger.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-sm text-ink-muted">
                    No transactions match this filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Governance Rules Form (4 cols) */}
      <section className="xl:col-span-4 bg-card border border-hairline rounded-2xl p-6 space-y-5 h-fit">
        <div className="border-b border-hairline pb-3.5">
          <h2 className="text-base font-semibold text-ink">
            Platform Fee &amp; Escrow Rules
          </h2>
          <p className="text-xs text-ink-muted mt-0.5">
            Applies globally to all new collabs &amp; Stripe Connect payouts
          </p>
        </div>

        <form onSubmit={handleSave} className="space-y-4 text-[13px]">
          <div className="flex items-center justify-between gap-3">
            <label htmlFor="ledger-creator-fee" className="text-ink-muted">
              Creator Payout Fee
            </label>
            <input
              id="ledger-creator-fee"
              type="text"
              value={effectiveRules.creatorFee}
              onChange={(e) => {
                setDraftRules({ ...effectiveRules, creatorFee: e.target.value });
                setSavedToast(false);
              }}
              className="font-mono w-24 text-right rounded-lg border border-hairline bg-white px-3 py-1.5 font-medium text-ink focus:border-ink focus:outline-none"
            />
          </div>
          <div className="flex items-center justify-between gap-3">
            <label htmlFor="ledger-brand-fee" className="text-ink-muted">
              Brand Escrow Fee
            </label>
            <input
              id="ledger-brand-fee"
              type="text"
              value={effectiveRules.brandFee}
              onChange={(e) => {
                setDraftRules({ ...effectiveRules, brandFee: e.target.value });
                setSavedToast(false);
              }}
              className="font-mono w-24 text-right rounded-lg border border-hairline bg-white px-3 py-1.5 font-medium text-ink focus:border-ink focus:outline-none"
            />
          </div>
          <div className="flex items-center justify-between gap-3">
            <label htmlFor="ledger-auto-window" className="text-ink-muted">
              Auto-Approval Window
            </label>
            <input
              id="ledger-auto-window"
              type="text"
              value={effectiveRules.autoApprovalWindow}
              onChange={(e) => {
                setDraftRules({ ...effectiveRules, autoApprovalWindow: e.target.value });
                setSavedToast(false);
              }}
              className="font-mono w-24 text-right rounded-lg border border-hairline bg-white px-3 py-1.5 font-medium text-ink focus:border-ink focus:outline-none"
            />
          </div>
          <div className="flex items-center justify-between gap-3">
            <label htmlFor="ledger-min-escrow" className="text-ink-muted">
              Minimum Escrow Hold
            </label>
            <input
              id="ledger-min-escrow"
              type="text"
              value={effectiveRules.minEscrowHold}
              onChange={(e) => {
                setDraftRules({ ...effectiveRules, minEscrowHold: e.target.value });
                setSavedToast(false);
              }}
              className="font-mono w-24 text-right rounded-lg border border-hairline bg-white px-3 py-1.5 font-medium text-ink focus:border-ink focus:outline-none"
            />
          </div>

          <div className="pt-3 border-t border-hairline flex items-center justify-between gap-3">
            <span className="font-mono text-xs font-medium text-emerald-700">
              {savedToast ? '✓ Rules updated' : ''}
            </span>
            <button
              type="submit"
              className="ml-auto px-5 py-2 rounded-full bg-ink hover:bg-zinc-800 text-white text-[13px] font-medium transition-colors btn-press cursor-pointer"
            >
              Save Rules
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
