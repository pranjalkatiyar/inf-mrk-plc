'use client';

import { Suspense, useMemo, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { BadgeCheck, Search } from 'lucide-react';
import {
  BrandBrief,
  CreatorProfile,
  INITIAL_CREATORS,
  NICHE_FILTERS,
  NicheCategory,
  formatCurrency,
} from '@/lib/collabs-data';
import { useCollabs } from '@/components/CollabsProvider';
import { SafeImage } from '@/components/SafeImage';
import { BriefPitchModal } from '@/components/BriefPitchModal';
import { SendBriefModal } from '@/components/SendBriefModal';

function MarketplaceContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { briefs, pitches } = useCollabs();

  const mode: 'briefs' | 'creators' =
    searchParams.get('tab') === 'creators' ? 'creators' : 'briefs';
  const [activeNiche, setActiveNiche] = useState<NicheCategory>('All Niches');
  const [query, setQuery] = useState('');
  const [selectedBrief, setSelectedBrief] = useState<BrandBrief | null>(null);
  const [selectedCreator, setSelectedCreator] = useState<CreatorProfile | null>(null);

  const handleModeChange = (nextMode: 'briefs' | 'creators') => {
    router.replace(nextMode === 'creators' ? '/marketplace?tab=creators' : '/marketplace', {
      scroll: false,
    });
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
    return INITIAL_CREATORS.filter((creator) => {
      const matchesNiche = activeNiche === 'All Niches' || creator.niche === activeNiche;
      const matchesQuery =
        !q ||
        creator.name.toLowerCase().includes(q) ||
        creator.niche.toLowerCase().includes(q) ||
        creator.bio.toLowerCase().includes(q);
      return matchesNiche && matchesQuery;
    });
  }, [activeNiche, query]);

  return (
    <div className="pt-14 sm:pt-20 pb-20">
      <section className="max-w-[1280px] mx-auto px-6 sm:px-8 mb-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs font-semibold tracking-[0.08em] text-ink-muted block mb-3">
              Marketplace
            </span>
            <h1 className="font-display text-[clamp(2.4rem,4.5vw,4.5rem)] font-semibold leading-[1.05] tracking-[-0.04em] text-ink headline-balance">
              Open briefs &amp; vetted talent
            </h1>
          </div>
          <p className="text-lg leading-[1.6] text-ink-muted max-w-md">
            Switch between live pre-funded brand campaigns and verified creators ready to
            collaborate.
          </p>
        </div>

        {/* Interactive Filter Bar */}
        <div className="flex flex-col gap-4 bg-panel p-3.5 sm:p-4 rounded-2xl border border-hairline">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-1 bg-card p-1 rounded-full border border-hairline self-start">
              <button
                type="button"
                onClick={() => handleModeChange('briefs')}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                  mode === 'briefs' ? 'bg-ink text-white' : 'text-ink-muted hover:text-ink'
                }`}
              >
                Open Brand Briefs
              </button>
              <button
                type="button"
                onClick={() => handleModeChange('creators')}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                  mode === 'creators' ? 'bg-ink text-white' : 'text-ink-muted hover:text-ink'
                }`}
              >
                Vetted Creators
              </button>
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  mode === 'briefs' ? 'Search briefs or brands...' : 'Search creators or niches...'
                }
                aria-label="Search marketplace"
                className="w-full rounded-full border border-hairline bg-card pl-10 pr-4 py-2 text-sm text-ink placeholder:text-ink-muted/70 focus:border-ink focus:outline-none"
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
                  onClick={() => setActiveNiche(niche)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors whitespace-nowrap ${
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
      </section>

      {/* Briefs Grid */}
      {mode === 'briefs' ? (
        <section className="max-w-[1280px] mx-auto px-6 sm:px-8">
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
                onClick={() => {
                  setActiveNiche('All Niches');
                  setQuery('');
                }}
                className="px-5 py-2.5 rounded-full bg-ink text-white text-sm font-medium"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredBriefs.map((brief) => {
                const alreadyPitched = pitches.some((p) => p.briefId === brief.id);
                return (
                  <div
                    key={brief.id}
                    className="bg-card rounded-2xl p-6 border border-hairline flex flex-col justify-between gap-6"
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
                      <button
                        type="button"
                        onClick={() => setSelectedBrief(brief)}
                        className={`px-4 py-2 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                          alreadyPitched
                            ? 'border border-hairline bg-panel text-ink hover:bg-canvas'
                            : 'bg-ink text-white hover:bg-ink/90'
                        }`}
                      >
                        {alreadyPitched ? 'Edit Pitch' : 'Pitch Brief'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      ) : (
        /* Creators Grid */
        <section className="max-w-[1280px] mx-auto px-6 sm:px-8">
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
                onClick={() => {
                  setActiveNiche('All Niches');
                  setQuery('');
                }}
                className="px-5 py-2.5 rounded-full bg-ink text-white text-sm font-medium"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCreators.map((creator) => (
                <div
                  key={creator.id}
                  className="bg-card rounded-2xl p-6 border border-hairline flex flex-col justify-between gap-6"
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
                            className="object-cover object-top"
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
                    <button
                      type="button"
                      onClick={() => setSelectedCreator(creator)}
                      className="bg-ink text-white px-4 py-2 rounded-full text-xs font-medium hover:bg-ink/90 transition-colors whitespace-nowrap shrink-0"
                    >
                      Send Brief
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      <BriefPitchModal brief={selectedBrief} onClose={() => setSelectedBrief(null)} />
      <SendBriefModal creator={selectedCreator} onClose={() => setSelectedCreator(null)} />
    </div>
  );
}

export default function MarketplacePage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8 py-20 text-sm text-ink-muted">
          Loading marketplace…
        </div>
      }
    >
      <MarketplaceContent />
    </Suspense>
  );
}
