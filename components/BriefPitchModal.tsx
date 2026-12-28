'use client';

import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { BrandBrief, formatCurrency } from '@/lib/collabs-data';
import { useCollabs } from './CollabsProvider';
import { ModalShell } from './ModalShell';

interface BriefPitchModalProps {
  brief: BrandBrief | null;
  onClose: () => void;
}

function BriefPitchForm({ brief, onClose }: { brief: BrandBrief; onClose: () => void }) {
  const { submitPitch, joinedProfile, pitches } = useCollabs();
  const existing = pitches.find((p) => p.briefId === brief.id);

  const [handle, setHandle] = useState(
    existing?.creatorHandle ||
      (joinedProfile?.role === 'creator' ? joinedProfile.handleOrCompany : '@mayalin')
  );
  const [rate, setRate] = useState(String(existing?.proposedRate ?? brief.budget));
  const [turnaround, setTurnaround] = useState(existing?.turnaroundDays || '7–10 days');
  const [note, setNote] = useState(
    existing?.note ||
      `Excited to pitch for ${brief.brand}. I can produce authentic vertical video matched to your brief deliverables and share a rough cut for review ahead of launch.`
  );
  const [error, setError] = useState('');

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const parsedRate = Number(rate);
    if (!handle.trim() || !Number.isFinite(parsedRate) || parsedRate <= 0 || !note.trim()) {
      setError('Enter your handle, a valid rate, and a short concept note.');
      return;
    }
    submitPitch({
      briefId: brief.id,
      briefTitle: `${brief.brand} — ${brief.title}`,
      creatorHandle: handle.trim(),
      proposedRate: parsedRate,
      turnaroundDays: turnaround,
      note: note.trim(),
    });
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="bg-panel border border-hairline rounded-2xl p-4 flex items-start gap-3">
        <ShieldCheck className="w-4 h-4 text-emerald-700 mt-0.5 shrink-0" />
        <div className="text-xs text-ink-muted leading-relaxed">
          <span className="font-semibold text-ink">{brief.usageRights}.</span> {brief.timeline}.{' '}
          {brief.spotsFilled} of {brief.spotsTotal} creator spots filled.
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="pitch-handle" className="text-xs font-medium text-ink">
            Creator handle
          </label>
          <input
            id="pitch-handle"
            type="text"
            value={handle}
            onChange={(e) => setHandle(e.target.value)}
            className="w-full rounded-xl border border-hairline bg-canvas px-4 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="pitch-rate" className="text-xs font-medium text-ink">
            Proposed rate (USD)
          </label>
          <input
            id="pitch-rate"
            type="number"
            min={100}
            step={50}
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            className="w-full rounded-xl border border-hairline bg-canvas px-4 py-2.5 text-sm font-tabular text-ink focus:border-ink focus:outline-none"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="pitch-turnaround" className="text-xs font-medium text-ink">
          Draft turnaround
        </label>
        <select
          id="pitch-turnaround"
          value={turnaround}
          onChange={(e) => setTurnaround(e.target.value)}
          className="w-full rounded-xl border border-hairline bg-canvas px-4 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
        >
          <option value="3–5 days">3–5 days</option>
          <option value="7–10 days">7–10 days</option>
          <option value="10–14 days">10–14 days</option>
        </select>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="pitch-note" className="text-xs font-medium text-ink">
          Creative angle &amp; why you&apos;re a fit
        </label>
        <textarea
          id="pitch-note"
          rows={4}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="w-full rounded-xl border border-hairline bg-canvas px-4 py-2.5 text-sm text-ink focus:border-ink focus:outline-none resize-none"
        />
      </div>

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
          Submit pitch
        </button>
      </div>
    </form>
  );
}

export function BriefPitchModal({ brief, onClose }: BriefPitchModalProps) {
  return (
    <ModalShell
      open={Boolean(brief)}
      onClose={onClose}
      title={brief ? brief.title : 'Pitch Brief'}
      subtitle={
        brief
          ? `${brief.brand} · ${brief.deliverables} · ${formatCurrency(brief.budget)} escrow funded`
          : undefined
      }
    >
      {brief && <BriefPitchForm key={brief.id} brief={brief} onClose={onClose} />}
    </ModalShell>
  );
}
