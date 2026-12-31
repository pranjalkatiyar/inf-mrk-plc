import type { Metadata } from 'next';
import './aurelle.css';

export const metadata: Metadata = {
  title: 'Collabs — Brand deals that pay creators on time',
  description:
    'Connect with vetted brands, agree on clear briefs, and get instant milestone payouts—while brands discover, manage, and measure high-converting creator campaigns in one place.',
  openGraph: {
    title: 'Collabs — Brand deals that pay creators on time',
    description:
      'Two sides, one shared marketplace where creators land paid brand deals and brands scale what converts.',
    type: 'website',
  },
};

export default function LandingPage2Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="aurelle-root">{children}</div>;
}
