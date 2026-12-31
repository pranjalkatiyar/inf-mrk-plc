'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  Download,
  ExternalLink,
  Gavel,
  Handshake,
  Landmark,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import type {
  AdminDisputeRecord,
  AdminLedgerRecord,
  AdminSectionId,
  AdminUserRecord,
  AdminVerificationRecord,
} from '@/lib/mock-data';
import { formatCurrency } from '@/lib/collabs-data';
import { SafeImage } from '@/components/SafeImage';
import { SearchFilterBar } from '@/components/ui/search-filter-bar';
import { AdminKpiCard, AdminStatusDot } from './AdminPrimitives';
import type { AdminDetailTarget } from './AdminEntityDetailModal';
import { cn } from '@/lib/utils';

type OverviewTab = 'verifications' | 'disputes' | 'users' | 'ledger';

interface AdminOverviewViewProps {
  verifications: AdminVerificationRecord[];
  disputes: AdminDisputeRecord[];
  users: AdminUserRecord[];
  ledger: AdminLedgerRecord[];
  pendingVerifCount: number;
  openDisputeCount: number;
  heldDisputeAmount: number;
  onNavigateSection: (section: AdminSectionId, focusId?: string) => void;
  onInspectEntity: (target: AdminDetailTarget) => void;
  onApproveVerification: (id: string) => void;
  onRejectVerification: (id: string) => void;
  onBulkApproveVerifications: (ids: string[]) => void;
  onResolveDispute: (id: string, action: 'resolved' | 'refunded' | 'extended') => void;
  onToggleUserStatus: (id: string, nextStatus: 'verified' | 'suspended' | 'flagged') => void;
  onExportCsv: () => void;
}

