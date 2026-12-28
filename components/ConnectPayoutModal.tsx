'use client';

import { useState } from 'react';
import { PayoutMethod } from '@/lib/collabs-data';
import { useCollabs } from './CollabsProvider';
import { ModalShell } from './ModalShell';

interface ConnectPayoutModalProps {
  open: boolean;
  onClose: () => void;
}

export function ConnectPayoutModal({ open, onClose }: ConnectPayoutModalProps) {
  const { addPayoutMethod } = useCollabs();
  const [type, setType] = useState<PayoutMethod['type']>('Instant ACH');
  const [institution, setInstitution] = useState('');
  const [lastFour, setLastFour] = useState('');
  const [currency, setCurrency] = useState('USD');
  const [error, setError] = useState('');

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const digits = lastFour.replace(/\D/g, '').slice(-4);
    if (!institution.trim() || digits.length < 4) {
      setError('Enter your bank or card issuer and the last 4 digits of the account.');
      return;
    }
    addPayoutMethod({
      type,
      institution: institution.trim(),
      lastFour: digits,
      currency,
    });
    setInstitution('');
    setLastFour('');
    setError('');
    onClose();
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="Connect payout method"
      subtitle="Zero creator fees. Supports 135+ currencies across ACH, debit, and SEPA."
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-medium text-ink">Payout rail</span>
          <div className="grid grid-cols-3 gap-2 p-1 bg-panel rounded-full border border-hairline">
            {(['Instant ACH', 'Debit Transfer', 'SEPA / Wire'] as PayoutMethod['type'][]).map(
              (option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setType(option)}
                  className={`py-2 px-2 rounded-full text-xs font-medium transition-colors whitespace-nowrap truncate ${
                    type === option ? 'bg-ink text-white' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {option}
                </button>
              )
            )}
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="pm-bank" className="text-xs font-medium text-ink">
            Institution or card issuer
          </label>
          <input
            id="pm-bank"
            type="text"
            value={institution}
            onChange={(e) => setInstitution(e.target.value)}
            placeholder={
              type === 'Debit Transfer'
                ? 'Chase Visa Debit'
                : type === 'SEPA / Wire'
                  ? 'Wise EUR Account'
                  : 'Mercury Checking'
            }
            className="w-full rounded-xl border border-hairline bg-canvas px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-ink focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="pm-last4" className="text-xs font-medium text-ink">
              Last 4 digits
            </label>
            <input
              id="pm-last4"
              type="text"
              inputMode="numeric"
              maxLength={4}
              value={lastFour}
              onChange={(e) => setLastFour(e.target.value.replace(/\D/g, '').slice(0, 4))}
              placeholder="7294"
              className="w-full rounded-xl border border-hairline bg-canvas px-4 py-2.5 text-sm font-tabular text-ink placeholder:text-ink-muted/60 focus:border-ink focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="pm-currency" className="text-xs font-medium text-ink">
              Settlement currency
            </label>
            <select
              id="pm-currency"
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="w-full rounded-xl border border-hairline bg-canvas px-4 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
            >
              <option value="USD">USD — US Dollar</option>
              <option value="EUR">EUR — Euro</option>
              <option value="GBP">GBP — British Pound</option>
              <option value="CAD">CAD — Canadian Dollar</option>
              <option value="AUD">AUD — Australian Dollar</option>
            </select>
          </div>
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
            Save payout method
          </button>
        </div>
      </form>
    </ModalShell>
  );
}
