import type { Metadata } from 'next';
import { ForCreatorsPageView } from '@/components/for-creators/ForCreatorsPageView';
import '../landing-page-2/aurelle.css';

export const metadata: Metadata = {
  title: 'Collabs for Creators — Get booked by brands you actually love',
  description:
    'Keep 100% of your creator rate. Build a live media kit, set transparent packages, pitch pre-funded briefs, and get paid in minutes on approval.',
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
      <ForCreatorsPageView />
    </div>
  );
}
