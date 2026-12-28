'use client';

import { useState } from 'react';
import { CreatorProfile, formatCurrency } from '@/lib/collabs-data';
import { useCollabs } from './CollabsProvider';
import { ModalShell } from './ModalShell';

interface SendBriefModalProps {
  creator: CreatorProfile | null;
  onClose: () => void;
}

function SendBriefForm({ creator, onClose }: { creator: CreatorProfile; onClose: () => void }) {
  const { sendCreatorBrief, joinedProfile } = useCollabs();
  const [campaignName, setCampaignName] = useState(
    joinedProfile?.role === 'brand'
      ? `${joinedProfile.handleOrCompany} Q2 Launch`
      : 'Spring Hydration Launch'
  );
  const [deliverable, setDeliverable] = useState(creator.deliverableSummary);
  const [budget, setBudget] = useState(String(creator.startingRate));
  const [targetDate, setTargetDate] = useState('2026-05-15');
  const [notes, setNotes] = useState(
    'Share draft concept for approval before filming. Escrow releases automatically once final post is live.'
  );
  const [error, setError] = useState('');

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const parsedBudget = Number(budget);
    if (
      !campaignName.trim() ||
      !deliverable.trim() ||
      !Number.isFinite(parsedBudget) ||
      parsedBudget <= 0
    ) {
      setError('Please enter a campaign title, deliverables, and valid budget.');
      return;
    }
    sendCreatorBrief({
      creatorId: creator.id,
      creatorName: creator.name,
      campaignName: campaignName.trim(),
      deliverable: deliverable.trim(),
      budget: parsedBudget,
      targetDate,
      notes: notes.trim(),
    });
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="send-campaign" className="text-xs font-medium text-ink">
          Campaign name
        </label>
        <input
          id="send-campaign"
          type="text"
          value={campaignName}
          onChange={(e) => setCampaignName(e.target.value)}
          className="w-full rounded-xl border border-hairline bg-canvas px-4 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="send-deliverable" className="text-xs font-medium text-ink">
            Deliverables
          </label>
          <input
            id="send-deliverable"
            type="text"
            value={deliverable}
            onChange={(e) => setDeliverable(e.target.value)}
            className="w-full rounded-xl border border-hairline bg-canvas px-4 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="send-budget" className="text-xs font-medium text-ink">
            Escrow milestone (USD)
          </label>
          <input
            id="send-budget"
            type="number"
            min={200}
            step={50}
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="w-full rounded-xl border border-hairline bg-canvas px-4 py-2.5 text-sm font-tabular text-ink focus:border-ink focus:outline-none"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="send-date" className="text-xs font-medium text-ink">
          Target publish date
        </label>
        <input
          id="send-date"
          type="date"
          value={targetDate}
          onChange={(e) => setTargetDate(e.target.value)}
          className="w-full rounded-xl border border-hairline bg-canvas px-4 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="send-notes" className="text-xs font-medium text-ink">
          Brief notes &amp; licensing
        </label>
        <textarea
          id="send-notes"
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="w-full rounded-xl border border-hairline bg-canvas px-4 py-2.5 text-sm text-ink focus:border-ink focus:outline-none resize-none"
        />
      </div>

      <p className="text-xs text-ink-muted bg-panel border border-hairline rounded-2xl px-4 py-3">
        Sending this brief locks a preview milestone of{' '}
        <span className="font-tabular font-semibold text-ink">
          {formatCurrency(Number(budget) || 0)}
        </span>{' '}
        inside the Payouts escrow ledger.
      </p>

      {error && (
        <p className="text-xs text-red-700 font-medium" role="alert">
          {error}
        </p>
      )}

      <div className="flex items-center justify-end gap-3 pt-1">
        <button
          type="button"
          onClick={onClose}
          className="px-5 py-2.5 rounded-full border border-hairline text-sm font-medium text-ink hover:bg-panel transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-6 py-2.5 rounded-full bg-ink text-white text-sm font-medium hover:bg-ink/90 transition-colors"
        >
          Send &amp; fund brief
        </button>
      </div>
    </form>
  );
}

export function SendBriefModal({ creator, onClose }: SendBriefModalProps) {
  return (
    <ModalShell
      open={Boolean(creator)}
      onClose={onClose}
      title={creator ? `Send brief to ${creator.name}` : 'Send Brief'}
      subtitle={
        creator
          ? `${creator.niche} · ${creator.followers} followers · ${creator.engagementRate} eng. rate`
          : undefined
      }
    >
      {creator && <SendBriefForm key={creator.id} creator={creator} onClose={onClose} />}
    </ModalShell>
  );
}
