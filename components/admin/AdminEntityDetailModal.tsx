'use client';

import Link from 'next/link';
import { ArrowUpRight, CheckCircle2, Flag, Gavel, Landmark, User } from 'lucide-react';
import type {
  AdminDisputeRecord,
  AdminLedgerRecord,
  AdminSectionId,
  AdminUserRecord,
  AdminVerificationRecord,
} from '@/lib/mock-data';
import { formatCurrency } from '@/lib/collabs-data';
import { ModalShell } from '@/components/ModalShell';
import { SafeImage } from '@/components/SafeImage';
import { AdminStatusDot } from './AdminPrimitives';
import { cn } from '@/lib/utils';

export type AdminDetailTarget =
  | { kind: 'verification'; record: AdminVerificationRecord }
  | { kind: 'dispute'; record: AdminDisputeRecord }
  | { kind: 'user'; record: AdminUserRecord }
  | { kind: 'ledger'; record: AdminLedgerRecord };

interface AdminEntityDetailModalProps {
  target: AdminDetailTarget | null;
  onClose: () => void;
  brandFeeLabel?: string;
  onNavigateSection?: (section: AdminSectionId, focusId?: string) => void;
  onApproveVerification?: (id: string) => void;
  onRejectVerification?: (id: string) => void;
  onResolveDispute?: (id: string, action: 'resolved' | 'refunded' | 'extended') => void;
  onToggleUserStatus?: (id: string, nextStatus: 'verified' | 'suspended' | 'flagged') => void;
  onFindDisputeByCode?: (caseCode: string) => AdminDisputeRecord | undefined;
}

