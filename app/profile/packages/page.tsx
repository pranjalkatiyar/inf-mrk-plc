'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import {
  Camera,
  Clock,
  Film,
  Layers,
  ShieldCheck,
  Tv,
  Zap,
} from 'lucide-react';
import { useCollabs } from '@/components/CollabsProvider';
import { ProfileSubpageHeader } from '@/components/profile/ProfileSubpageHeader';
import { PREMIUM_EASE } from '@/components/motion/MotionPrimitives';
import { useProfilePortfolio } from '@/lib/hooks/useProfilePortfolio';
import type { ProfilePackageCategory, ProfilePackageIcon } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

function PackageIcon({ icon }: { icon: ProfilePackageIcon }) {
  switch (icon) {
    case 'film':
      return <Film className="w-5 h-5" />;
    case 'stories':
      return <Layers className="w-5 h-5" />;
    case 'youtube':
      return <Tv className="w-5 h-5" />;
    case 'camera':
      return <Camera className="w-5 h-5" />;
    case 'bolt':
      return <Zap className="w-5 h-5" />;
    case 'shield':
      return <ShieldCheck className="w-5 h-5" />;
  }
}

export default function ProfilePackagesPage() {
  const { joinedProfile } = useCollabs();
  const { loading, setRoleOverride, profileView } = useProfilePortfolio();
  const [activeFilter, setActiveFilter] = useState<'all' | ProfilePackageCategory>('all');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const filteredPackages = useMemo(() => {
    if (!profileView) return [];
    if (activeFilter === 'all') return profileView.packages;
    return profileView.packages.filter((pkg) => pkg.category === activeFilter);
  }, [profileView, activeFilter]);

  const selectedSummary = useMemo(() => {
    if (!profileView) return { count: 0, total: 0 };
    const matched = profileView.packages.filter((pkg) => selectedIds.includes(pkg.id));
    return {
      count: matched.length,
      total: matched.reduce((sum, item) => sum + item.priceNum, 0),
    };
  }, [profileView, selectedIds]);

  function togglePackage(id: string) {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  if (loading || !profileView) {
    return (
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8 py-10 space-y-6">
        <div className="h-20 rounded-2xl skeleton-shimmer" />
        <div className="h-12 rounded-full skeleton-shimmer" />
        <div className="space-y-3">
          <div className="h-28 rounded-2xl skeleton-shimmer" />
          <div className="h-28 rounded-2xl skeleton-shimmer" />
          <div className="h-28 rounded-2xl skeleton-shimmer" />
        </div>
      </div>
    );
  }

  const summaryLine =
    profileView.role === 'brand'
      ? `${profileView.displayName} · ${profileView.location} · ${profileView.stats[0]?.value ?? ''} Active Briefs · ${profileView.stats[3]?.value ?? ''} Budget`
      : `${profileView.displayName} · ${profileView.location} · ${profileView.stats[1]?.value ?? ''} Reach · ${profileView.stats[2]?.value ?? ''} Avg. Engagement`;

  const isOwnProfile = Boolean(joinedProfile && joinedProfile.role === profileView.role);
  const canSelectPackages = !isOwnProfile;

  return (
    <div className="min-h-[calc(100vh-68px)] bg-card">
      <div className="max-w-[1120px] w-full mx-auto px-5 sm:px-8 py-8 space-y-8">
        <ProfileSubpageHeader
          profile={profileView}
          activeTab="packages"
          summaryLine={summaryLine}
          onRoleChange={(r) => {
            setRoleOverride(r);
            setActiveFilter('all');
            setSelectedIds([]);
          }}
        />

        {/* Filter & Summary Bar */}
        <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter packages"
          >
            {profileView.packageFilters.map((filter) => {
              const active = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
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
            {profileView.packagesNote}
          </div>
        </section>

        {/* Packages List View */}
        <section className="space-y-3" aria-label="Packages list">
          <AnimatePresence mode="popLayout">
            {filteredPackages.map((pkg) => {
              const isSelected = selectedIds.includes(pkg.id);
              return (
                <motion.article
                  key={pkg.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.22, ease: PREMIUM_EASE }}
                  className={cn(
                    'rounded-2xl border transition-colors p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5',
                    isSelected
                      ? 'border-ink bg-white'
                      : 'border-hairline bg-[#FCFCFB] hover:border-ink/40'
                  )}
                >
                  <div className="flex items-start gap-4 flex-1 min-w-0">
                    <div className="w-11 h-11 rounded-xl bg-panel border border-hairline flex items-center justify-center shrink-0 text-ink">
                      <PackageIcon icon={pkg.icon} />
                    </div>
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h2 className="text-[16px] font-semibold text-ink">
                          {pkg.title}
                        </h2>
                        {pkg.badge && (
                          <span
                            className={cn(
                              'px-2.5 py-0.5 rounded-full text-[10px] font-semibold',
                              pkg.badgeTone === 'emerald'
                                ? 'bg-emerald-700 text-white'
                                : 'bg-panel border border-hairline text-ink'
                            )}
                          >
                            {pkg.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-[13px] text-ink-muted leading-relaxed">
                        {pkg.description}
                      </p>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 text-[12px] font-tabular text-ink-muted">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {pkg.turnaround}
                        </span>
                        {pkg.meta.map((item) => (
                          <span key={item} className="inline-flex items-center gap-3">
                            <span>·</span>
                            <span>{item}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-5 pt-3 md:pt-0 border-t md:border-t-0 border-hairline shrink-0">
                    <div className="text-left md:text-right">
                      <div className="font-tabular text-[22px] font-bold text-ink">
                        {pkg.price}
                      </div>
                      <div className="text-[11px] text-ink-muted">{pkg.unit}</div>
                    </div>
                    {isOwnProfile ? (
                      <Link
                        href={profileView.role === 'brand' ? '/hire-creators' : '/media-kit-builder'}
                        className="px-5 py-2.5 rounded-full border border-hairline bg-panel hover:border-ink text-ink text-[12px] font-semibold transition-colors whitespace-nowrap"
                      >
                        {profileView.role === 'brand' ? 'Edit Brief' : 'Edit Rate'}
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() => togglePackage(pkg.id)}
                        className={cn(
                          'px-5 py-2.5 rounded-full text-white text-[12px] font-semibold transition-colors btn-press whitespace-nowrap',
                          isSelected
                            ? 'bg-emerald-700 hover:bg-emerald-800'
                            : 'bg-ink hover:bg-zinc-800'
                        )}
                      >
                        {isSelected ? 'Selected ✓' : pkg.ctaLabel}
                      </button>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </section>

        {/* Sticky Brief Estimate Bar */}
        <AnimatePresence>
          {canSelectPackages && selectedSummary.count > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.24, ease: PREMIUM_EASE }}
              className="sticky bottom-6 z-30 rounded-2xl border border-ink bg-ink text-white px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl"
            >
              <div className="flex flex-wrap items-center gap-4">
                <span className="px-3 py-1 rounded-full bg-white/15 font-tabular text-[12px] font-semibold">
                  {selectedSummary.count} selected
                </span>
                <span className="text-[14px] font-medium">
                  Estimated {profileView.role === 'brand' ? 'Pitch' : 'Brief'} Total:{' '}
                  <strong className="font-tabular text-[16px]">
                    ${selectedSummary.total.toLocaleString()}
                  </strong>
                </span>
              </div>
              <Link
                href={profileView.role === 'brand' ? '/pitch-brief' : '/hire-creators'}
                className="px-5 py-2 rounded-full bg-white text-ink hover:bg-zinc-200 text-[13px] font-semibold text-center transition-colors btn-press"
              >
                {profileView.role === 'brand' ? 'Submit Pitch →' : 'Continue to Brief →'}
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
