'use client';

import { Suspense } from 'react';
import { CollabFlowTracker } from '@/components/collab-flow/CollabFlowTracker';
import { BriefFormSkeleton } from '@/components/motion/MotionPrimitives';

export default function CollabFlowPage() {
  return (
    <Suspense
      fallback={
        <div className="pt-10 pb-20">
          <section className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10">
            <BriefFormSkeleton />
          </section>
        </div>
      }
    >
      <CollabFlowTracker />
    </Suspense>
  );
}
