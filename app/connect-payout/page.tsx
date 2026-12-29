'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { PayoutMethod, formatCurrency } from '@/lib/collabs-data';
import { useCollabs } from '@/components/CollabsProvider';
import { RoleMismatchGuard } from '@/components/RoleMismatchGuard';
import { AnimatedCollapse, Reveal } from '@/components/motion/MotionPrimitives';

const RAIL_OPTIONS: Array<{
  type: PayoutMethod['type'];
  label: string;
  meta: string;
}> = [
  { type: 'Instant ACH', label: 'Instant ACH', meta: 'US Bank · Free' },
  { type: 'Debit Transfer', label: 'Debit Card', meta: '< 2 min · Free' },
  { type: 'SEPA / Wire', label: 'Global SEPA / Wire', meta: '135+ Currencies' },
];

export default function ConnectPayoutPage() {
  const { addPayoutMethod, ledgerEntries, joinedProfile } = useCollabs();
  const [selectedRail, setSelectedRail] = useState<PayoutMethod['type']>('Instant ACH');
  const [holderName, setHolderName] = useState('Maya Lin');
  const [routingNumber, setRoutingNumber] = useState('021000021');
  const [accountNumber, setAccountNumber] = useState('4829');
  const [saved, setSaved] = useState(false);

  const pendingEscrowTotal = useMemo(
    () =>
      ledgerEntries
        .filter((entry) => entry.status === 'locked')
        .reduce((sum, entry) => sum + entry.amount, 0),
    [ledgerEntries]
  );

  const handleSave = (event: React.FormEvent) => {
    event.preventDefault();
    const digits = accountNumber.replace(/\D/g, '').slice(-4) || '4829';
    addPayoutMethod({
      type: selectedRail,
      institution:
        selectedRail === 'Debit Transfer'
          ? `${holderName.trim() || 'Creator'} Visa Debit`
          : selectedRail === 'SEPA / Wire'
            ? `${holderName.trim() || 'Creator'} Global SEPA`
            : `${holderName.trim() || 'Creator'} Checking`,
      lastFour: digits.padStart(4, '0'),
      currency: selectedRail === 'SEPA / Wire' ? 'EUR' : 'USD',
    });
    setSaved(true);
  };

  if (joinedProfile?.role === 'brand') {
    return (
      <RoleMismatchGuard
        requiredRole="creator"
        title="Creator payout rails are for creators"
        description="Your brand account funds campaigns and approves milestone releases from Billing & Payouts rather than connecting a creator withdrawal bank."
      />
    );
  }

  return (
    <div className="pt-12 sm:pt-16 pb-20">
      <section className="max-w-[1280px] mx-auto px-6 sm:px-8">
        <div className="mb-8">
          <Link
            href="/payouts"
            className="text-sm font-medium text-ink-muted hover:text-ink transition-colors"
          >
            ← Back to Payouts
          </Link>
        </div>

        <Reveal immediate y={16} className="mb-10">
          <span className="text-xs font-semibold tracking-[0.08em] text-ink-muted block mb-3">
            Payout Setup
          </span>
          <h1 className="font-display text-[clamp(2.2rem,4vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-ink headline-balance mb-2">
            Connect your payout method
          </h1>
          <p className="text-ink-muted">
            Receive 100% of your creator rate with zero platform payout fees.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <Reveal immediate delay={0.08} y={20} className="lg:col-span-7">
          <form
            onSubmit={handleSave}
            className="bg-card rounded-3xl p-7 sm:p-8 border border-hairline flex flex-col gap-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {RAIL_OPTIONS.map((rail) => {
                const active = selectedRail === rail.type;
                return (
                  <button
                    key={rail.type}
                    type="button"
                    onClick={() => setSelectedRail(rail.type)}
                    className={`p-4 rounded-2xl border text-left transition-colors ${
                      active
                        ? 'border-2 border-ink bg-panel'
                        : 'border-hairline bg-canvas hover:border-ink/40'
                    }`}
                  >
                    <div className="font-semibold text-sm text-ink">{rail.label}</div>
                    <div className="text-xs text-ink-muted mt-1">{rail.meta}</div>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="cp-holder" className="text-xs font-semibold text-ink-muted">
                  Account Holder Name
                </label>
                <input
                  id="cp-holder"
                  type="text"
                  value={holderName}
                  onChange={(e) => setHolderName(e.target.value)}
                  placeholder="Maya Lin"
                  className="w-full rounded-xl border border-hairline bg-canvas px-4 py-3 text-sm text-ink focus:border-ink focus:outline-none"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="cp-routing" className="text-xs font-semibold text-ink-muted">
                  {selectedRail === 'SEPA / Wire' ? 'SWIFT / BIC Code' : 'Routing Number'}
                </label>
                <input
                  id="cp-routing"
                  type="text"
                  value={routingNumber}
                  onChange={(e) => setRoutingNumber(e.target.value)}
                  placeholder="021000021"
                  className="w-full rounded-xl border border-hairline bg-canvas px-4 py-3 text-sm font-tabular text-ink focus:border-ink focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="cp-account" className="text-xs font-semibold text-ink-muted">
                {selectedRail === 'Debit Transfer' ? 'Card Number (Last 4)' : 'Account Number'}
              </label>
              <input
                id="cp-account"
                type="text"
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value)}
                placeholder="•••• •••• 4829"
                className="w-full rounded-xl border border-hairline bg-canvas px-4 py-3 text-sm font-tabular text-ink focus:border-ink focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-between p-4 rounded-xl bg-panel border border-hairline text-sm">
              <span className="font-medium text-ink">W-9 Tax Form Status</span>
              <span className="text-xs font-semibold text-emerald-700">Verified</span>
            </div>

            <button
              type="submit"
              className="bg-ink text-white py-3.5 px-6 rounded-full text-sm font-medium hover:bg-ink/90 btn-press"
            >
              Save &amp; Verify Payout Method
            </button>

            <AnimatedCollapse open={saved}>
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-medium px-4 py-3 rounded-xl">
                Payout method connected! Escrow releases will deposit automatically.{' '}
                <Link href="/payouts" className="underline font-semibold">
                  View Payout Ledger →
                </Link>
              </div>
            </AnimatedCollapse>
          </form>
          </Reveal>

          <Reveal immediate delay={0.14} y={20} className="lg:col-span-5 bg-panel rounded-3xl p-7 sm:p-8 border border-hairline flex flex-col gap-5">
            <span className="text-xs font-medium text-ink-muted">Escrow Summary</span>
            <div className="bg-card p-5 rounded-2xl border border-hairline flex flex-col gap-3 text-sm">
              <div className="flex justify-between gap-2">
                <span className="text-ink-muted">Creator Payout Fee</span>
                <span className="font-bold text-emerald-700">0% ($0.00)</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-ink-muted">Release Speed</span>
                <span className="font-semibold text-ink">Under 2 minutes</span>
              </div>
              <div className="flex justify-between gap-2 pt-3 border-t border-hairline">
                <span className="text-ink-muted">Pending in Escrow</span>
                <span className="font-tabular font-bold text-ink">
                  {formatCurrency(pendingEscrowTotal, true)}
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
