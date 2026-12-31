import type { Metadata } from 'next';
import { AurelleLandingPage } from '@/components/landing-page-2/AurelleLandingPage';
import { FOR_CREATORS_LANDING_CONTENT } from '@/lib/for-creators-data';
import '../landing-page-2/aurelle.css';

export const metadata: Metadata = {
  title: 'Collabs for Creators — Get booked by brands you actually love',
  description:
    'Keep 100% of your creator rate. Sync a live media kit, list standard packages, review pre-funded briefs, and get paid in minutes on approval.',
  openGraph: {
    title: 'Collabs for Creators — Get booked by brands you actually love',
    description:
      '0% creator payout fee, live-synced media kits, clear deliverables, and instant payouts straight to your bank or card.',
    type: 'website',
  },
};

export default function ForCreatorsPage() {
  return (
    <div className="aurelle-root">
      <AurelleLandingPage content={FOR_CREATORS_LANDING_CONTENT} />
    </div>
  );
}
