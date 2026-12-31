'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  BadgeCheck,
  Briefcase,
  Compass,
  LayoutGrid,
  List,
  Rows3,
  SearchX,
} from 'lucide-react';
import {
  BrandBrief,
  CreatorProfile,
  JoinedUserProfile,
  MARKETPLACE_CREATORS,
  formatCurrency,
} from '@/lib/collabs-data';
import {
  EXPLORE_NICHE_FILTERS,
  ExploreDirectoryItem,
  ExploreNicheId,
  MOCK_EXPLORE_DIRECTORY,
  mapBriefToExploreItem,
} from '@/lib/mock-data';
import { useCollabs } from '@/components/CollabsProvider';
import { SafeImage } from '@/components/SafeImage';
import { ModalShell } from '@/components/ModalShell';
import { BriefPitchModal } from '@/components/BriefPitchModal';
import { SendBriefModal } from '@/components/SendBriefModal';
import {
  SearchFilterBar,
  SearchSortOption,
  SearchViewOption,
} from '@/components/ui/search-filter-bar';
import {
  MarketplaceSkeleton,
  PREMIUM_EASE,
} from '@/components/motion/MotionPrimitives';
import { cn } from '@/lib/utils';

type TypeFilter = 'all' | 'brand' | 'creator' | 'briefs';
type SortMode = 'rating' | 'reviews' | 'speed';
type ViewMode = 'cards' | 'pinterest' | 'linkedin';

const DIRECTORY_VIEW_OPTIONS: readonly SearchViewOption<ViewMode>[] = [
  { id: 'cards', label: 'Cards', icon: Rows3 },
  { id: 'pinterest', label: 'Grid', icon: LayoutGrid },
  { id: 'linkedin', label: 'List', icon: List },
];

const DIRECTORY_SORT_OPTIONS: readonly SearchSortOption<SortMode>[] = [
  { value: 'rating', label: 'Sort: Highest Rated ★' },
  { value: 'reviews', label: 'Sort: Most Reviews' },
  { value: 'speed', label: 'Sort: Fastest Payout / Delivery' },
];

const THREE_DAYS_MS = 3 * 24 * 60 * 60 * 1000;

function isNewWithin3Days(joinedAt?: string): boolean {
  if (!joinedAt) return false;
  const ts = Date.parse(joinedAt);
  if (Number.isNaN(ts)) return false;
  const age = Date.now() - ts;
  return age >= 0 && age < THREE_DAYS_MS;
}

function isItemVerified(item: ExploreDirectoryItem): boolean {
  if (item.id.startsWith('user-')) {
    return item.badgeRight === 'Verified';
  }
  return item.type === 'brand' || item.type === 'creator';
}

function mapJoinedProfileToExploreItem(profile: JoinedUserProfile): ExploreDirectoryItem {
  const isCreator = profile.role === 'creator';
  const isNew = isNewWithin3Days(profile.joinedAt);
  const isVerified = profile.verificationStatus === 'approved';
  const nicheLower = (profile.niche || '').toLowerCase();
  const niche: Exclude<ExploreNicheId, 'all'> = nicheLower.includes('skincare')
    ? 'skincare'
    : nicheLower.includes('tech') || nicheLower.includes('audio')
      ? 'tech'
      : 'home';
  const name = isCreator ? profile.name : profile.handleOrCompany || profile.name;
  const handle = isCreator
    ? profile.handleOrCompany.startsWith('@')
      ? profile.handleOrCompany
      : `@${profile.handleOrCompany}`
    : profile.email;
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('') || 'CO';
  const id = `user-${profile.role}-${profile.email.toLowerCase()}`;

  return {
    id,
    type: isCreator ? 'creator' : 'brand',
    niche,
    nicheLabel: profile.niche || (isCreator ? 'Creator' : 'Brand'),
    name,
    handle,
    location: 'Remote',
    subtitle: isNew
      ? isCreator
        ? 'New Creator Profile'
        : 'New Brand Workspace'
      : isCreator
        ? 'Creator Profile'
        : 'Brand Workspace',
    cardMeta: isNew
      ? isCreator
        ? 'Just joined · Open for briefs'
        : 'Just joined · Hiring creators'
      : isCreator
        ? 'Open for briefs'
        : 'Hiring creators',
    rating: '5.0 ★',
    ratingValue: 5.0,
    reviewCount: 0,
    speedMinutes: 60,
    badgeLeft: isNew ? 'New' : isVerified ? 'Verified' : isCreator ? 'Creator' : 'Brand',
    badgeRight: isVerified ? 'Verified' : isCreator ? 'Creator' : 'Brand',
    bio: isCreator
      ? `${name} (${handle}) joined Collabs to collaborate with brands.`
      : profile.brandBio || `${name} joined Collabs to launch creator campaigns.`,
    meta1Label: isCreator ? 'Role' : 'Budget',
    meta1: isCreator ? 'Creator' : profile.brandBudget || 'Flexible',
    meta2Label: isCreator ? 'Niche' : 'Contact',
    meta2: isCreator ? profile.niche || 'General' : profile.name,
    meta3Label: 'Status',
    meta3: 'Active',
    image: isCreator ? '/images/creator-maya-lin.jpg' : '/images/collabs-campaign-set.jpg',
    imageHeightClass: 'h-60',
    initials,
    searchText: `${name} ${handle} ${profile.email} ${profile.niche || ''} ${profile.role}`.toLowerCase(),
    profileHref: `/me?view=${encodeURIComponent(id)}`,
    creatorId: isCreator ? id : undefined,
    briefId: !isCreator ? id : undefined,
  };
}

