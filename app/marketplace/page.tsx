'use client';

import { Suspense, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { BadgeCheck, ChevronDown, ChevronUp, Search } from 'lucide-react';
import {
  BrandBrief,
  CreatorProfile,
  MARKETPLACE_CREATORS,
  NICHE_FILTERS,
  NicheCategory,
  formatCurrency,
} from '@/lib/collabs-data';
import { useCollabs } from '@/components/CollabsProvider';
import { SafeImage } from '@/components/SafeImage';
import { BriefPitchModal } from '@/components/BriefPitchModal';
import { SendBriefModal } from '@/components/SendBriefModal';
import {
  MarketplaceSkeleton,
  PREMIUM_EASE,
  Reveal,
  SPRING_SNAPPY,
  StaggerGroup,
  StaggerItem,
} from '@/components/motion/MotionPrimitives';

const INITIAL_VISIBLE_COUNT = 3;
const LOAD_MORE_STEP = 3;

function MarketplaceContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { briefs, pitches, joinedProfile } = useCollabs();

  const isBrandUser = joinedProfile?.role === 'brand';
  const isCreatorUser = joinedProfile?.role === 'creator';
  const tabParam = searchParams.get('tab');
  const mode: 'briefs' | 'creators' =
    tabParam === 'creators'
      ? 'creators'
      : tabParam === 'briefs'
        ? 'briefs'
        : isBrandUser
          ? 'creators'
          : 'briefs';
  const [activeNiche, setActiveNiche] = useState<NicheCategory>('All Niches');
  const [query, setQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT);
  const [selectedBrief, setSelectedBrief] = useState<BrandBrief | null>(null);
  const [selectedCreator, setSelectedCreator] = useState<CreatorProfile | null>(null);

  const handleModeChange = (nextMode: 'briefs' | 'creators') => {
    setVisibleCount(INITIAL_VISIBLE_COUNT);
    router.replace(
      nextMode === 'creators' ? '/marketplace?tab=creators' : '/marketplace?tab=briefs',
      { scroll: false }
    );
  };

  const handleNicheChange = (niche: NicheCategory) => {
    setActiveNiche(niche);
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  };

  const handleQueryChange = (value: string) => {
    setQuery(value);
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  };

  const handleResetFilters = () => {
    setActiveNiche('All Niches');
    setQuery('');
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  };

  const filteredBriefs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return briefs.filter((brief) => {
      const matchesNiche = activeNiche === 'All Niches' || brief.niche === activeNiche;
      const matchesQuery =
        !q ||
        brief.title.toLowerCase().includes(q) ||
        brief.brand.toLowerCase().includes(q) ||
        brief.description.toLowerCase().includes(q);
      return matchesNiche && matchesQuery;
    });
  }, [briefs, activeNiche, query]);

  const filteredCreators = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MARKETPLACE_CREATORS.filter((creator) => {
      const matchesNiche = activeNiche === 'All Niches' || creator.niche === activeNiche;
      const matchesQuery =
        !q ||
        creator.name.toLowerCase().includes(q) ||
        creator.niche.toLowerCase().includes(q) ||
        creator.bio.toLowerCase().includes(q);
      return matchesNiche && matchesQuery;
    });
  }, [activeNiche, query]);

  const visibleBriefs = filteredBriefs.slice(0, visibleCount);
  const visibleCreators = filteredCreators.slice(0, visibleCount);
  const hasFilters = activeNiche !== 'All Niches' || query.trim().length > 0;
  const activeTotal = mode === 'briefs' ? filteredBriefs.length : filteredCreators.length;
  const activeVisible = mode === 'briefs' ? visibleBriefs.length : visibleCreators.length;
  const remainingCount = Math.max(0, activeTotal - activeVisible);
  const isExpanded = activeTotal > INITIAL_VISIBLE_COUNT && remainingCount === 0;

  const handleViewAll = () => {
    if (isExpanded && !hasFilters) {
      setVisibleCount(INITIAL_VISIBLE_COUNT);
      return;
    }
    const nextTotal = mode === 'briefs' ? briefs.length : MARKETPLACE_CREATORS.length;
    setActiveNiche('All Niches');
    setQuery('');
    setVisibleCount(nextTotal);
  };

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + LOAD_MORE_STEP);
  };

  return (
    <div className="pt-14 sm:pt-20 pb-20">
      <section className="max-w-[1280px] mx-auto px-6 sm:px-8 mb-10">
        <StaggerGroup
          immediate
          stagger={0.08}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
        >
          <StaggerItem y={18}>
            <span className="text-xs font-semibold tracking-[0.08em] text-ink-muted block mb-3">
              Marketplace
            </span>
            <h1 className="font-display text-[clamp(2.4rem,4.5vw,4.5rem)] font-semibold leading-[1.05] tracking-[-0.04em] text-ink headline-balance">
              Open briefs &amp; vetted talent
            </h1>
          </StaggerItem>
          <StaggerItem y={16}>
            <p className="text-lg leading-[1.6] text-ink-muted max-w-md">
              Switch between live pre-funded brand campaigns and verified creators ready to
              collaborate.
            </p>
          </StaggerItem>
        </StaggerGroup>

        {/* Interactive Filter Bar */}
        <Reveal immediate delay={0.12} y={14}>
          <div className="flex flex-col gap-4 bg-panel p-3.5 sm:p-4 rounded-2xl border border-hairline">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-1 bg-card p-1 rounded-full border border-hairline self-start">
                {(
                  [
                    { id: 'briefs', label: 'Open Brand Briefs' },
                    { id: 'creators', label: 'Vetted Creators' },
                  ] as const
                ).map((tab) => {
                  const active = mode === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => handleModeChange(tab.id)}
                      className={`relative px-5 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                        active ? 'text-white' : 'text-ink-muted hover:text-ink'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="marketplace-mode-pill"
                          transition={SPRING_SNAPPY}
                          className="absolute inset-0 rounded-full bg-ink shadow-xs"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full md:w-72">
                <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => handleQueryChange(e.target.value)}
                  placeholder={
                    mode === 'briefs' ? 'Search briefs or brands...' : 'Search creators or niches...'
                  }
                  aria-label="Search marketplace"
                  className="w-full rounded-full border border-hairline bg-card pl-10 pr-4 py-2 text-sm text-ink placeholder:text-ink-muted/70 focus:border-ink focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-hairline/70">
              {NICHE_FILTERS.map((niche) => {
                const isSelected = activeNiche === niche;
                return (
                  <button
                    key={niche}
                    type="button"
                    onClick={() => handleNicheChange(niche)}
                    className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors whitespace-nowrap btn-press ${
                      isSelected
                        ? 'bg-ink text-white border-ink'
                        : 'bg-card text-ink-muted border-hairline hover:text-ink'
                    }`}
                  >
                    {niche}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Results Header Bar */}
      {activeTotal > 0 && (
        <section className="max-w-[1280px] mx-auto px-6 sm:px-8 mb-5">
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm text-ink-muted">
              Showing <span className="font-tabular font-semibold text-ink">{activeVisible}</span>{' '}
              of <span className="font-tabular font-semibold text-ink">{activeTotal}</span>{' '}
              {mode === 'briefs'
                ? activeTotal === 1
                  ? 'open brief'
                  : 'open briefs'
                : activeTotal === 1
                  ? 'vetted creator'
                  : 'vetted creators'}
            </p>
            <button
              type="button"
              onClick={handleViewAll}
              className="px-4 py-1.5 rounded-full border border-hairline bg-card text-xs font-semibold text-ink hover:bg-panel transition-colors whitespace-nowrap"
            >
              {isExpanded && !hasFilters ? 'Show less' : 'View all'}
            </button>
          </div>
        </section>
      )}

      {/* Briefs & Creators Grids with smooth mode transitions */}
      <AnimatePresence mode="wait">
        {mode === 'briefs' ? (
          <motion.section
            key={`briefs-${activeNiche}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: PREMIUM_EASE }}
            className="max-w-[1280px] mx-auto px-6 sm:px-8"
          >
            {filteredBriefs.length === 0 ? (
              <div className="bg-card border border-hairline rounded-2xl p-12 text-center">
                <p className="font-display text-lg font-semibold text-ink">
                  No briefs match your current filter
                </p>
                <p className="text-sm text-ink-muted mt-1.5 mb-5">
                  Try switching categories or clearing your search query.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="px-5 py-2.5 rounded-full bg-ink text-white text-sm font-medium btn-press"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {visibleBriefs.map((brief, idx) => {
                  const alreadyPitched = pitches.some((p) => p.briefId === brief.id);
                  return (
                    <motion.div
                      key={brief.id}
                      initial={{ opacity: 0, y: 14, scale: 0.99 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{
                        duration: 0.34,
                        delay: Math.min(idx * 0.04, 0.24),
                        ease: PREMIUM_EASE,
                      }}
                      className="bg-card rounded-2xl p-6 border border-hairline flex flex-col justify-between gap-6 card-hover-lift"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3 mb-4 text-xs">
                          <span className="font-semibold text-ink-muted truncate">{brief.brand}</span>
                          <span className="text-emerald-700 font-semibold whitespace-nowrap shrink-0">
                            {alreadyPitched ? 'Pitch Sent' : brief.status}
                          </span>
                        </div>
                        <h2 className="font-display text-[20px] font-semibold tracking-tight text-ink mb-2">
                          {brief.title}
                        </h2>
                        <p className="text-sm text-ink-muted leading-relaxed">{brief.description}</p>
                        <div className="mt-4 text-xs text-ink-muted">
                          {brief.niche} · {brief.spotsFilled} of {brief.spotsTotal} filled
                        </div>
                      </div>

                      <div className="pt-4 border-t border-hairline flex items-center justify-between gap-4">
                        <div>
                          <div className="font-tabular font-bold text-ink">
                            {formatCurrency(brief.budget)}
                          </div>
                          <div className="text-xs text-ink-muted">{brief.deliverables}</div>
                        </div>
                        {isBrandUser ? (
                          <Link
                            href="/brand-deals"
                            className="px-4 py-2 rounded-full border border-hairline bg-panel text-ink-muted hover:text-ink text-xs font-medium whitespace-nowrap shrink-0 transition-colors"
                          >
                            Brand View
                          </Link>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setSelectedBrief(brief)}
                            className={`px-4 py-2 rounded-full text-xs font-medium btn-press whitespace-nowrap shrink-0 ${
                              alreadyPitched
                                ? 'border border-hairline bg-panel text-ink hover:bg-canvas'
                                : 'bg-ink text-white hover:bg-ink/90'
                            }`}
                          >
                            {alreadyPitched ? 'Edit Pitch' : 'Pitch Brief'}
                          </button>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </motion.section>
        ) : (
          <motion.section
            key={`creators-${activeNiche}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: PREMIUM_EASE }}
            className="max-w-[1280px] mx-auto px-6 sm:px-8"
          >
            {filteredCreators.length === 0 ? (
              <div className="bg-card border border-hairline rounded-2xl p-12 text-center">
                <p className="font-display text-lg font-semibold text-ink">
                  No creators match your current filter
                </p>
                <p className="text-sm text-ink-muted mt-1.5 mb-5">
                  Try selecting All Niches or clearing your search query.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="px-5 py-2.5 rounded-full bg-ink text-white text-sm font-medium btn-press"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {visibleCreators.map((creator, idx) => (
                  <motion.div
                    key={creator.id}
                    initial={{ opacity: 0, y: 14, scale: 0.99 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                      duration: 0.34,
                      delay: Math.min(idx * 0.04, 0.24),
                      ease: PREMIUM_EASE,
                    }}
                    className="bg-card rounded-2xl p-6 border border-hairline flex flex-col justify-between gap-6 group card-hover-lift"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-5">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="relative w-12 h-12 rounded-full overflow-hidden border border-hairline bg-panel shrink-0">
                            <SafeImage
                              src={creator.avatar}
                              alt={creator.name}
                              fill
                              sizes="48px"
                              className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                              fallbackLabel={creator.initials}
                            />
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-1">
                              <span className="font-semibold text-sm text-ink truncate">
                                {creator.name}
                              </span>
                              <BadgeCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                            </div>
                            <div className="text-xs text-ink-muted truncate">
                              {creator.niche.split(' ')[0]} · {creator.followers}
                            </div>
                          </div>
                        </div>
                        <span className="font-tabular text-xs font-medium text-ink-muted whitespace-nowrap shrink-0">
                          {creator.engagementRate} eng.
                        </span>
                      </div>
                      <p className="text-sm text-ink-muted leading-relaxed">{creator.bio}</p>
                      <div className="mt-4 text-xs text-ink-muted">
                        {creator.platforms.join(' · ')} · {creator.roas} avg. ROAS
                      </div>
                    </div>

                    <div className="pt-4 border-t border-hairline flex items-center justify-between gap-4">
                      <div>
                        <div className="font-tabular font-bold text-ink">
                          {formatCurrency(creator.startingRate)}
                        </div>
                        <div className="text-xs text-ink-muted">Starting package</div>
                      </div>
                      {isCreatorUser ? (
                        <Link
                          href="/profile"
                          className="px-4 py-2 rounded-full border border-hairline bg-panel text-ink hover:bg-canvas text-xs font-medium whitespace-nowrap shrink-0 transition-colors"
                        >
                          View Portfolio
                        </Link>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setSelectedCreator(creator)}
                          className="bg-ink text-white px-4 py-2 rounded-full text-xs font-medium hover:bg-ink/90 btn-press whitespace-nowrap shrink-0"
                        >
                          Send Brief
                        </button>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.section>
        )}
      </AnimatePresence>

      {/* Bottom More & View All Controls */}
      {activeTotal > 0 && (remainingCount > 0 || activeTotal > INITIAL_VISIBLE_COUNT) && (
        <section className="max-w-[1280px] mx-auto px-6 sm:px-8 mt-10">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {remainingCount > 0 ? (
              <>
                <button
                  type="button"
                  onClick={handleLoadMore}
                  className="group px-6 py-2.5 rounded-full bg-ink text-white text-sm font-medium hover:bg-ink/90 btn-press inline-flex items-center gap-2 whitespace-nowrap"
                >
                  <span>More</span>
                  <span className="font-tabular text-white/75 text-xs">
                    +{Math.min(LOAD_MORE_STEP, remainingCount)}
                  </span>
                  <ChevronDown className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-y-0.5" />
                </button>
                <button
                  type="button"
                  onClick={handleViewAll}
                  className="px-6 py-2.5 rounded-full border border-hairline bg-card text-ink text-sm font-medium hover:bg-panel btn-press whitespace-nowrap"
                >
                  View all ({activeTotal})
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setVisibleCount(INITIAL_VISIBLE_COUNT)}
                className="group px-6 py-2.5 rounded-full border border-hairline bg-card text-ink text-sm font-medium hover:bg-panel btn-press inline-flex items-center gap-2 whitespace-nowrap"
              >
                <span>Show less</span>
                <ChevronUp className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5" />
              </button>
            )}
          </div>
        </section>
      )}

      {!isBrandUser && (
        <BriefPitchModal brief={selectedBrief} onClose={() => setSelectedBrief(null)} />
      )}
      {!isCreatorUser && (
        <SendBriefModal creator={selectedCreator} onClose={() => setSelectedCreator(null)} />
      )}
    </div>
  );
}

export default function MarketplacePage() {
  return (
    <Suspense fallback={<MarketplaceSkeleton />}>
      <MarketplaceContent />
    </Suspense>
  );
}
