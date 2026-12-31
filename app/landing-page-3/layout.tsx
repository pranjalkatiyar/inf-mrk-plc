import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Collabs — Verified creators & escrow-backed campaigns',
  description:
    'Match with vetted creators, fund clear milestones in escrow, and launch campaign-ready content with instant payouts on approval.',
  openGraph: {
    title: 'Collabs — Verified creators & escrow-backed campaigns',
    description:
      'Match with vetted creators, fund clear milestones in escrow, and ship authentic brand campaigns without chasing invoices.',
    type: 'website',
  },
};

export default function LandingPage3Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