function getProfileHref(item: ExploreDirectoryItem): string {
  if (item.type === 'creator' || item.type === 'brand') {
    return `/me?view=${encodeURIComponent(item.id)}`;
  }
  return item.profileHref;
}

function MarketplaceContent() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const { briefs, pitches, joinedProfile, profiles } = useCollabs();

  const isBrandUser = joinedProfile?.role === 'brand';
  const isCreatorUser = joinedProfile?.role === 'creator';

  const tabParam = searchParams.get('tab');
  const typeFilter: TypeFilter =
    tabParam === 'creators'
      ? 'creator'
      : tabParam === 'brands'
        ? 'brand'
        : tabParam === 'briefs'
          ? 'briefs'
          : tabParam === 'all'
            ? 'all'
            : isBrandUser
              ? 'creator'
              : isCreatorUser
                ? 'brand'
                : 'all';

  const sortParam = searchParams.get('sort');
  const queryParam = searchParams.get('q') ?? '';
  const [activeNiche, setActiveNiche] = useState<ExploreNicheId>('all');
  const [query, setQuery] = useState(queryParam);
  const [sortMode, setSortMode] = useState<SortMode>(() =>
    sortParam === 'reviews' || sortParam === 'speed' ? sortParam : 'rating'
  );

  useEffect(() => {
    setQuery(queryParam);
  }, [queryParam]);

  useEffect(() => {
    if (sortParam === 'reviews' || sortParam === 'rating' || sortParam === 'speed') {
      setSortMode(sortParam);
    }
  }, [sortParam]);
  const [viewMode, setViewMode] = useState<ViewMode>('cards');
  const [previewItem, setPreviewItem] = useState<ExploreDirectoryItem | null>(null);
  const [selectedBrief, setSelectedBrief] = useState<BrandBrief | null>(null);
  const [selectedCreator, setSelectedCreator] = useState<CreatorProfile | null>(null);

  const handleTypeChange = (next: TypeFilter) => {
    const basePath =
      pathname === '/dashboard/find-creators' || pathname === '/dashboard/marketplace'
        ? pathname
        : joinedProfile
          ? '/dashboard/marketplace'
          : '/marketplace';
    const queryMap: Record<TypeFilter, string> = {
      all: `${basePath}?tab=all`,
      brand: `${basePath}?tab=brands`,
      creator: `${basePath}?tab=creators`,
      briefs: `${basePath}?tab=briefs`,
    };
    router.replace(queryMap[next], { scroll: false });
  };

  const customDirectoryItems = useMemo(
    () =>
      profiles
        .filter((p) => p.email.toLowerCase() !== joinedProfile?.email.toLowerCase())
        .map(mapJoinedProfileToExploreItem),
    [profiles, joinedProfile?.email]
  );

  const briefDirectoryItems = useMemo(
    () => briefs.map((brief, idx) => mapBriefToExploreItem(brief, idx)),
    [briefs]
  );

  const unifiedDirectory = useMemo(
    () => [...customDirectoryItems, ...MOCK_EXPLORE_DIRECTORY, ...briefDirectoryItems],
    [customDirectoryItems, briefDirectoryItems]
  );

  const brandCount = useMemo(
    () => unifiedDirectory.filter((item) => item.type === 'brand').length,
    [unifiedDirectory]
  );
  const creatorCount = useMemo(
    () => unifiedDirectory.filter((item) => item.type === 'creator').length,
    [unifiedDirectory]
  );

  const filteredDirectory = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = unifiedDirectory.filter((item) => {
      const matchesType =
        typeFilter === 'all' ||
        (typeFilter === 'briefs' ? item.type === 'brief' : typeFilter === item.type);
      const matchesNiche = activeNiche === 'all' || item.niche === activeNiche;
      const matchesQuery =
        !q ||
        item.searchText.includes(q) ||
        item.name.toLowerCase().includes(q) ||
        item.handle.toLowerCase().includes(q) ||
        item.nicheLabel.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.bio.toLowerCase().includes(q);
      return matchesType && matchesNiche && matchesQuery;
    });

    return [...list].sort((a, b) => {
      if (sortMode === 'reviews') return b.reviewCount - a.reviewCount;
      if (sortMode === 'speed') return a.speedMinutes - b.speedMinutes;
      return b.ratingValue - a.ratingValue;
    });
  }, [unifiedDirectory, typeFilter, activeNiche, query, sortMode]);

  const filteredBriefs = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = briefs.filter((brief) => {
      const briefNiche = brief.niche.toLowerCase();
      const matchesNiche =
        activeNiche === 'all' ||
        (activeNiche === 'skincare' && briefNiche.includes('skincare')) ||
        (activeNiche === 'tech' &&
          (briefNiche.includes('tech') || briefNiche.includes('audio'))) ||
        (activeNiche === 'home' &&
          (briefNiche.includes('food') ||
            briefNiche.includes('fitness') ||
            briefNiche.includes('wellness') ||
            briefNiche.includes('lifestyle') ||
            briefNiche.includes('home')));
      const matchesQuery =
        !q ||
        brief.title.toLowerCase().includes(q) ||
        brief.brand.toLowerCase().includes(q) ||
        brief.description.toLowerCase().includes(q) ||
        brief.niche.toLowerCase().includes(q);
      return matchesNiche && matchesQuery;
    });

    return [...list].sort((a, b) => {
      if (sortMode === 'reviews') return b.spotsFilled - a.spotsFilled;
      if (sortMode === 'speed') return a.spotsTotal - a.spotsFilled - (b.spotsTotal - b.spotsFilled);
      return b.budget - a.budget;
    });
  }, [briefs, activeNiche, query, sortMode]);

  const handleResetFilters = () => {
    setActiveNiche('all');
    setQuery('');
    setSortMode('rating');
    handleTypeChange('all');
  };

  const handlePreviewPrimaryAction = (item: ExploreDirectoryItem) => {
    setPreviewItem(null);
    if (item.type === 'creator' && !isCreatorUser) {
      const match = MARKETPLACE_CREATORS.find((c) => c.id === item.creatorId);
      setSelectedCreator(
        match ?? {
          id: item.id,
          initials: item.initials,
          name: item.name,
          avatar: item.image,
          niche: 'Skincare & Beauty',
          nicheLabel: item.nicheLabel,
          location: item.location,
          followers: 'New',
          engagementRate: '—',
          matchPercent: 100,
          roas: '—',
          bio: item.bio,
          deliverableSummary: '1× Reel + 2× Stills',
          startingRate: 1200,
          verified: true,
          platforms: ['Instagram', 'TikTok'],
        }
      );
      return;
    }
    if ((item.type === 'brand' || item.type === 'brief') && !isBrandUser) {
      const match =
        item.briefData ??
        briefs.find((b) => b.id === item.briefId) ??
        briefs.find((b) =>
          b.brand.toLowerCase().includes(item.name.split(' ')[0].toLowerCase())
        );
      setSelectedBrief(
        match ?? {
          id: item.id,
          brand: item.name,
          title: `${item.name} Launch Campaign`,
          niche: 'Skincare & Beauty',
          description: item.bio,
          deliverables: '1× Vertical Video · 2× Stories',
          budget: 1500,
          status: 'Accepting Pitches',
          spotsTotal: 3,
          spotsFilled: 0,
          timeline: 'Flexible timeline',
          usageRights: '30-day organic usage',
        }
      );
    }
  };

  const showBriefsMode = typeFilter === 'briefs';
  const hasActiveFilters = Boolean(
    query.trim() || activeNiche !== 'all' || typeFilter !== 'all'
  );

  const primaryFilters = useMemo(
    () =>
      [
        { id: 'all' as const, label: 'All', count: unifiedDirectory.length },
        { id: 'brand' as const, label: 'Brands', count: brandCount },
        { id: 'creator' as const, label: 'Creators', count: creatorCount },
        { id: 'briefs' as const, label: 'Open Briefs', count: briefs.length },
      ] as const,
    [unifiedDirectory.length, brandCount, creatorCount, briefs.length]
  );

  const resultCountLabel = showBriefsMode
    ? `Showing ${filteredBriefs.length} open ${filteredBriefs.length === 1 ? 'brief' : 'briefs'}`
    : typeFilter === 'all'
      ? `Showing ${filteredDirectory.length} total ${filteredDirectory.length === 1 ? 'result' : 'results'}`
      : `Showing ${filteredDirectory.length} verified ${filteredDirectory.length === 1 ? 'profile' : 'profiles'}`;

  const canSendBriefToCreator = (item: ExploreDirectoryItem) =>
    item.type === 'creator' && !isCreatorUser;
  const canPitchBrand = (item: ExploreDirectoryItem) =>
    (item.type === 'brand' || item.type === 'brief') && !isBrandUser;

  return (
    <div className="min-h-[calc(100vh-72px)] bg-canvas pb-20">
      <div className="max-w-[1280px] w-full mx-auto px-6 sm:px-8 py-8 space-y-6">
        {/* REUSABLE UNIFIED SEARCH & FILTER BAR */}
        <SearchFilterBar<TypeFilter, ExploreNicheId, SortMode, ViewMode>
          variant="card"
          layoutIdPrefix="marketplace-directory"
          eyebrow="Unified Marketplace Directory · Verified Reviews & Payout Speeds"
          eyebrowIcon={Compass}
          title="Search & Explore Brands & Creators"
          description="Switch between Marketplace Trust Cards, Pinterest Visual Grid, or LinkedIn List View — click any profile to inspect verified reviews, rates, and open briefs."
          query={query}
          onQueryChange={setQuery}
          searchPlaceholder="Search by brand, creator @handle, niche (skincare, audio, home), or deliverable..."
          searchAriaLabel="Search brands, creators, handles, niches, or deliverables"
          sortOptions={DIRECTORY_SORT_OPTIONS}
          sortValue={sortMode}
          onSortChange={setSortMode}
          sortAriaLabel="Sort directory results"
          viewOptions={DIRECTORY_VIEW_OPTIONS}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          viewAriaLabel="Choose directory view"
          primaryFilters={primaryFilters}
          primaryValue={typeFilter}
          onPrimaryChange={handleTypeChange}
          primaryAriaLabel="Entity type"
          secondaryLabel="Niche:"
          secondaryFilters={EXPLORE_NICHE_FILTERS}
          secondaryValue={activeNiche}
          onSecondaryChange={setActiveNiche}
          secondaryAriaLabel="Filter by niche"
          resultCountLabel={resultCountLabel}
          hasActiveFilters={hasActiveFilters}
          onResetFilters={handleResetFilters}
        />

        {/* DYNAMIC RESULTS CONTAINER */}
        <div aria-live="polite">
          <AnimatePresence mode="wait">
            {showBriefsMode ? (
              <motion.section
                key={`briefs-${activeNiche}-${viewMode}-${sortMode}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: PREMIUM_EASE }}
              >
                {filteredBriefs.length === 0 ? (
                  <div className="rounded-3xl border border-hairline bg-card p-12 text-center space-y-3">
                    <Briefcase className="w-9 h-9 text-ink-muted mx-auto" />
                    <h2 className="font-display text-lg font-semibold text-ink">
                      No open briefs match your filter
                    </h2>
                    <p className="text-sm text-ink-muted">
                      Try clearing your search query or switching back to All niches.
                    </p>
                    <button
                      type="button"
                      onClick={handleResetFilters}
                      className="px-5 py-2 rounded-full bg-ink text-white text-xs font-semibold btn-press cursor-pointer"
                    >
                      Reset Filters
                    </button>
                  </div>
                ) : viewMode === 'linkedin' ? (
                  <div className="space-y-3">
                    {filteredBriefs.map((brief) => {
                      const alreadyPitched = pitches.some((p) => p.briefId === brief.id);
                      return (
                        <article
                          key={brief.id}
                          className="rounded-2xl border border-hairline bg-card hover:border-ink/40 transition-colors p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
                        >
                          <div className="min-w-0 space-y-1 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <h2 className="text-base font-semibold text-ink">{brief.title}</h2>
                              <span className="px-2 py-0.5 rounded-full bg-emerald-700 text-white text-[10px] font-semibold uppercase tracking-wider">
                                {brief.brand}
                              </span>
                            </div>
                            <p className="text-[13px] text-ink-muted line-clamp-1">
                              {brief.description}
                            </p>
                            <div className="flex flex-wrap items-center gap-3 text-xs font-tabular text-ink-muted">
                              <span>{brief.niche}</span>
                              <span>·</span>
                              <span>{brief.deliverables}</span>
                              <span>·</span>
                              <span className="text-emerald-700 font-semibold">
                                {brief.spotsFilled}/{brief.spotsTotal} filled
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between md:justify-end gap-4 pt-3 md:pt-0 border-t md:border-t-0 border-hairline shrink-0">
                            <div className="text-left md:text-right">
                              <div className="font-tabular text-[15px] font-bold text-ink">
                                {formatCurrency(brief.budget)}
                              </div>
                              <div className="text-[11px] font-tabular text-ink-muted">
                                {alreadyPitched ? 'Pitch Sent' : brief.status}
                              </div>
                            </div>
                            {isBrandUser ? (
                              <Link
                                href="/brand-deals"
                                className="px-4 py-2 rounded-full border border-hairline bg-panel text-ink-muted hover:text-ink text-xs font-medium whitespace-nowrap transition-colors"
                              >
                                Brand View
                              </Link>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setSelectedBrief(brief)}
                                className="px-4 py-2 rounded-full bg-ink text-white text-xs font-semibold hover:bg-zinc-800 btn-press whitespace-nowrap cursor-pointer"
                              >
                                {alreadyPitched ? 'Edit Pitch' : 'Pitch Brief'}
                              </button>
                            )}
                          </div>
                        </article>
                      );
                    })}
                  </div>
                ) : (
                  <div
                    className={cn(
                      'grid gap-6',
                      viewMode === 'cards'
                        ? 'grid-cols-1 md:grid-cols-2'
                        : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
                    )}
                  >
                    {filteredBriefs.map((brief) => {
                      const alreadyPitched = pitches.some((p) => p.briefId === brief.id);
                      return (
                        <article
                          key={brief.id}
                          className="rounded-3xl border border-hairline bg-card p-6 flex flex-col justify-between gap-5 hover:border-ink/40 transition-colors"
                        >
                          <div className="space-y-3">
                            <div className="flex items-center justify-between gap-3 text-xs">
                              <span className="px-2.5 py-0.5 rounded-full bg-emerald-700 text-white text-[10px] font-semibold uppercase tracking-wider truncate">
                                {brief.brand}
                              </span>
                              <span className="text-emerald-700 font-semibold font-tabular whitespace-nowrap">
                                {alreadyPitched ? 'Pitch Sent' : brief.status}
                              </span>
                            </div>
                            <h2 className="font-display text-lg font-semibold tracking-tight text-ink">
                              {brief.title}
                            </h2>
                            <p className="text-[13px] text-ink-muted leading-relaxed">
                              {brief.description}
                            </p>
                            <div className="grid grid-cols-3 gap-2 p-3 rounded-2xl bg-panel border border-hairline text-xs">
                              <div>
                                <span className="text-ink-muted block text-[11px]">Budget</span>
                                <span className="font-semibold text-ink font-tabular">
                                  {formatCurrency(brief.budget)}
                                </span>
                              </div>
                              <div>
                                <span className="text-ink-muted block text-[11px]">Niche</span>
                                <span className="font-semibold text-ink truncate block">
                                  {brief.niche}
                                </span>
                              </div>
                              <div>
                                <span className="text-ink-muted block text-[11px]">Spots</span>
                                <span className="font-semibold text-emerald-700 font-tabular">
                                  {brief.spotsFilled}/{brief.spotsTotal}
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center justify-between pt-3 border-t border-hairline gap-3">
                            <span className="text-xs text-ink-muted truncate">
                              {brief.deliverables}
                            </span>
                            {isBrandUser ? (
                              <Link
                                href="/brand-deals"
                                className="px-4 py-2 rounded-full border border-hairline bg-panel text-ink-muted hover:text-ink text-xs font-medium whitespace-nowrap transition-colors"
                              >
                                Brand View
                              </Link>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setSelectedBrief(brief)}
                                className={cn(
                                  'px-4 py-2 rounded-full text-xs font-semibold btn-press whitespace-nowrap cursor-pointer',
                                  alreadyPitched
                                    ? 'border border-hairline bg-panel text-ink hover:bg-canvas'
                                    : 'bg-ink text-white hover:bg-zinc-800'
                                )}
                              >
                                {alreadyPitched ? 'Edit Pitch' : 'Pitch Brief'}
                              </button>
                            )}
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </motion.section>
            ) : filteredDirectory.length === 0 ? (
              <motion.section
                key="explore-empty"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="rounded-3xl border border-hairline bg-card p-12 text-center space-y-3"
              >
                <SearchX className="w-9 h-9 text-ink-muted mx-auto" />
                <h2 className="font-display text-lg font-semibold text-ink">
                  No matching profiles found
                </h2>
                <p className="text-sm text-ink-muted">
                  Try clearing your search query or switching back to All Niches.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="px-5 py-2 rounded-full bg-ink text-white text-xs font-semibold btn-press cursor-pointer"
                >
                  Reset Filters
                </button>
              </motion.section>
            ) : viewMode === 'cards' ? (
              /* VIEW 1: MARKETPLACE TRUST CARDS */
              <motion.section
                key={`cards-${typeFilter}-${activeNiche}-${sortMode}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: PREMIUM_EASE }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
                aria-label="Explore brands and creators trust cards"
              >
                {filteredDirectory.map((item) => {
                  const isBriefItem = item.type === 'brief' && Boolean(item.briefData);
                  const alreadyPitched =
                    isBriefItem && item.briefData
                      ? pitches.some((p) => p.briefId === item.briefData?.id)
                      : false;

                  return (
                    <article
                      key={item.id}
                      onClick={() => setPreviewItem(item)}
                      className="cursor-pointer rounded-3xl border border-hairline bg-card p-6 flex flex-col justify-between gap-5 hover:border-ink/50 transition-all card-hover-lift"
                    >
                      <div className="space-y-4">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-center gap-3.5 min-w-0">
                            <div className="relative w-14 h-14 rounded-2xl overflow-hidden border border-hairline bg-panel shrink-0">
                              <SafeImage
                                src={item.image}
                                alt={item.name}
                                fill
                                sizes="56px"
                                className="object-cover object-top"
                                fallbackLabel={item.initials}
                              />
                            </div>
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <span
                                  className={cn(
                                    'px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider',
                                    item.type === 'brand'
                                      ? 'bg-emerald-700 text-white'
                                      : item.type === 'brief'
                                        ? 'bg-amber-600 text-white'
                                        : 'bg-panel border border-hairline text-ink-muted'
                                  )}
                                >
                                  {item.type === 'brief' ? 'Open Brief' : item.type}
                                </span>
                                <h2 className="text-[17px] font-semibold text-ink truncate">
                                  {item.name}
                                </h2>
                                {isItemVerified(item) && (
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-semibold shrink-0">
                                    <BadgeCheck className="w-3 h-3 shrink-0" />
                                    <span>Verified</span>
                                  </span>
                                )}
                                {item.badgeLeft === 'New' && (
                                  <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-ink text-white text-[10px] font-semibold uppercase tracking-wider shrink-0">
                                    New
                                  </span>
                                )}
                                <span className="text-xs font-tabular text-ink-muted">
                                  {item.handle}
                                </span>
                              </div>
                              <p className="text-xs text-ink-muted mt-0.5 truncate">
                                {item.nicheLabel} · {item.location}
                              </p>
                            </div>
                          </div>

                          <div className="text-right shrink-0">
                            <span
                              className={cn(
                                'inline-block px-2.5 py-1 rounded-md text-xs font-semibold font-tabular',
                                item.type === 'brief'
                                  ? 'bg-amber-50 border border-amber-200 text-amber-800'
                                  : 'bg-emerald-700 text-white'
                              )}
                            >
                              {item.type === 'brief' ? item.meta1 : item.rating}
                            </span>
                            <div className="text-[11px] text-ink-muted mt-1 font-tabular">
                              {item.type === 'brief'
                                ? `${item.rating} filled`
                                : `${item.reviewCount} reviews`}
                            </div>
                          </div>
                        </div>

                        <p className="text-[13px] text-ink-muted leading-relaxed">
                          {item.bio}
                        </p>

                        <div className="grid grid-cols-3 gap-2 p-3 rounded-2xl bg-panel border border-hairline text-xs">
                          <div>
                            <span className="text-ink-muted block text-[11px]">
                              {item.meta1Label}
                            </span>
                            <span className="font-semibold text-ink font-tabular">
                              {item.meta1}
                            </span>
                          </div>
                          <div>
                            <span className="text-ink-muted block text-[11px]">
                              {item.meta2Label}
                            </span>
                            <span className="font-semibold text-ink font-tabular">
                              {item.meta2}
                            </span>
                          </div>
                          <div>
                            <span className="text-ink-muted block text-[11px]">
                              {item.meta3Label}
                            </span>
                            <span className="font-semibold text-emerald-700 font-tabular">
                              {item.meta3}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-hairline">
                        <span className="text-xs text-ink-muted">
                          Click card for quick view
                        </span>
                        {isBriefItem && item.briefData ? (
                          isBrandUser ? (
                            <Link
                              href="/brand-deals"
                              onClick={(e) => e.stopPropagation()}
                              className="px-4 py-2 rounded-full border border-hairline bg-panel text-ink-muted hover:text-ink text-xs font-medium whitespace-nowrap transition-colors"
                            >
                              Brand View
                            </Link>
                          ) : (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedBrief(item.briefData ?? null);
                              }}
                              className={cn(
                                'px-4 py-2 rounded-full text-xs font-semibold btn-press whitespace-nowrap cursor-pointer',
                                alreadyPitched
                                  ? 'border border-hairline bg-panel text-ink hover:bg-canvas'
                                  : 'bg-ink text-white hover:bg-zinc-800'
                              )}
                            >
                              {alreadyPitched ? 'Edit Pitch' : 'Pitch Brief'}
                            </button>
                          )
                        ) : (
                          <Link
                            href={getProfileHref(item)}
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-ink hover:bg-zinc-800 text-white text-xs font-semibold transition-colors btn-press whitespace-nowrap"
                          >
                            <span>Open Profile</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </Link>
                        )}
                      </div>
                    </article>
                  );
                })}
              </motion.section>
            ) : viewMode === 'pinterest' ? (
              /* VIEW 2: PINTEREST VISUAL GRID */
              <motion.section
                key={`pinterest-${typeFilter}-${activeNiche}-${sortMode}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: PREMIUM_EASE }}
                className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5"
                aria-label="Explore brands and creators visual grid"
              >
                {filteredDirectory.map((item) => (
                  <article
                    key={item.id}
                    onClick={() => setPreviewItem(item)}
                    className="break-inside-avoid cursor-pointer rounded-2xl border border-hairline bg-card overflow-hidden hover:border-ink/50 transition-all group"
                  >
                    <div
                      className={cn(
                        'relative w-full overflow-hidden bg-panel',
                        item.imageHeightClass
                      )}
                    >
                      <SafeImage
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                        fallbackLabel={item.initials}
                      />
                      <span
                        className={cn(
                          'absolute top-3 left-3 px-2.5 py-1 rounded-full text-white text-[11px] font-semibold uppercase tracking-wider',
                          item.type === 'brand'
                            ? 'bg-emerald-700'
                            : item.type === 'brief'
                              ? 'bg-amber-600'
                              : 'bg-ink/90'
                        )}
                      >
                        {item.badgeLeft}
                      </span>
                      <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/95 text-ink text-[11px] font-semibold font-tabular">
                        {item.meta1}
                      </span>
                    </div>
                    <div className="p-4 space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <h2 className="text-[15px] font-semibold text-ink group-hover:underline truncate">
                            {item.name}
                          </h2>
                          {isItemVerified(item) && (
                            <BadgeCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                          )}
                          {item.badgeLeft === 'New' && (
                            <span className="px-1.5 py-0.5 rounded-full bg-ink text-white text-[9px] font-semibold uppercase tracking-wider shrink-0">
                              New
                            </span>
                          )}
                        </div>
                        <span className="text-xs font-tabular font-semibold text-ink shrink-0">
                          {item.rating}
                        </span>
                      </div>
                      <p className="text-xs text-ink-muted truncate">
                        {item.nicheLabel} · {item.location}
                      </p>
                    </div>
                  </article>
                ))}
              </motion.section>
            ) : (
              /* VIEW 3: LINKEDIN STRUCTURED LIST */
              <motion.section
                key={`linkedin-${typeFilter}-${activeNiche}-${sortMode}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: PREMIUM_EASE }}
                className="space-y-3"
                aria-label="Explore brands and creators list"
              >
                {filteredDirectory.map((item) => {
                  const isBriefItem = item.type === 'brief' && Boolean(item.briefData);
                  const alreadyPitched =
                    isBriefItem && item.briefData
                      ? pitches.some((p) => p.briefId === item.briefData?.id)
                      : false;

                  return (
                    <article
                      key={item.id}
                      onClick={() => setPreviewItem(item)}
                      className="cursor-pointer rounded-2xl border border-hairline bg-card hover:border-ink/50 transition-all p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-4 flex-1 min-w-0">
                        <div className="relative w-14 h-14 rounded-2xl overflow-hidden border border-hairline bg-panel shrink-0">
                          <SafeImage
                            src={item.image}
                            alt={item.name}
                            fill
                            sizes="56px"
                            className="object-cover object-top"
                            fallbackLabel={item.initials}
                          />
                        </div>
                        <div className="min-w-0 space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h2 className="text-base font-semibold text-ink">
                              {item.name}
                            </h2>
                            {isItemVerified(item) && (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-semibold shrink-0">
                                <BadgeCheck className="w-3 h-3 shrink-0" />
                                <span>Verified</span>
                              </span>
                            )}
                            {item.badgeLeft === 'New' && (
                              <span className="px-2 py-0.5 rounded-full bg-ink text-white text-[10px] font-semibold uppercase tracking-wider shrink-0">
                                New
                              </span>
                            )}
                            <span
                              className={cn(
                                'px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider',
                                item.type === 'brand'
                                  ? 'bg-emerald-700 text-white'
                                  : item.type === 'brief'
                                    ? 'bg-amber-600 text-white'
                                    : 'bg-panel border border-hairline text-ink-muted'
                              )}
                            >
                              {item.type === 'brief' ? 'Open Brief' : item.type}
                            </span>
                            <span className="text-xs font-tabular text-ink-muted">
                              {item.handle}
                            </span>
                          </div>
                          <p className="text-[13px] text-ink-muted truncate">
                            {item.bio}
                          </p>
                          <div className="flex flex-wrap items-center gap-3 text-xs font-tabular text-ink-muted">
                            <span>{item.location}</span>
                            <span>·</span>
                            <span>{item.meta2}</span>
                            <span>·</span>
                            <span className="text-emerald-700 font-semibold">
                              {item.meta3}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between md:justify-end gap-4 pt-3 md:pt-0 border-t md:border-t-0 border-hairline shrink-0">
                        <div className="text-left md:text-right">
                          <div className="font-tabular text-[15px] font-bold text-ink">
                            {item.meta1}
                          </div>
                          <div className="text-[11px] font-tabular text-ink-muted">
                            {item.type === 'brief'
                              ? `${item.rating} filled`
                              : `${item.rating} (${item.reviewCount} reviews)`}
                          </div>
                        </div>
                        {isBriefItem && item.briefData ? (
                          isBrandUser ? (
                            <Link
                              href="/brand-deals"
                              onClick={(e) => e.stopPropagation()}
                              className="px-4 py-2 rounded-full border border-hairline bg-panel text-ink-muted hover:text-ink text-xs font-medium whitespace-nowrap transition-colors"
                            >
                              Brand View
                            </Link>
                          ) : (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedBrief(item.briefData ?? null);
                              }}
                              className="px-4 py-2 rounded-full bg-ink hover:bg-zinc-800 text-white text-xs font-semibold transition-colors btn-press whitespace-nowrap cursor-pointer"
                            >
                              {alreadyPitched ? 'Edit Pitch' : 'Pitch Brief'}
                            </button>
                          )
                        ) : (
                          <Link
                            href={getProfileHref(item)}
                            onClick={(e) => e.stopPropagation()}
                            className="px-4 py-2 rounded-full bg-ink hover:bg-zinc-800 text-white text-xs font-semibold transition-colors btn-press whitespace-nowrap"
                          >
                            View Profile
                          </Link>
                        )}
                      </div>
                    </article>
                  );
                })}
              </motion.section>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* QUICK PROFILE / BRIEF PREVIEW MODAL */}
      <ModalShell
        open={Boolean(previewItem)}
        onClose={() => setPreviewItem(null)}
        title={previewItem?.name ?? 'Preview'}
        subtitle={
          previewItem
            ? previewItem.type === 'brief'
              ? `${previewItem.location} · ${previewItem.nicheLabel} · ${previewItem.rating} spots filled`
              : `${previewItem.handle} · ${previewItem.location} · ${previewItem.rating} (${previewItem.reviewCount} reviews)`
            : undefined
        }
      >
        {previewItem && (
          <div className="space-y-4">
            <div className="relative h-48 w-full rounded-2xl overflow-hidden border border-hairline bg-panel">
              <SafeImage
                src={previewItem.image}
                alt={previewItem.name}
                fill
                sizes="520px"
                className="object-cover object-top"
                fallbackLabel={previewItem.initials}
              />
              <span
                className={cn(
                  'absolute bottom-3 left-3 px-3 py-1 rounded-full text-white text-xs font-semibold uppercase tracking-wider',
                  previewItem.type === 'brand'
                    ? 'bg-emerald-700'
                    : previewItem.type === 'brief'
                      ? 'bg-amber-600'
                      : 'bg-ink/90'
                )}
              >
                {previewItem.type === 'brief'
                  ? `Open Brief · ${previewItem.meta1}`
                  : `${previewItem.type} · ${previewItem.rating}`}
              </span>
            </div>

            <p className="text-sm text-ink-muted leading-relaxed">{previewItem.bio}</p>

            <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-canvas border border-hairline text-xs">
              <div>
                <span className="text-ink-muted block text-[11px]">
                  {previewItem.meta1Label}
                </span>
                <strong className="text-ink font-tabular text-[13px]">
                  {previewItem.meta1}
                </strong>
              </div>
              <div>
                <span className="text-ink-muted block text-[11px]">
                  {previewItem.meta2Label}
                </span>
                <strong className="text-ink font-tabular text-[13px]">
                  {previewItem.meta2}
                </strong>
              </div>
              <div>
                <span className="text-ink-muted block text-[11px]">
                  {previewItem.meta3Label}
                </span>
                <strong className="text-emerald-700 font-tabular text-[13px]">
                  {previewItem.meta3}
                </strong>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-hairline">
              <Link
                href={getProfileHref(previewItem)}
                onClick={() => setPreviewItem(null)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-3 rounded-full bg-ink hover:bg-zinc-800 text-white text-xs font-semibold transition-colors btn-press whitespace-nowrap"
              >
                <span>
                  {previewItem.type === 'brief' ? 'View All Briefs' : 'Open Full Profile'}
                </span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              {canSendBriefToCreator(previewItem) && (
                <button
                  type="button"
                  onClick={() => handlePreviewPrimaryAction(previewItem)}
                  className="px-5 py-3 rounded-full border border-hairline bg-card hover:border-ink text-ink text-xs font-semibold transition-colors btn-press whitespace-nowrap cursor-pointer"
                >
                  Send Brief
                </button>
              )}
              {canPitchBrand(previewItem) && (
                <button
                  type="button"
                  onClick={() => handlePreviewPrimaryAction(previewItem)}
                  className="px-5 py-3 rounded-full border border-hairline bg-card hover:border-ink text-ink text-xs font-semibold transition-colors btn-press whitespace-nowrap cursor-pointer"
                >
                  Pitch Brief
                </button>
              )}
            </div>
          </div>
        )}
      </ModalShell>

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