export function AdminOverviewView({
  verifications,
  disputes,
  users,
  ledger,
  pendingVerifCount,
  openDisputeCount,
  heldDisputeAmount,
  onNavigateSection,
  onInspectEntity,
  onApproveVerification,
  onRejectVerification,
  onBulkApproveVerifications,
  onResolveDispute,
  onToggleUserStatus,
  onExportCsv,
}: AdminOverviewViewProps) {
  const [activeTab, setActiveTab] = useState<OverviewTab>('verifications');
  const [query, setQuery] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>(['ver-verve']);

  const q = query.trim().toLowerCase();

  const filteredVerifications = useMemo(
    () =>
      verifications.filter(
        (v) =>
          !q ||
          v.name.toLowerCase().includes(q) ||
          v.handle.toLowerCase().includes(q) ||
          v.typeLabel.toLowerCase().includes(q) ||
          v.evidenceSummary.toLowerCase().includes(q)
      ),
    [verifications, q]
  );

  const filteredDisputes = useMemo(
    () =>
      disputes.filter(
        (d) =>
          !q ||
          d.caseCode.toLowerCase().includes(q) ||
          d.title.toLowerCase().includes(q) ||
          d.summary.toLowerCase().includes(q)
      ),
    [disputes, q]
  );

  const filteredUsers = useMemo(
    () =>
      users.filter(
        (u) =>
          !q ||
          u.name.toLowerCase().includes(q) ||
          u.handle.toLowerCase().includes(q) ||
          u.roleSummary.toLowerCase().includes(q)
      ),
    [users, q]
  );

  const filteredLedger = useMemo(
    () =>
      ledger.filter(
        (tx) =>
          !q ||
          tx.title.toLowerCase().includes(q) ||
          tx.txCode.toLowerCase().includes(q) ||
          tx.counterparty.toLowerCase().includes(q)
      ),
    [ledger, q]
  );

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allPendingIds = filteredVerifications
    .filter((item) => item.status === 'pending')
    .map((item) => item.id);
  const allChecked =
    allPendingIds.length > 0 && allPendingIds.every((id) => selectedIds.includes(id));

  const toggleSelectAll = () => {
    if (allChecked) {
      setSelectedIds([]);
    } else {
      setSelectedIds(allPendingIds);
    }
  };

  const pendingCreators = verifications.filter(
    (v) => v.status === 'pending' && v.kind === 'creator'
  ).length;
  const pendingBrands = verifications.filter(
    (v) => v.status === 'pending' && v.kind === 'brand'
  ).length;

  return (
    <div className="flex-1 px-5 sm:px-8 pb-14 space-y-7">
      {/* 4-Card KPI Row */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <AdminKpiCard
          icon={Wallet}
          iconTone="emerald"
          value="$184,200"
          badge="+12.4%"
          badgeTone="emerald"
          label="30d Escrow Volume"
          onClick={() => onNavigateSection('ledger')}
        />
        <AdminKpiCard
          icon={ShieldCheck}
          iconTone="amber"
          value={pendingVerifCount}
          badge={`${pendingCreators} creators · ${pendingBrands} brands`}
          badgeTone="muted"
          label="Pending Verifications"
          onClick={() => onNavigateSection('verifications')}
        />
        <AdminKpiCard
          icon={Gavel}
          iconTone="neutral"
          value={openDisputeCount}
          badge={`${formatCurrency(heldDisputeAmount)} held`}
          badgeTone="amber"
          label="Open Escrow Disputes"
          onClick={() => onNavigateSection('disputes')}
        />
        <AdminKpiCard
          icon={Handshake}
          iconTone="neutral"
          value={42}
          badge="Across 18 brands"
          badgeTone="muted"
          label="Active Collabs"
        />
      </section>

      {/* Reusable Search & Tab Filter Bar */}
      <section className="space-y-4">
        <SearchFilterBar<OverviewTab>
          variant="compact"
          layoutIdPrefix="admin-overview-queue"
          query={query}
          onQueryChange={setQuery}
          searchPlaceholder="Search by name, handle, case ID, or transaction..."
          searchAriaLabel="Search admin queue"
          primaryFilters={[
            { id: 'verifications', label: 'Verifications', count: verifications.length },
            { id: 'disputes', label: 'Disputes', count: disputes.length },
            { id: 'users', label: 'Users & Reviews', count: users.length },
            { id: 'ledger', label: 'Escrow Ledger', count: ledger.length },
          ]}
          primaryValue={activeTab}
          onPrimaryChange={setActiveTab}
          primaryAriaLabel="Admin queue tabs"
          hasActiveFilters={Boolean(query.trim())}
          onResetFilters={() => setQuery('')}
        />

        {/* Secondary Toolbar Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-1 text-[13px] font-medium text-ink">
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigateSection('verifications')}
              className="inline-flex items-center gap-1.5 text-ink-muted hover:text-ink transition-colors cursor-pointer"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Full Verification Queue</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('disputes')}
              className="inline-flex items-center gap-1.5 text-ink-muted hover:text-ink transition-colors cursor-pointer"
            >
              <Gavel className="w-4 h-4" />
              <span>Mediation Room</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('ledger')}
              className="inline-flex items-center gap-1.5 text-ink-muted hover:text-ink transition-colors cursor-pointer"
            >
              <Landmark className="w-4 h-4" />
              <span>Ledger &amp; Rules</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {activeTab === 'verifications' && (
              <button
                type="button"
                onClick={() => {
                  onBulkApproveVerifications(selectedIds);
                  setSelectedIds([]);
                }}
                disabled={selectedIds.length === 0}
                className="inline-flex items-center gap-1.5 hover:opacity-70 disabled:opacity-40 transition-opacity cursor-pointer disabled:cursor-not-allowed"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>
                  Approve selected{selectedIds.length > 0 ? ` (${selectedIds.length})` : ''}
                </span>
              </button>
            )}
            <button
              type="button"
              onClick={onExportCsv}
              className="inline-flex items-center gap-1.5 hover:opacity-70 transition-opacity cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Export log</span>
            </button>
          </div>
        </div>

        {/* TAB 1: VERIFICATIONS TABLE */}
        {activeTab === 'verifications' && (
          <div className="bg-card border border-hairline rounded-2xl overflow-x-auto">
            <table className="w-full text-left border-collapse text-[13px] min-w-[780px]">
              <thead>
                <tr className="border-b border-hairline text-xs font-medium text-ink-muted">
                  <th className="py-3.5 pl-5 pr-3 w-10">
                    <input
                      type="checkbox"
                      checked={allChecked}
                      onChange={toggleSelectAll}
                      aria-label="Select all pending verifications"
                      className="rounded border-hairline text-ink focus:ring-ink"
                    />
                  </th>
                  <th className="py-3.5 px-3">Entity</th>
                  <th className="py-3.5 px-3">Handle / Domain</th>
                  <th className="py-3.5 px-3">Reach / EIN</th>
                  <th className="py-3.5 px-3">Type</th>
                  <th className="py-3.5 px-3">Status</th>
                  <th className="py-3.5 px-3">Submitted Evidence</th>
                  <th className="py-3.5 pr-5 pl-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {filteredVerifications.map((item) => {
                  const checked = selectedIds.includes(item.id);
                  return (
                    <tr
                      key={item.id}
                      onClick={() => onInspectEntity({ kind: 'verification', record: item })}
                      className={cn(
                        'transition-colors cursor-pointer group',
                        checked ? 'bg-panel/70' : 'hover:bg-panel/45'
                      )}
                    >
                      <td
                        className="py-3.5 pl-5 pr-3"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleSelect(item.id)}
                          aria-label={`Select ${item.name}`}
                          className="rounded border-hairline text-ink focus:ring-ink"
                        />
                      </td>
                      <td className="py-3.5 px-3">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onInspectEntity({ kind: 'verification', record: item });
                          }}
                          className="flex items-center gap-2.5 text-left cursor-pointer focus:outline-none focus-visible:underline"
                        >
                          <div className="relative w-7 h-7 rounded-full overflow-hidden border border-hairline bg-panel shrink-0 flex items-center justify-center text-[10px] font-semibold text-ink">
                            {item.avatar ? (
                              <SafeImage
                                src={item.avatar}
                                alt={item.name}
                                fill
                                sizes="28px"
                                className="object-cover object-top"
                                fallbackLabel={item.initials}
                              />
                            ) : (
                              <span>{item.initials}</span>
                            )}
                          </div>
                          <span className="font-semibold text-ink whitespace-nowrap group-hover:underline">
                            {item.name}
                          </span>
                        </button>
                      </td>
                      <td className="py-3.5 px-3 font-tabular text-xs text-ink-muted whitespace-nowrap">
                        {item.handle}
                      </td>
                      <td className="py-3.5 px-3 font-semibold text-ink font-tabular whitespace-nowrap">
                        {item.metricLine}
                      </td>
                      <td className="py-3.5 px-3 text-ink-muted whitespace-nowrap">
                        {item.typeLabel}
                      </td>
                      <td className="py-3.5 px-3">
                        {item.status === 'verified' ? (
                          <AdminStatusDot label="Verified" tone="emerald" />
                        ) : item.status === 'reupload_requested' ? (
                          <AdminStatusDot label="Re-upload Sent" tone="muted" />
                        ) : (
                          <AdminStatusDot label="Pending" tone="amber" />
                        )}
                      </td>
                      <td className="py-3.5 px-3 text-ink-muted">{item.evidenceSummary}</td>
                      <td
                        className="py-3.5 pr-5 pl-3 text-right space-x-2 whitespace-nowrap"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {item.status === 'verified' ? (
                          <Link
                            href="/profile?edit=1"
                            className="inline-block px-3 py-1 rounded-lg border border-hairline bg-card hover:border-ink text-xs font-medium text-ink transition-colors"
                          >
                            Edit
                          </Link>
                        ) : (
                          <>
                            <button
                              type="button"
                              onClick={() => onApproveVerification(item.id)}
                              className="px-3 py-1 rounded-lg bg-ink hover:bg-zinc-800 text-white text-xs font-medium transition-colors cursor-pointer"
                            >
                              Approve
                            </button>
                            <button
                              type="button"
                              onClick={() => onRejectVerification(item.id)}
                              className="px-2.5 py-1 rounded-lg border border-hairline bg-card hover:border-ink text-xs font-medium text-ink-muted hover:text-ink transition-colors cursor-pointer"
                            >
                              {item.status === 'reupload_requested' ? 'Sent' : 'Reject'}
                            </button>
                          </>
                        )}
                      </td>
                    </tr>
                  );
                })}
                {filteredVerifications.length === 0 && (
                  <tr>
                    <td colSpan={8} className="py-8 text-center text-sm text-ink-muted">
                      No verification records match your search.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* TAB 2: DISPUTES TABLE */}
        {activeTab === 'disputes' && (
          <div className="bg-card border border-hairline rounded-2xl overflow-x-auto">
            <table className="w-full text-left border-collapse text-[13px] min-w-[740px]">
              <thead>
                <tr className="border-b border-hairline text-xs font-medium text-ink-muted">
                  <th className="py-3.5 pl-5 pr-3">Case ID</th>
                  <th className="py-3.5 px-3">Parties</th>
                  <th className="py-3.5 px-3">Escrow Held</th>
                  <th className="py-3.5 px-3">Status</th>
                  <th className="py-3.5 px-3">Dispute Summary</th>
                  <th className="py-3.5 pr-5 pl-3 text-right">Mediation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {filteredDisputes.map((d) => (
                  <tr
                    key={d.id}
                    onClick={() => onInspectEntity({ kind: 'dispute', record: d })}
                    className="hover:bg-panel/45 transition-colors cursor-pointer group"
                  >
                    <td className="py-3.5 pl-5 pr-3 font-tabular text-xs font-semibold text-ink">
                      {d.caseCode}
                    </td>
                    <td className="py-3.5 px-3 font-semibold text-ink">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onInspectEntity({ kind: 'dispute', record: d });
                        }}
                        className="text-left group-hover:underline cursor-pointer focus:outline-none focus-visible:underline"
                      >
                        {d.title}
                      </button>
                    </td>
                    <td className="py-3.5 px-3 font-tabular font-semibold text-ink">
                      {formatCurrency(d.amount)}
                    </td>
                    <td className="py-3.5 px-3">
                      {d.status === 'resolved' ? (
                        <AdminStatusDot label="Released" tone="emerald" />
                      ) : d.status === 'refunded' ? (
                        <AdminStatusDot label="Refunded" tone="muted" />
                      ) : d.status === 'extended' ? (
                        <AdminStatusDot label="Extended 48h" tone="ink" />
                      ) : (
                        <AdminStatusDot label="Escrow Locked" tone="amber" />
                      )}
                    </td>
                    <td className="py-3.5 px-3 text-ink-muted">{d.summary}</td>
                    <td
                      className="py-3.5 pr-5 pl-3 text-right space-x-2 whitespace-nowrap"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {d.status === 'open' || d.status === 'extended' ? (
                        <>
                          <button
                            type="button"
                            onClick={() => onResolveDispute(d.id, 'resolved')}
                            className="px-3 py-1 rounded-lg bg-ink hover:bg-zinc-800 text-white text-xs font-medium cursor-pointer"
                          >
                            Release Creator
                          </button>
                          <button
                            type="button"
                            onClick={() => onResolveDispute(d.id, 'refunded')}
                            className="px-2.5 py-1 rounded-lg border border-hairline bg-card hover:border-ink text-xs font-medium text-ink cursor-pointer"
                          >
                            Refund Brand
                          </button>
                        </>
                      ) : (
                        <span className="text-xs font-mono text-emerald-700">Resolved ✓</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* TAB 3: USERS & REVIEWS TABLE */}
        {activeTab === 'users' && (
          <div className="bg-card border border-hairline rounded-2xl overflow-x-auto">
            <table className="w-full text-left border-collapse text-[13px] min-w-[600px]">
              <thead>
                <tr className="border-b border-hairline text-xs font-medium text-ink-muted">
                  <th className="py-3.5 pl-5 pr-3">Account / Entity</th>
                  <th className="py-3.5 px-3">Role &amp; Rating</th>
                  <th className="py-3.5 px-3">Status</th>
                  <th className="py-3.5 pr-5 pl-3 text-right">Governance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {filteredUsers.map((user) => (
                  <tr
                    key={user.id}
                    onClick={() => onInspectEntity({ kind: 'user', record: user })}
                    className="hover:bg-panel/45 transition-colors cursor-pointer group"
                  >
                    <td className="py-3.5 pl-5 pr-3 font-semibold text-ink">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onInspectEntity({ kind: 'user', record: user });
                        }}
                        className="text-left group-hover:underline cursor-pointer focus:outline-none focus-visible:underline"
                      >
                        {user.name}{' '}
                        <span className="font-tabular font-normal text-xs text-ink-muted">
                          {user.handle}
                        </span>
                      </button>
                    </td>
                    <td className="py-3.5 px-3 text-ink-muted">{user.roleSummary}</td>
                    <td className="py-3.5 px-3">
                      {user.status === 'verified' ? (
                        <AdminStatusDot label="Verified" tone="emerald" />
                      ) : user.status === 'suspended' ? (
                        <AdminStatusDot label="Suspended" tone="rose" />
                      ) : (
                        <AdminStatusDot label="Flagged" tone="amber" />
                      )}
                    </td>
                    <td
                      className="py-3.5 pr-5 pl-3 text-right space-x-3 whitespace-nowrap"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {user.isModeration ? (
                        <>
                          <button
                            type="button"
                            onClick={() => onToggleUserStatus(user.id, 'verified')}
                            className="font-medium text-ink hover:underline cursor-pointer"
                          >
                            Keep
                          </button>
                          <button
                            type="button"
                            onClick={() => onToggleUserStatus(user.id, 'suspended')}
                            className="font-medium text-ink-muted hover:text-ink cursor-pointer"
                          >
                            Remove
                          </button>
                        </>
                      ) : (
                        <>
                          <Link
                            href="/profile?edit=1"
                            className="font-medium text-ink hover:underline"
                          >
                            Edit
                          </Link>
                          <button
                            type="button"
                            onClick={() =>
                              onToggleUserStatus(
                                user.id,
                                user.status === 'suspended' ? 'verified' : 'suspended'
                              )
                            }
                            className="font-medium text-ink-muted hover:text-ink cursor-pointer"
                          >
                            {user.status === 'suspended' ? 'Restore' : 'Suspend'}
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* TAB 4: ESCROW LEDGER TABLE */}
        {activeTab === 'ledger' && (
          <div className="bg-card border border-hairline rounded-2xl overflow-x-auto">
            <table className="w-full text-left border-collapse text-[13px] min-w-[680px]">
              <thead>
                <tr className="border-b border-hairline text-xs font-medium text-ink-muted">
                  <th className="py-3.5 pl-5 pr-3">Transaction</th>
                  <th className="py-3.5 px-3">Counterparty</th>
                  <th className="py-3.5 px-3">Amount</th>
                  <th className="py-3.5 px-3">Status</th>
                  <th className="py-3.5 pr-5 pl-3 text-right">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {filteredLedger.map((tx) => (
                  <tr
                    key={tx.id}
                    onClick={() => onInspectEntity({ kind: 'ledger', record: tx })}
                    className="hover:bg-panel/45 transition-colors cursor-pointer group"
                  >
                    <td className="py-3.5 pl-5 pr-3 font-semibold text-ink">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onInspectEntity({ kind: 'ledger', record: tx });
                        }}
                        className="text-left group-hover:underline cursor-pointer focus:outline-none focus-visible:underline"
                      >
                        {tx.title}{' '}
                        <span className="font-tabular text-xs font-normal text-ink-muted">
                          {tx.txCode}
                        </span>
                      </button>
                    </td>
                    <td className="py-3.5 px-3 text-ink-muted">{tx.counterparty}</td>
                    <td className="py-3.5 px-3 font-tabular font-semibold text-ink">
                      {formatCurrency(tx.gross)}
                    </td>
                    <td className="py-3.5 px-3">
                      {tx.status === 'paid' ? (
                        <AdminStatusDot label="Paid" tone="emerald" />
                      ) : tx.status === 'disputed' ? (
                        <AdminStatusDot label="Disputed" tone="amber" />
                      ) : tx.status === 'refunded' ? (
                        <AdminStatusDot label="Refunded" tone="muted" />
                      ) : (
                        <AdminStatusDot label="Locked" tone="ink" />
                      )}
                    </td>
                    <td className="py-3.5 pr-5 pl-3 text-right font-tabular text-xs text-ink-muted">
                      {tx.date}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
