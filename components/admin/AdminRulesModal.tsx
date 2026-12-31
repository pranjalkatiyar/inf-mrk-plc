'use client';

import { useState } from 'react';
import { ModalShell } from '@/components/ModalShell';
import type { AdminPlatformRules } from '@/lib/mock-data';

interface AdminRulesModalProps {
  open: boolean;
  onClose: () => void;
  rules: AdminPlatformRules;
  onSaveRules: (next: AdminPlatformRules) => void;
}

function AdminRulesForm({
  initialRules,
  onSaveRules,
}: {
  initialRules: AdminPlatformRules;
  onSaveRules: (next: AdminPlatformRules) => void;
}) {
  const [draft, setDraft] = useState<AdminPlatformRules>(initialRules);
  const [saved, setSaved] = useState(false);

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    onSaveRules(draft);
    setSaved(true);
  }

  return (
    <form onSubmit={handleSave} className="space-y-4 text-[13px]">
      <div className="flex items-center justify-between gap-3">
        <label htmlFor="modal-rule-creator" className="text-ink-muted">
          Creator Payout Fee
        </label>
        <input
          id="modal-rule-creator"
          type="text"
          value={draft.creatorFee}
          onChange={(e) => {
            setDraft((prev) => ({ ...prev, creatorFee: e.target.value }));
            setSaved(false);
          }}
          className="font-mono w-24 text-right rounded-lg border border-hairline bg-card px-3 py-1.5 font-medium text-ink focus:border-ink focus:outline-none"
        />
      </div>
      <div className="flex items-center justify-between gap-3">
        <label htmlFor="modal-rule-brand" className="text-ink-muted">
          Brand Escrow Fee
        </label>
        <input
          id="modal-rule-brand"
          type="text"
          value={draft.brandFee}
          onChange={(e) => {
            setDraft((prev) => ({ ...prev, brandFee: e.target.value }));
            setSaved(false);
          }}
          className="font-mono w-24 text-right rounded-lg border border-hairline bg-card px-3 py-1.5 font-medium text-ink focus:border-ink focus:outline-none"
        />
      </div>
      <div className="flex items-center justify-between gap-3">
        <label htmlFor="modal-rule-window" className="text-ink-muted">
          Auto-Approval Window
        </label>
        <input
          id="modal-rule-window"
          type="text"
          value={draft.autoApprovalWindow}
          onChange={(e) => {
            setDraft((prev) => ({ ...prev, autoApprovalWindow: e.target.value }));
            setSaved(false);
          }}
          className="font-mono w-24 text-right rounded-lg border border-hairline bg-card px-3 py-1.5 font-medium text-ink focus:border-ink focus:outline-none"
        />
      </div>
      <div className="flex items-center justify-between gap-3">
        <label htmlFor="modal-rule-min" className="text-ink-muted">
          Minimum Escrow Hold
        </label>
        <input
          id="modal-rule-min"
          type="text"
          value={draft.minEscrowHold}
          onChange={(e) => {
            setDraft((prev) => ({ ...prev, minEscrowHold: e.target.value }));
            setSaved(false);
          }}
          className="font-mono w-24 text-right rounded-lg border border-hairline bg-card px-3 py-1.5 font-medium text-ink focus:border-ink focus:outline-none"
        />
      </div>

      <div className="flex items-center justify-between gap-3 pt-3 border-t border-hairline">
        <span className="font-mono text-xs font-medium text-emerald-700">
          {saved ? '✓ Rules saved' : ''}
        </span>
        <button
          type="submit"
          className="ml-auto px-5 py-2 rounded-full bg-ink hover:bg-zinc-800 text-white text-xs font-semibold transition-colors btn-press cursor-pointer"
        >
          Save Rules
        </button>
      </div>
    </form>
  );
}

export function AdminRulesModal({
  open,
  onClose,
  rules,
  onSaveRules,
}: AdminRulesModalProps) {
  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="Platform Fee & Escrow Rules"
      subtitle="Applies globally to new collaborations & payouts"
      maxWidthClass="max-w-md"
    >
      {open && (
        <AdminRulesForm
          key={`${rules.creatorFee}|${rules.brandFee}|${rules.autoApprovalWindow}|${rules.minEscrowHold}`}
          initialRules={rules}
          onSaveRules={onSaveRules}
        />
      )}
    </ModalShell>
  );
}
