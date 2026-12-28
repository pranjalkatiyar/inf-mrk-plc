'use client';

import { useState } from 'react';
import { formatCurrency } from '@/lib/collabs-data';
import { useCollabs } from './CollabsProvider';
import { ModalShell } from './ModalShell';

interface MediaKitModalProps {
  open: boolean;
  onClose: () => void;
}

const AVAILABILITY_OPTIONS = [
  'Available for Q1',
  'Booking Q2 Drops',
  '2 Spots Left This Month',
  'Waitlist Only',
];

export function MediaKitModal({ open, onClose }: MediaKitModalProps) {
  const { availabilityLabel, setAvailabilityLabel, addCreatorPackage } = useCollabs();
  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');
  const [price, setPrice] = useState('1500');
  const [isAddOn, setIsAddOn] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const numericPrice = Number(price);
    if (!title.trim() || !details.trim() || !Number.isFinite(numericPrice) || numericPrice <= 0) {
      setError('Enter a package title, deliverable details, and a valid rate.');
      return;
    }
    addCreatorPackage({
      title: title.trim(),
      details: details.trim(),
      priceAmount: numericPrice,
      priceLabel: isAddOn ? `+${formatCurrency(numericPrice)}` : formatCurrency(numericPrice),
      isAddOn,
    });
    setTitle('');
    setDetails('');
    setPrice('1500');
    setIsAddOn(false);
    setError('');
    onClose();
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="Build your media kit"
      subtitle="Update live availability or add a standard deliverable package."
    >
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <span className="text-xs font-medium text-ink">Booking availability</span>
          <div className="flex flex-wrap gap-2">
            {AVAILABILITY_OPTIONS.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setAvailabilityLabel(option)}
                className={`px-3.5 py-2 rounded-full text-xs font-medium transition-colors border whitespace-nowrap ${
                  availabilityLabel === option
                    ? 'bg-ink text-white border-ink'
                    : 'bg-panel text-ink-muted border-hairline hover:text-ink'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 pt-4 border-t border-hairline">
          <div className="text-sm font-semibold text-ink">Add new package</div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="pkg-title" className="text-xs font-medium text-ink">
              Package name
            </label>
            <input
              id="pkg-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Dedicated YouTube Integration (60s)"
              className="w-full rounded-xl border border-hairline bg-canvas px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-ink focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="pkg-details" className="text-xs font-medium text-ink">
              Includes &amp; usage rights
            </label>
            <input
              id="pkg-details"
              type="text"
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="60s mid-roll + pinned link + 30d organic rights"
              className="w-full rounded-xl border border-hairline bg-canvas px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-ink focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="pkg-price" className="text-xs font-medium text-ink">
                Rate (USD)
              </label>
              <input
                id="pkg-price"
                type="number"
                min={100}
                step={50}
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full rounded-xl border border-hairline bg-canvas px-4 py-2.5 text-sm font-tabular text-ink focus:border-ink focus:outline-none"
              />
            </div>

            <label className="flex items-center gap-2.5 py-2.5 px-3 rounded-xl bg-panel border border-hairline cursor-pointer text-sm text-ink">
              <input
                type="checkbox"
                checked={isAddOn}
                onChange={(e) => setIsAddOn(e.target.checked)}
                className="rounded border-hairline text-ink focus:ring-ink"
              />
              Format as add-on (+)
            </label>
          </div>

          {error && (
            <p className="text-xs text-red-700 font-medium" role="alert">
              {error}
            </p>
          )}

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full border border-hairline text-sm font-medium text-ink hover:bg-panel transition-colors"
            >
              Done
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-full bg-ink text-white text-sm font-medium hover:bg-ink/90 transition-colors"
            >
              Add package
            </button>
          </div>
        </form>
      </div>
    </ModalShell>
  );
}
