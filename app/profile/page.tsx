'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { useCollabs } from '@/components/CollabsProvider';
import { ModalShell } from '@/components/ModalShell';
import { SafeImage } from '@/components/SafeImage';
import { Button } from '@/components/ui/button';
import { useProfileShell } from '@/components/profile/ProfileShell';
import { PREMIUM_EASE } from '@/components/motion/MotionPrimitives';
import type { ProfilePin } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

export default function ProfilePage() {
  const { showToast } = useCollabs();
  const {
    profileView,
    activeCategory,
    canPitchBrand,
    showCrossRoleActions,
    setInviteSent,
  } = useProfileShell();
  const [selectedPin, setSelectedPin] = useState<ProfilePin | null>(null);

  const filteredPins = useMemo(() => {
    if (activeCategory === 'all') return profileView.pins;
    return profileView.pins.filter((pin) => pin.category === activeCategory);
  }, [profileView, activeCategory]);

  return (
    <>
      {/* PINTEREST-STYLE MASONRY LOOKBOOK GRID */}
      <section
        className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5"
        aria-label="Portfolio lookbook"
      >
        <AnimatePresence mode="popLayout">
          {filteredPins.map((pin) => (
            <motion.article
              key={pin.id}
              layout
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.28, ease: PREMIUM_EASE }}
              onClick={() => setSelectedPin(pin)}
              className="break-inside-avoid rounded-2xl overflow-hidden border border-hairline bg-[#FCFCFB] group cursor-pointer hover:border-ink/30 transition-colors"
            >
              <div className={cn('relative overflow-hidden w-full', pin.heightClass)}>
                <SafeImage
                  src={pin.image}
                  alt={pin.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                  fallbackLabel={pin.title.slice(0, 2).toUpperCase()}
                />
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/75 text-white font-tabular text-[11px] font-semibold backdrop-blur-xs">
                  {pin.badgeLeft}
                </div>
                {pin.badgeRight && (
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-emerald-700 text-white text-[11px] font-semibold">
                    {pin.badgeRight}
                  </div>
                )}
              </div>
              <div className="p-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-[14px] font-semibold text-ink truncate">
                    {pin.title}
                  </div>
                  <div className="text-[12px] text-ink-muted truncate">
                    {pin.subtitle}
                  </div>
                </div>
                {pin.price && (
                  <span className="font-tabular text-[12px] font-semibold text-ink shrink-0">
                    {pin.price}
                  </span>
                )}
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </section>

      {/* COMPACT RATE CARD / OPEN BUDGETS STRIP */}
      <section
        id="rateStrip"
        className="rounded-2xl border border-hairline bg-[#F7F7F5] p-6 space-y-4 scroll-mt-24"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-[16px] font-semibold text-ink">
            {profileView.tabs.packagesLabel}
          </h2>
          <Link
            href="/profile/packages"
            scroll={false}
            className="text-xs font-semibold text-ink hover:underline underline-offset-4"
          >
            View all packages →
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {profileView.packages.slice(0, 4).map((pkg) => (
            <Link
              key={pkg.id}
              href="/profile/packages"
              scroll={false}
              className="p-4 rounded-xl bg-white border border-hairline hover:border-ink/30 transition-colors"
            >
              <div className="text-[12px] text-ink-muted">{pkg.label}</div>
              <div className="font-tabular text-[20px] font-bold text-ink mt-1">
                {pkg.price}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* VERIFIED REVIEWS STRIP */}
      <section
        id="reviewsStrip"
        className="rounded-2xl border border-hairline bg-[#FCFCFB] p-6 space-y-4 scroll-mt-24"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-[16px] font-semibold text-ink">
            {profileView.reviewsSummary.heading}
          </h2>
          <div className="flex items-center gap-4">
            <span className="font-tabular text-[13px] font-bold text-emerald-700">
              {profileView.reviewsSummary.badge}
            </span>
            <Link
              href="/profile/reviews"
              scroll={false}
              className="text-xs font-semibold text-ink hover:underline underline-offset-4"
            >
              View all →
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-[13px]">
          {profileView.reviews.slice(0, 3).map((review) => (
            <Link
              key={review.id}
              href="/profile/reviews"
              scroll={false}
              className="p-4 rounded-xl bg-[#F7F7F5] border border-hairline hover:border-ink/30 transition-colors space-y-2"
            >
              <div className="font-semibold text-ink">{review.author}</div>
              <p className="text-ink-muted leading-relaxed">“{review.quote}”</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Pin Detail Lightbox Modal */}
      <ModalShell
        open={Boolean(selectedPin)}
        onClose={() => setSelectedPin(null)}
        title={selectedPin?.title ?? 'Campaign Details'}
        subtitle={
          selectedPin ? `${selectedPin.deliverables} · ${selectedPin.campaignDate}` : ''
        }
      >
        {selectedPin && (
          <div className="space-y-4">
            <div className="relative h-64 w-full rounded-xl overflow-hidden border border-hairline bg-panel">
              <SafeImage
                src={selectedPin.image}
                alt={selectedPin.title}
                fill
                sizes="560px"
                className="object-cover object-top"
                fallbackLabel={selectedPin.title.slice(0, 2).toUpperCase()}
              />
              <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/75 text-white font-tabular text-[11px] font-semibold">
                {selectedPin.badgeLeft}
              </div>
              {selectedPin.badgeRight && (
                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-emerald-700 text-white text-[11px] font-semibold">
                  {selectedPin.badgeRight}
                </div>
              )}
            </div>
            <p className="text-sm text-ink-muted leading-relaxed">
              {selectedPin.description}
            </p>
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-hairline">
              <div>
                <div className="text-[11px] text-ink-muted uppercase tracking-wide">
                  Performance / Scope
                </div>
                <div className="text-sm font-semibold text-ink">
                  {selectedPin.subtitle}
                  {selectedPin.price ? ` · ${selectedPin.price}` : ''}
                </div>
              </div>
              {showCrossRoleActions && (
                <Button
                  type="button"
                  size="sm"
                  onClick={() => {
                    setSelectedPin(null);
                    setInviteSent(true);
                    showToast(
                      canPitchBrand
                        ? `Pitch drafted for "${selectedPin.title}".`
                        : `Invitation sent for work similar to "${selectedPin.title}".`
                    );
                  }}
                >
                  {canPitchBrand ? 'Pitch This Brief' : 'Book Similar'}
                </Button>
              )}
            </div>
          </div>
        )}
      </ModalShell>
    </>
  );
}
