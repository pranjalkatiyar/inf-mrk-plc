'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ProfileSubpageHeader } from '@/components/profile/ProfileSubpageHeader';
import { PREMIUM_EASE } from '@/components/motion/MotionPrimitives';
import { useProfilePortfolio } from '@/lib/hooks/useProfilePortfolio';
import type { ProfileReviewCategory } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

export default function ProfileReviewsPage() {
  const { loading, setRoleOverride, profileView } = useProfilePortfolio();
  const [activeCategory, setActiveCategory] = useState<'all' | ProfileReviewCategory>(
    'all'
  );

  const filteredReviews = useMemo(() => {
    if (!profileView) return [];
    if (activeCategory === 'all') return profileView.reviews;
    return profileView.reviews.filter((review) => review.category === activeCategory);
  }, [profileView, activeCategory]);

  if (loading || !profileView) {
    return (
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8 py-10 space-y-6">
        <div className="h-20 rounded-2xl skeleton-shimmer" />
        <div className="h-28 rounded-2xl skeleton-shimmer" />
        <div className="space-y-3">
          <div className="h-36 rounded-2xl skeleton-shimmer" />
          <div className="h-36 rounded-2xl skeleton-shimmer" />
        </div>
      </div>
    );
  }

  const summary = profileView.reviewsSummary;
  const summaryLine = `${profileView.displayName} · ${profileView.location} · ${summary.heading}`;

  return (
    <div className="min-h-[calc(100vh-68px)] bg-card">
      <div className="max-w-[1120px] w-full mx-auto px-5 sm:px-8 py-8 space-y-8">
        <ProfileSubpageHeader
          profile={profileView}
          activeTab="reviews"
          summaryLine={summaryLine}
          onRoleChange={(r) => {
            setRoleOverride(r);
            setActiveCategory('all');
          }}
        />

        {/* Rating Overview Banner */}
        <section className="rounded-2xl border border-hairline bg-[#F7F7F5] p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 items-center">
          <div className="space-y-1">
            <div className="text-[12px] font-tabular uppercase tracking-wider text-ink-muted">
              Overall Score
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-tabular text-[32px] font-bold text-ink">
                {summary.overallScore}
              </span>
              <span className="text-emerald-700 font-semibold text-[15px]">★★★★★</span>
            </div>
            <div className="text-[12px] text-ink-muted">{summary.subtitle}</div>
          </div>

          <div className="p-4 rounded-xl bg-white border border-hairline">
            <div className="text-[12px] text-ink-muted">On-Time Delivery</div>
            <div className="font-tabular text-[20px] font-bold text-ink mt-0.5">
              {summary.onTimeDelivery}
            </div>
          </div>
          <div className="p-4 rounded-xl bg-white border border-hairline">
            <div className="text-[12px] text-ink-muted">{summary.wouldRehireLabel}</div>
            <div className="font-tabular text-[20px] font-bold text-emerald-700 mt-0.5">
              {summary.wouldRehire}
            </div>
          </div>
          <div className="p-4 rounded-xl bg-white border border-hairline">
            <div className="text-[12px] text-ink-muted">Avg. Response Time</div>
            <div className="font-tabular text-[20px] font-bold text-ink mt-0.5">
              {summary.avgResponseTime}
            </div>
          </div>
        </section>

        {/* Filter Chips */}
        <section className="flex flex-wrap items-center justify-between gap-4">
          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter reviews"
          >
            {profileView.reviewFilters.map((filter) => {
              const active = activeCategory === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveCategory(filter.id)}
                  className={cn(
                    'px-4 py-1.5 rounded-full text-[12px] transition-colors btn-press',
                    active
                      ? 'bg-ink text-white font-semibold'
                      : 'bg-panel hover:bg-hairline text-ink font-medium'
                  )}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
          <div className="text-[12px] font-tabular text-ink-muted">
            Sorted by Most Recent
          </div>
        </section>

        {/* Brand / Creator Reviews List View */}
        <section className="space-y-3" aria-label="Verified reviews list">
          <AnimatePresence mode="popLayout">
            {filteredReviews.map((review) => (
              <motion.article
                key={review.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.22, ease: PREMIUM_EASE }}
                className="rounded-2xl border border-hairline bg-[#FCFCFB] p-6 space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-panel border border-hairline flex items-center justify-center font-bold text-[13px] text-ink shrink-0">
                      {review.initials}
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-[15px] font-semibold text-ink">
                          {review.company}
                        </h2>
                        {review.verified && (
                          <span className="px-2 py-0.5 rounded-full bg-emerald-700 text-white text-[10px] font-semibold">
                            VERIFIED COLLAB
                          </span>
                        )}
                      </div>
                      <div className="text-[12px] text-ink-muted truncate">
                        Campaign: {review.campaign}
                      </div>
                    </div>
                  </div>
                  <div className="font-tabular text-[13px] font-bold text-ink shrink-0">
                    {review.rating} ★
                  </div>
                </div>

                <p className="text-[14px] text-ink leading-relaxed text-balance">
                  “{review.quote}”
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {review.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-full bg-panel text-[11px] font-tabular text-ink"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </section>
      </div>
    </div>
  );
}