export function AdminEntityDetailModal({
  target,
  onClose,
  brandFeeLabel = '5%',
  onNavigateSection,
  onApproveVerification,
  onRejectVerification,
  onResolveDispute,
  onToggleUserStatus,
  onFindDisputeByCode,
}: AdminEntityDetailModalProps) {
  if (!target) {
    return (
      <ModalShell open={false} onClose={onClose} title="Details">
        {null}
      </ModalShell>
    );
  }

  const title =
    target.kind === 'verification'
      ? target.record.name
      : target.kind === 'dispute'
        ? target.record.title
        : target.kind === 'user'
          ? target.record.name
          : target.record.title;

  const subtitle =
    target.kind === 'verification'
      ? `${target.record.handle} · ${target.record.location}`
      : target.kind === 'dispute'
        ? `${target.record.caseCode} · ${target.record.lockedAge}`
        : target.kind === 'user'
          ? `${target.record.handle} · ${target.record.roleSummary}`
          : `${target.record.txCode} · ${target.record.date}`;

  return (
    <ModalShell
      open
      onClose={onClose}
      title={title}
      subtitle={subtitle}
      maxWidthClass="max-w-xl"
    >
      {target.kind === 'verification' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              {target.record.kind === 'flagged' ? (
                <span className="w-11 h-11 rounded-full bg-amber-50 border border-amber-200 text-amber-800 flex items-center justify-center shrink-0">
                  <Flag className="w-5 h-5" />
                </span>
              ) : (
                <div className="relative w-11 h-11 rounded-full overflow-hidden border border-hairline bg-panel shrink-0">
                  <SafeImage
                    src={target.record.avatar ?? '/images/creator-maya-lin.jpg'}
                    alt={target.record.name}
                    fill
                    sizes="44px"
                    className="object-cover object-top"
                    fallbackLabel={target.record.initials}
                  />
                </div>
              )}
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-panel border border-hairline text-[11px] font-medium text-ink">
                    {target.record.typeLabel}
                  </span>
                  <span className="font-tabular text-xs text-ink-muted">
                    {target.record.metricLine}
                  </span>
                </div>
                <p className="text-xs text-ink-muted mt-0.5">
                  Packet {target.record.documentId} · Submitted {target.record.submittedAgo}
                </p>
              </div>
            </div>

            {target.record.status === 'verified' ? (
              <AdminStatusDot label="Verified" tone="emerald" />
            ) : target.record.status === 'reupload_requested' ? (
              <AdminStatusDot label="Re-upload Sent" tone="muted" />
            ) : (
              <AdminStatusDot label="Pending" tone="amber" />
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {[
              {
                label: 'Identity / EIN',
                title: target.record.checkDocTitle,
                sub: target.record.checkDocSub,
              },
              {
                label: 'Social / Domain',
                title: target.record.checkSocialTitle,
                sub: target.record.checkSocialSub,
              },
              {
                label: 'Stripe Connect',
                title: target.record.checkStripeTitle,
                sub: target.record.checkStripeSub,
              },
            ].map((check) => (
              <div key={check.label} className="rounded-xl bg-panel p-3 space-y-1">
                <div className="flex items-center justify-between text-[11px] text-ink-muted">
                  <span>{check.label}</span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                </div>
                <p className="font-semibold text-ink text-xs">{check.title}</p>
                <p className="font-tabular text-[11px] text-ink-muted">{check.sub}</p>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-hairline bg-white p-4 space-y-1.5 text-[13px]">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-ink">Evidence Summary</span>
              <span className="font-mono text-[11px] text-ink-muted">SHA-256 verified</span>
            </div>
            <p className="text-ink-muted leading-relaxed">{target.record.evidencePacket}</p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2 border-t border-hairline">
            {onNavigateSection && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigateSection('verifications', target.record.id);
                }}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted hover:text-ink transition-colors cursor-pointer"
              >
                <span>Open in Full Queue</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            )}
            <div className="flex flex-wrap items-center gap-2 ml-auto">
              {target.record.status === 'verified' ? (
                <Link
                  href="/profile?edit=1"
                  onClick={onClose}
                  className="px-4 py-2 rounded-full border border-hairline bg-card hover:border-ink text-xs font-semibold text-ink transition-colors"
                >
                  Edit Profile Fields
                </Link>
              ) : (
                <>
                  {onRejectVerification && (
                    <button
                      type="button"
                      onClick={() => {
                        onRejectVerification(target.record.id);
                        onClose();
                      }}
                      className="px-4 py-2 rounded-full border border-hairline bg-card hover:border-ink text-xs font-semibold text-ink transition-colors cursor-pointer"
                    >
                      Request Re-upload
                    </button>
                  )}
                  {onApproveVerification && (
                    <button
                      type="button"
                      onClick={() => {
                        onApproveVerification(target.record.id);
                        onClose();
                      }}
                      className="px-4 py-2 rounded-full bg-ink hover:bg-zinc-800 text-white text-xs font-semibold transition-colors btn-press cursor-pointer"
                    >
                      Approve &amp; Verify
                    </button>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {target.kind === 'dispute' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-panel p-4">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-9 h-9 rounded-full bg-amber-50 border border-amber-200 text-amber-800 flex items-center justify-center shrink-0">
                <Gavel className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <p className="text-xs text-ink-muted truncate">
                  {target.record.packageSubtitle}
                </p>
                <div className="mt-1">
                  {target.record.status === 'resolved' ? (
                    <AdminStatusDot label="Released" tone="emerald" />
                  ) : target.record.status === 'refunded' ? (
                    <AdminStatusDot label="Refunded" tone="muted" />
                  ) : target.record.status === 'extended' ? (
                    <AdminStatusDot label="Extended 48h" tone="ink" />
                  ) : (
                    <AdminStatusDot label="Escrow Locked" tone="amber" />
                  )}
                </div>
              </div>
            </div>
            <div className="text-right shrink-0">
              <span className="text-[11px] font-mono uppercase text-ink-muted block">
                Escrow Held
              </span>
              <span className="text-xl font-semibold text-ink font-tabular">
                {formatCurrency(target.record.amount)}.00
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-xl border border-hairline bg-white p-3.5 space-y-1.5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-ink">Creator Claim</span>
                <span className="font-mono text-[11px] text-emerald-700">
                  {target.record.creatorStatusLabel}
                </span>
              </div>
              <p className="text-xs text-ink-muted leading-relaxed">
                &ldquo;{target.record.creatorClaim}&rdquo;
              </p>
            </div>
            <div className="rounded-xl border border-hairline bg-white p-3.5 space-y-1.5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-ink">Brand Claim</span>
                <span className="font-mono text-[11px] text-amber-800">
                  {target.record.brandStatusLabel}
                </span>
              </div>
              <p className="text-xs text-ink-muted leading-relaxed">
                &ldquo;{target.record.brandClaim}&rdquo;
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2 border-t border-hairline">
            {onNavigateSection && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigateSection('disputes', target.record.id);
                }}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted hover:text-ink transition-colors cursor-pointer"
              >
                <span>Open in Mediation Room</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            )}
            <div className="flex flex-wrap items-center gap-2 ml-auto">
              {(target.record.status === 'open' || target.record.status === 'extended') &&
                onResolveDispute && (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        onResolveDispute(target.record.id, 'refunded');
                        onClose();
                      }}
                      className="px-3.5 py-2 rounded-full border border-hairline bg-card hover:border-ink text-xs font-semibold text-ink transition-colors cursor-pointer"
                    >
                      Refund Brand
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onResolveDispute(target.record.id, 'resolved');
                        onClose();
                      }}
                      className="px-4 py-2 rounded-full bg-ink hover:bg-zinc-800 text-white text-xs font-semibold transition-colors btn-press cursor-pointer"
                    >
                      Release Creator
                    </button>
                  </>
                )}
            </div>
          </div>
        </div>
      )}

      {target.kind === 'user' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-panel p-4">
            <div className="flex items-center gap-3 min-w-0">
              <span
                className={cn(
                  'w-10 h-10 rounded-full border flex items-center justify-center shrink-0',
                  target.record.isModeration
                    ? 'bg-amber-50 border-amber-200 text-amber-800'
                    : 'bg-card border-hairline text-ink'
                )}
              >
                {target.record.isModeration ? (
                  <Flag className="w-4 h-4" />
                ) : (
                  <User className="w-4 h-4" />
                )}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-ink truncate">
                  {target.record.name}
                </p>
                <p className="text-xs font-tabular text-ink-muted truncate">
                  {target.record.handle} · {target.record.roleSummary}
                </p>
              </div>
            </div>

            {target.record.status === 'verified' ? (
              <AdminStatusDot label="Verified" tone="emerald" />
            ) : target.record.status === 'suspended' ? (
              <AdminStatusDot
                label={target.record.isModeration ? 'Removed' : 'Suspended'}
                tone="rose"
              />
            ) : (
              <AdminStatusDot label="Flagged" tone="amber" />
            )}
          </div>

          <div className="rounded-xl border border-hairline bg-white p-4 space-y-2 text-[13px] text-ink-muted leading-relaxed">
            <p className="font-semibold text-ink text-xs">
              {target.record.isModeration ? 'Moderation Summary' : 'Account Governance Summary'}
            </p>
            <p>
              {target.record.isModeration
                ? 'This review was flagged for manual moderation. Keeping the review retains it on the public profile; removing it hides it and recalculates the average rating.'
                : 'Verified marketplace account with active payout/escrow history and zero unresolved compliance flags. Changes apply immediately to directory visibility.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-hairline">
            {target.record.isModeration ? (
              <>
                {onToggleUserStatus && (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        onToggleUserStatus(target.record.id, 'suspended');
                        onClose();
                      }}
                      className="px-4 py-2 rounded-full border border-hairline bg-card hover:border-ink text-xs font-semibold text-ink transition-colors cursor-pointer"
                    >
                      Remove Review
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onToggleUserStatus(target.record.id, 'verified');
                        onClose();
                      }}
                      className="px-4 py-2 rounded-full bg-ink hover:bg-zinc-800 text-white text-xs font-semibold transition-colors btn-press cursor-pointer"
                    >
                      Keep Review
                    </button>
                  </>
                )}
              </>
            ) : (
              <>
                <Link
                  href="/profile?edit=1"
                  onClick={onClose}
                  className="px-4 py-2 rounded-full border border-hairline bg-card hover:border-ink text-xs font-semibold text-ink transition-colors"
                >
                  Edit Profile
                </Link>
                {onToggleUserStatus && (
                  <button
                    type="button"
                    onClick={() => {
                      onToggleUserStatus(
                        target.record.id,
                        target.record.status === 'suspended' ? 'verified' : 'suspended'
                      );
                      onClose();
                    }}
                    className="px-4 py-2 rounded-full bg-ink hover:bg-zinc-800 text-white text-xs font-semibold transition-colors btn-press cursor-pointer"
                  >
                    {target.record.status === 'suspended' ? 'Restore Account' : 'Suspend Account'}
                  </button>
                )}
              </>
            )}
          </div>
        </div>
      )}

      {target.kind === 'ledger' && (() => {
        const netAmount = Math.max(0, target.record.gross - target.record.fee);
        const matchCode = target.record.title.match(/#CLB-\d+/)?.[0];
        const linkedDispute =
          matchCode && onFindDisputeByCode ? onFindDisputeByCode(matchCode) : undefined;

        return (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-panel p-4">
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-10 h-10 rounded-full bg-card border border-hairline text-ink flex items-center justify-center shrink-0">
                  <Landmark className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-ink truncate">
                    {target.record.counterparty}
                  </p>
                  <p className="text-xs font-tabular text-ink-muted">
                    {target.record.txCode} · Recorded {target.record.date}
                  </p>
                </div>
              </div>
              {target.record.status === 'paid' ? (
                <AdminStatusDot label="Paid" tone="emerald" />
              ) : target.record.status === 'disputed' ? (
                <AdminStatusDot label="Disputed" tone="amber" />
              ) : target.record.status === 'refunded' ? (
                <AdminStatusDot label="Refunded" tone="muted" />
              ) : (
                <AdminStatusDot label="Locked" tone="ink" />
              )}
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              <div className="rounded-xl border border-hairline bg-white p-3">
                <span className="text-[11px] text-ink-muted block">Gross Amount</span>
                <strong className="font-tabular text-sm text-ink">
                  {formatCurrency(target.record.gross)}.00
                </strong>
              </div>
              <div className="rounded-xl border border-hairline bg-white p-3">
                <span className="text-[11px] text-ink-muted block">
                  Platform Fee ({brandFeeLabel})
                </span>
                <strong className="font-tabular text-sm text-ink">
                  ${target.record.fee.toFixed(2)}
                </strong>
              </div>
              <div className="rounded-xl border border-hairline bg-white p-3">
                <span className="text-[11px] text-ink-muted block">Net Settlement</span>
                <strong className="font-tabular text-sm text-emerald-700">
                  ${netAmount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </strong>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2 border-t border-hairline">
              {linkedDispute && onNavigateSection ? (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onNavigateSection('disputes', linkedDispute.id);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted hover:text-ink transition-colors cursor-pointer"
                >
                  <span>Open Linked Dispute ({linkedDispute.caseCode})</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              ) : onNavigateSection ? (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onNavigateSection('ledger');
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted hover:text-ink transition-colors cursor-pointer"
                >
                  <span>Open Full Ledger</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <span />
              )}
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-full bg-ink hover:bg-zinc-800 text-white text-xs font-semibold transition-colors btn-press cursor-pointer ml-auto"
              >
                Done
              </button>
            </div>
          </div>
        );
      })()}
    </ModalShell>
  );
}
