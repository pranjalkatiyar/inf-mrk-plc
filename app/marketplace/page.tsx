'use client';

import { Suspense } from 'react';
import { MarketplaceDirectory } from '@/components/marketplace/MarketplaceDirectory';
import { MarketplaceSkeleton } from '@/components/motion/MotionPrimitives';

export default function MarketplacePage() {
  return (
    <Suspense fallback={<MarketplaceSkeleton />}>
      <MarketplaceDirectory />
    </Suspense>
  );
}
