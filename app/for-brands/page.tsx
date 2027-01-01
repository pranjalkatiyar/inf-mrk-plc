import type { Metadata } from 'next';
import { ForBrandsPageView } from '@/components/for-brands/ForBrandsPageView';
import '../landing-page-2/aurelle.css';

export const metadata: Metadata = {
  title: 'Collabs for Brands — Scale creator campaigns with measurable ROI',
  description:
    'Discover vetted creators with verified audience data, automate contracts and usage rights, ship product seeding kits, and track creator-level ROAS.',
  openGraph: {
    title: 'Collabs for Brands — Scale creator campaigns with measurable ROI',
    description:
      'Vetted creator sourcing, automated licensing, Shopify seeding, and real-time revenue attribution in one brand workspace.',
    type: 'website',
  },
};

export default function ForBrandsPage() {
  return (
    <div className="aurelle-root">
      <ForBrandsPageView />
    </div>
  );
}
