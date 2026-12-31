'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Flag } from 'lucide-react';
import type {
  AdminVerificationKind,
  AdminVerificationRecord,
} from '@/lib/mock-data';
import { SafeImage } from '@/components/SafeImage';
import { SearchFilterBar } from '@/components/ui/search-filter-bar';
import { AdminStatusDot } from './AdminPrimitives';
import { cn } from '@/lib/utils';

type VerifFilter = 'all' | AdminVerificationKind;

interface AdminVerificationsViewProps {
  records: AdminVerificationRecord[];
  initialSelectedId?: string;
  onApprove: (id: string, note: string) => void;
  onRequestReupload: (id: string, note: string) => void;
}

export function AdminVerificationsView({
  records,
  initialSelectedId,
  onApprove,
  onRequestReupload,
}: AdminVerificationsViewProps) {
  const [filter, setFilter] = useState<VerifFilter>('all');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>(
    initialSelectedId ?? records[0]?.id ?? ''
  );
  const [note, setNote] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return records.filter((item) => {
      const matchesFilter = filter === 'all' || item.kind === filter;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.handle.toLowerCase().includes(q) ||
        item.evidenceSummary.toLowerCase().includes(q);
      return matchesFilter && matchesQuery;
    });
  }, [records, filter, query]);

  const activeItem =
    filtered.find((item) => item.id === selectedId) ??
    filtered[0] ??
    records[0] ??
    null;

  const creatorCount = records.filter((r) => r.kind === 'creator').length;
  const brandCount = records.filter((r) => r.kind === 'brand').length;
  const flaggedCount = records.filter((r) => r.kind === 'flagged').length;

  return (
    <div className="flex-1 px-5 sm:px-8 py-6 grid grid-cols-1 xl:grid-cols-12 gap-6">
      {/* Left Queue List (5 cols) */}
      <section className="xl:col-span-5 space-y-4">
        <SearchFilterBar<VerifFilter>
          variant="compact"
          layoutIdPrefix="admin-verif-filter"
          query={query}
          onQueryChange={setQuery}
          searchPlaceholder="Filter queue by name or handle..."
          searchAriaLabel="Search verification queue"
          primaryFilters={[
            { id: 'all', label: 'All', count: records.length },
            { id: 'creator', label: 'Creators', count: creatorCount },
            { id: 'brand', label: 'Brands', count: brandCount },
            { id: 'flagged', label: 'Flagged', count: flaggedCount },
          ]}
          primaryValue={filter}
          onPrimaryChange={setFilter}
          primaryAriaLabel="Filter verification type"
        />

        <div className="space-y-2.5">
          {filtered.map((item) => {
            const active = activeItem?.id === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSelectedId(item.id);
                  setNote('');
                  setToast(null);
                }}
                className={cn(
                  'w-full text-left bg-card rounded-2xl p-4 space-y-2 transition-colors cursor-pointer',
                  active
                    ? 'border-2 border-ink'
                    : 'border border-hairline hover:border-ink/50'
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    {item.kind === 'flagged' ? (
                      <span className="w-9 h-9 rounded-full bg-amber-50 border border-amber-200 text-amber-800 flex items-center justify-center shrink-0">
                        <Flag className="w-4 h-4" />
                      </span>
                    ) : (
                      <div className="relative w-9 h-9 rounded-full overflow-hidden border border-hairline bg-panel shrink-0">
                        <SafeImage
                          src={item.avatar ?? '/images/creator-maya-lin.jpg'}
                          alt={item.name}
                          fill
                          sizes="36px"
                          className="object-cover object-top"
                          fallbackLabel={item.initials}
                        />
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="font-semibold text-ink text-sm truncate">{item.name}</p>
                      <p className="font-tabular text-[11px] text-ink-muted truncate">
                        {item.handle} · {item.metricLine}
                      </p>
                    </div>
                  </div>
                  <span
                    className={cn(
                      'px-2.5 py-0.5 rounded-full text-[11px] font-medium whitespace-nowrap shrink-0',
                      item.status === 'verified'
                        ? 'bg-emerald-50 border border-emerald-200 text-emerald-800'
                        : 'bg-amber-50 border border-amber-200 text-amber-900'
                    )}
                  >
                    {item.status === 'verified' ? 'Verified' : item.typeLabel}
                  </span>
                </div>
                <p className="text-xs text-ink-muted">
                  {item.evidenceSummary} · {item.submittedAgo}
                </p>
              </button>
            );
          })}

          {filtered.length === 0 && (
            <div className="bg-card border border-hairline rounded-2xl p-8 text-center text-sm text-ink-muted">
              No queued items match this filter.
            </div>
          )}
        </div>
      </section>

      {/* Right Inspection Dossier (7 cols) */}
      <section className="xl:col-span-7 bg-card border border-hairline rounded-2xl p-6 space-y-6 h-fit">
        {activeItem ? (
          <>
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-hairline pb-5">
              <div className="flex items-center gap-3.5 min-w-0">
                {activeItem.kind === 'flagged' ? (
                  <span className="w-12 h-12 rounded-full bg-amber-50 border border-amber-200 text-amber-800 flex items-center justify-center shrink-0">
                    <Flag className="w-5 h-5" />
                  </span>
                ) : (
                  <div className="relative w-12 h-12 rounded-full overflow-hidden border border-hairline bg-panel shrink-0">
                    <SafeImage
                      src={activeItem.avatar ?? '/images/creator-maya-lin.jpg'}
                      alt={activeItem.name}
                      fill
                      sizes="48px"
                      className="object-cover object-top"
                      fallbackLabel={activeItem.initials}
                    />
                  </div>
                )}
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-lg font-semibold text-ink">{activeItem.name}</h2>
                    <span className="px-2.5 py-0.5 rounded-full bg-panel text-ink text-[11px] font-medium">
                      {activeItem.typeLabel}
                    </span>
                    {activeItem.status === 'verified' && (
                      <AdminStatusDot label="Verified" tone="emerald" />
                    )}
                    {activeItem.status === 'reupload_requested' && (
                      <AdminStatusDot label="Re-upload Requested" tone="amber" />
                    )}
                  </div>
                  <p className="font-tabular text-xs text-ink-muted mt-0.5">
                    {activeItem.handle} · {activeItem.location}
                  </p>
                </div>
              </div>
              <Link
                href="/profile?edit=1"
                className="px-3.5 py-1.5 rounded-full border border-hairline hover:border-ink text-xs font-medium text-ink transition-colors whitespace-nowrap"
              >
                Edit Profile Fields
              </Link>
            </div>

            {/* Automated Checks Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                {
                  label: 'Identity / EIN',
                  title: activeItem.checkDocTitle,
                  sub: activeItem.checkDocSub,
                  accent: 'text-emerald-700',
                },
                {
                  label: 'Social / Domain',
                  title: activeItem.checkSocialTitle,
                  sub: activeItem.checkSocialSub,
                  accent: 'text-ink-muted',
                },
                {
                  label: 'Stripe Connect',
                  title: activeItem.checkStripeTitle,
                  sub: activeItem.checkStripeSub,
                  accent: 'text-ink-muted',
                },
              ].map((check) => (
                <div key={check.label} className="rounded-xl bg-panel p-3.5 space-y-1">
                  <div className="flex items-center justify-between text-xs text-ink-muted">
                    <span>{check.label}</span>
                    <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                  </div>
                  <p className="font-semibold text-ink text-[13px]">{check.title}</p>
                  <p className={cn('font-tabular text-[11px]', check.accent)}>
                    {check.sub}
                  </p>
                </div>
              ))}
            </div>

            {/* Evidence Preview */}
            <div className="space-y-2.5">
              <h3 className="text-[13px] font-semibold text-ink">
                Submitted Evidence &amp; Notes
              </h3>
              <div className="rounded-xl border border-hairline bg-white p-4 space-y-2 text-[13px]">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-medium text-ink">
                    Document Packet {activeItem.documentId}
                  </span>
                  <span className="font-mono text-[11px] text-ink-muted">
                    SHA-256 verified
                  </span>
                </div>
                <p className="text-ink-muted leading-relaxed">
                  {activeItem.evidencePacket}
                </p>
              </div>
            </div>

            {/* Decision Form */}
            <div className="space-y-3 pt-2 border-t border-hairline">
              <label
                htmlFor="verif-reviewer-note"
                className="block text-[13px] font-medium text-ink"
              >
                Reviewer Note / Rejection Reason (sent to user if rejected)
              </label>
              <textarea
                id="verif-reviewer-note"
                rows={2}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Optional internal audit note or reason for requesting re-upload..."
                className="w-full rounded-xl border border-hairline bg-white px-3.5 py-2.5 text-[13px] text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
              />

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="font-mono text-xs font-medium text-emerald-700">
                  {toast ?? ''}
                </span>
                <div className="flex items-center gap-2.5 ml-auto">
                  <button
                    type="button"
                    onClick={() => {
                      onRequestReupload(activeItem.id, note);
                      setToast('✓ Re-upload request sent to user');
                    }}
                    className="px-4 py-2 rounded-full border border-hairline bg-white hover:border-ink text-[13px] font-medium text-ink transition-colors cursor-pointer"
                  >
                    Request Re-upload
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onApprove(activeItem.id, note);
                      setToast('✓ Approved & verified in audit log');
                    }}
                    className="px-5 py-2 rounded-full bg-ink hover:bg-zinc-800 text-white text-[13px] font-medium transition-colors btn-press cursor-pointer"
                  >
                    Approve &amp; Verify
                  </button>
                </div>
              </div>
            </div>
          </>
        ) : (
          <p className="text-sm text-ink-muted">Select an item to inspect.</p>
        )}
      </section>
    </div>
  );
}
