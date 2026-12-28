'use client';

import { useState } from 'react';
import { NicheCategory } from '@/lib/collabs-data';
import { useCollabs } from './CollabsProvider';
import { ModalShell } from './ModalShell';

interface LaunchCampaignModalProps {
  open: boolean;
  onClose: () => void;
}

export function LaunchCampaignModal({ open, onClose }: LaunchCampaignModalProps) {
  const { addCampaignBrief } = useCollabs();
  const [brand, setBrand] = useState('');
  const [title, setTitle] = useState('');
  const [niche, setNiche] = useState<Exclude<NicheCategory, 'All Niches'>>('Skincare & Beauty');
  const [deliverables, setDeliverables] = useState('2 TikToks + 30d Usage');
  const [budget, setBudget] = useState('3000');
  const [spotsTotal, setSpotsTotal] = useState('10');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const parsedBudget = Number(budget);
    const parsedSpots = Number(spotsTotal);
    if (!brand.trim() || !title.trim() || !description.trim() || !Number.isFinite(parsedBudget) || parsedBudget <= 0) {
      setError('Complete the brand name, campaign title, budget, and brief summary.');
      return;
    }
    addCampaignBrief({
      brand: brand.trim(),
      title: title.trim(),
      niche,
      deliverables: deliverables.trim() || '1 Reel + 30d Usage',
      budget: parsedBudget,
      spotsTotal: Math.max(1, Math.round(parsedSpots || 10)),
      description: description.trim(),
      timeline: 'Draft due within 14 days',
      usageRights: '30-day organic + optional whitelisting',
    });
    setBrand('');
    setTitle('');
    setDescription('');
    setError('');
    onClose();
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="Launch a campaign"
      subtitle="Publish a pre-funded brief directly to the Collabs Marketplace."
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="launch-brand" className="text-xs font-medium text-ink">
              Brand name
            </label>
            <input
              id="launch-brand"
              type="text"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              placeholder="Solstice Skincare"
              className="w-full rounded-xl border border-hairline bg-canvas px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-ink focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="launch-niche" className="text-xs font-medium text-ink">
              Category
            </label>
            <select
              id="launch-niche"
              value={niche}
              onChange={(e) => setNiche(e.target.value as Exclude<NicheCategory, 'All Niches'>)}
              className="w-full rounded-xl border border-hairline bg-canvas px-4 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
            >
              <option value="Skincare & Beauty">Skincare &amp; Beauty</option>
              <option value="Tech & SaaS">Tech &amp; SaaS</option>
              <option value="Fitness & Wellness">Fitness &amp; Wellness</option>
              <option value="Food & Lifestyle">Food &amp; Lifestyle</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="launch-title" className="text-xs font-medium text-ink">
            Campaign title
          </label>
          <input
            id="launch-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Summer SPF Mist Launch"
            className="w-full rounded-xl border border-hairline bg-canvas px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-ink focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="sm:col-span-1 flex flex-col gap-1.5">
            <label htmlFor="launch-budget" className="text-xs font-medium text-ink">
              Per-creator rate
            </label>
            <input
              id="launch-budget"
              type="number"
              min={250}
              step={50}
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="w-full rounded-xl border border-hairline bg-canvas px-4 py-2.5 text-sm font-tabular text-ink focus:border-ink focus:outline-none"
            />
          </div>
          <div className="sm:col-span-1 flex flex-col gap-1.5">
            <label htmlFor="launch-spots" className="text-xs font-medium text-ink">
              Creator spots
            </label>
            <input
              id="launch-spots"
              type="number"
              min={1}
              max={100}
              value={spotsTotal}
              onChange={(e) => setSpotsTotal(e.target.value)}
              className="w-full rounded-xl border border-hairline bg-canvas px-4 py-2.5 text-sm font-tabular text-ink focus:border-ink focus:outline-none"
            />
          </div>
          <div className="sm:col-span-1 flex flex-col gap-1.5">
            <label htmlFor="launch-deliverables" className="text-xs font-medium text-ink">
              Deliverables
            </label>
            <input
              id="launch-deliverables"
              type="text"
              value={deliverables}
              onChange={(e) => setDeliverables(e.target.value)}
              className="w-full rounded-xl border border-hairline bg-canvas px-4 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="launch-desc" className="text-xs font-medium text-ink">
            Brief summary
          </label>
          <textarea
            id="launch-desc"
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe the story angle, ideal audience, and product hook."
            className="w-full rounded-xl border border-hairline bg-canvas px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-ink focus:outline-none resize-none"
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
            Publish brief
          </button>
        </div>
      </form>
    </ModalShell>
  );
}
