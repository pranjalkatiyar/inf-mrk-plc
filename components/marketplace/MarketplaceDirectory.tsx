'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Briefcase,
  ChevronDown,
  LayoutGrid,
  List,
  Rows3,
  Search,
  SearchX,
  Star,
  X,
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
import { BriefPitchModal } from '@/components/BriefPitchModal';
import { SendBriefModal } from '@/components/SendBriefModal';
import { PREMIUM_EASE, SPRING_SNAPPY } from '@/components/motion/MotionPrimitives';
import { cn } from '@/lib/utils';

type TypeFilter = 'all' | 'brand' | 'creator' | 'briefs';
type SortMode = 'rating' | 'reviews' | 'speed';
type ViewMode = 'cards' | 'pinterest' | 'linkedin';

const VIEW_OPTIONS: ReadonlyArray<{
  id: ViewMode;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'cards', label: 'Gallery', icon: Rows3 },
  { id: 'pinterest', label: 'Lookbook', icon: LayoutGrid },
  { id: 'linkedin', label: 'Ledger', icon: List },
];

const SORT_OPTIONS: ReadonlyArray<{ value: SortMode; label: string }> = [
  { value: 'rating', label: 'Highest rated' },
  { value: 'reviews', label: 'Most reviewed' },
  { value: 'speed', label: 'Fastest turnaround' },
];

const THREE_DAYS_MS = 3 * 24 * 60 * 60 * 1000;

function isNewWithin3Days(joinedAt: string | undefined, nowTs: number): boolean {
  if (!joinedAt) return false;
  const ts = Date.parse(joinedAt);
  if (Number.isNaN(ts)) return false;
  const age = nowTs - ts;
  return age >= 0 && age < THREE_DAYS_MS;
}

function isItemVerified(item: ExploreDirectoryItem): boolean {
  if (item.id.startsWith('user-')) {
    return item.badgeRight === 'Verified';
  }
  return item.type === 'brand' || item.type === 'creator';
}

function mapJoinedProfileToExploreItem(
  profile: JoinedUserProfile,
  nowTs: number
): ExploreDirectoryItem {
  const isCreator = profile.role === 'creator';
  const isNew = isNewWithin3Days(profile.joinedAt, nowTs);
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
  const initials =
    name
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

function getEntityLabel(item: ExploreDirectoryItem): string {
  if (item.type === 'brief') return 'Open brief';
  if (item.type === 'brand') return 'Brand';
  return 'Creator';
}

function getEntityTextColor(item: ExploreDirectoryItem): string {
  if (item.type === 'brief') return 'text-[#8c5f21]';
  if (item.type === 'brand') return 'text-[#3e6b48]';
  return 'text-ink-muted';
}

function cleanRatingNumber(rating: string): string {
  return rating.replace(/\s*★\s*/g, '').trim();
}

export function MarketplaceDirectory() {
  const prefersReducedMotion = useReducedMotion();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const { briefs, pitches, joinedProfile, profiles } = useCollabs();

  const [mountNow] = useState<number>(() => Date.now());
  const searchInputRef = useRef<HTMLInputElement>(null);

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
  const urlSortMode: SortMode =
    sortParam === 'reviews' || sortParam === 'speed' ? sortParam : 'rating';

  // Local overrides avoid synchronous setState inside useEffect when URL params change
  const [queryOverride, setQueryOverride] = useState<{
    source: string;
    value: string;
  }>({ source: queryParam, value: queryParam });
  const query =
    queryOverride.source === queryParam ? queryOverride.value : queryParam;
  const setQuery = useCallback(
    (next: string) => setQueryOverride({ source: queryParam, value: next }),
    [queryParam]
  );

  const [sortOverride, setSortOverride] = useState<{
    source: string | null;
    value: SortMode;
  }>({ source: sortParam, value: urlSortMode });
  const sortMode: SortMode =
    sortOverride.source === sortParam ? sortOverride.value : urlSortMode;
  const setSortMode = useCallback(
    (next: SortMode) => setSortOverride({ source: sortParam, value: next }),
    [sortParam]
  );

  const [activeNiche, setActiveNiche] = useState<ExploreNicheId>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('cards');
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const [previewItemId, setPreviewItemId] = useState<string | null>(null);
  const [selectedBrief, setSelectedBrief] = useState<BrandBrief | null>(null);
  const [selectedCreator, setSelectedCreator] = useState<CreatorProfile | null>(null);

  const handleTypeChange = (next: TypeFilter) => {
    setSpotlightIndex(0);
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
        .map((p) => mapJoinedProfileToExploreItem(p, mountNow)),
    [profiles, joinedProfile?.email, mountNow]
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
      if (sortMode === 'speed') {
        return a.spotsTotal - a.spotsFilled - (b.spotsTotal - b.spotsFilled);
      }
      return b.budget - a.budget;
    });
  }, [briefs, activeNiche, query, sortMode]);

  const showBriefsMode = typeFilter === 'briefs';

  // Items available for the slide-over dossier drawer navigation
  const activeDrawerList = useMemo<ExploreDirectoryItem[]>(() => {
    if (showBriefsMode) {
      return filteredBriefs.map((brief, idx) => mapBriefToExploreItem(brief, idx));
    }
    return filteredDirectory;
  }, [showBriefsMode, filteredBriefs, filteredDirectory]);

  const previewIndex = useMemo(() => {
    if (!previewItemId) return -1;
    return activeDrawerList.findIndex((item) => item.id === previewItemId);
  }, [activeDrawerList, previewItemId]);

  const previewItem = previewIndex >= 0 ? activeDrawerList[previewIndex] : null;

  // Featured spotlight items when browsing without an active text query
  const spotlightPool = useMemo(() => {
    if (query.trim()) return [];
    return activeDrawerList.slice(0, 3);
  }, [activeDrawerList, query]);

  const safeSpotlightIdx =
    spotlightPool.length > 0 ? spotlightIndex % spotlightPool.length : 0;
  const activeSpotlight = spotlightPool[safeSpotlightIdx] ?? null;

  // Related briefs when inspecting a brand inside the dossier drawer
  const previewBrandBriefs = useMemo(() => {
    if (!previewItem || previewItem.type !== 'brand') return [];
    const firstWord = previewItem.name.split(' ')[0].toLowerCase();
    return briefs.filter(
      (b) =>
        b.id === previewItem.briefId ||
        b.brand.toLowerCase().includes(firstWord)
    );
  }, [previewItem, briefs]);

  // Keyboard shortcuts: "/" focuses search, Escape closes drawer, Left/Right step drawer
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT' ||
        target?.isContentEditable;

      if (e.key === '/' && !isTyping && !previewItem) {
        e.preventDefault();
        searchInputRef.current?.focus();
        return;
      }

      if (!previewItem) return;

      if (e.key === 'Escape') {
        setPreviewItemId(null);
      } else if (e.key === 'ArrowRight' && activeDrawerList.length > 1) {
        const nextIdx = (previewIndex + 1) % activeDrawerList.length;
        setPreviewItemId(activeDrawerList[nextIdx].id);
      } else if (e.key === 'ArrowLeft' && activeDrawerList.length > 1) {
        const prevIdx =
          (previewIndex - 1 + activeDrawerList.length) % activeDrawerList.length;
        setPreviewItemId(activeDrawerList[prevIdx].id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewItem, previewIndex, activeDrawerList]);

  // Lock body scroll only when slide-over drawer is open
  useEffect(() => {
    if (!previewItem) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [previewItem]);

  const handleResetFilters = () => {
    setActiveNiche('all');
    setQuery('');
    setSortMode('rating');
    setSpotlightIndex(0);
    handleTypeChange('all');
  };

  const openCreatorBriefModal = (item: ExploreDirectoryItem) => {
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
  };

  const openBrandPitchModal = (item: ExploreDirectoryItem) => {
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
  };

  const handlePreviewPrimaryAction = (item: ExploreDirectoryItem) => {
    setPreviewItemId(null);
    if (item.type === 'creator' && !isCreatorUser) {
      openCreatorBriefModal(item);
      return;
    }
    if ((item.type === 'brand' || item.type === 'brief') && !isBrandUser) {
      openBrandPitchModal(item);
    }
  };

  const canSendBriefToCreator = (item: ExploreDirectoryItem) =>
    item.type === 'creator' && !isCreatorUser;
  const canPitchBrand = (item: ExploreDirectoryItem) =>
    (item.type === 'brand' || item.type === 'brief') && !isBrandUser;

  const hasActiveFilters = Boolean(
    query.trim() || activeNiche !== 'all' || typeFilter !== 'all'
  );

  const primaryTabs: ReadonlyArray<{
    id: TypeFilter;
    label: string;
    count: number;
  }> = [
    { id: 'all', label: 'All listings', count: unifiedDirectory.length },
    { id: 'creator', label: 'Creators', count: creatorCount },
    { id: 'brand', label: 'Brands', count: brandCount },
    { id: 'briefs', label: 'Open briefs', count: briefs.length },
  ];

  const resultCount = showBriefsMode
    ? filteredBriefs.length
    : filteredDirectory.length;

  const resultNoun = showBriefsMode
    ? resultCount === 1
      ? 'brief'
      : 'briefs'
    : resultCount === 1
      ? 'profile'
      : 'profiles';

  const pageSubtitle = isBrandUser
    ? 'Vetted creators with verified engagement, delivery speeds, and transparent starting rates.'
    : isCreatorUser
      ? 'Pre-funded brands and active campaign briefs with published budgets and fast milestone payouts.'
      : 'A curated directory of verified creators, funding brands, and open campaign briefs.';

  return (
    <div className="min-h-[calc(100vh-56px)] bg-canvas text-ink pb-24">
      <div className="max-w-[1320px] w-full mx-auto px-5 sm:px-8 lg:px-10 pt-8 sm:pt-10 space-y-8">
        {/* ------------------------------------------------------------------ */}
        {/* OPEN-CANVAS EDITORIAL MASTHEAD                                     */}
        {/* ------------------------------------------------------------------ */}
        <header className="space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-tabular text-ink-muted">
                <span>Collabs Directory</span>
                <span aria-hidden="true">·</span>
                <span>{creatorCount} creators</span>
                <span aria-hidden="true">·</span>
                <span>{brandCount} brands</span>
                <span aria-hidden="true">·</span>
                <span>{briefs.length} open briefs</span>
              </div>

              <h1 className="font-display text-[36px] sm:text-[46px] font-medium tracking-[-0.03em] leading-[1.03] text-ink headline-balance">
                Discover who to work with next
              </h1>

              <p className="text-[15px] text-ink-muted leading-relaxed max-w-[60ch]">
                {pageSubtitle}
              </p>
            </div>

            {/* Segmented view toggle */}
            <div
              role="group"
              aria-label="Choose directory view"
              className="inline-flex items-center p-1 rounded-full bg-surface-container border border-hairline shrink-0 self-start lg:self-end"
            >
              {VIEW_OPTIONS.map(({ id, label, icon: Icon }) => {
                const active = viewMode === id;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setViewMode(id)}
                    className={cn(
                      'relative rounded-full flex items-center gap-1.5 px-3.5 py-2 text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[36px]',
                      active
                        ? 'text-white font-semibold'
                        : 'text-ink-muted hover:text-ink font-medium'
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="marketplace-view-indicator"
                        transition={prefersReducedMotion ? { duration: 0 } : SPRING_SNAPPY}
                        className="absolute inset-0 rounded-full bg-ink"
                      />
                    )}
                    <Icon className="w-3.5 h-3.5 relative z-10 shrink-0" />
                    <span className="relative z-10">{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Primary Underline Tab Bar */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-hairline">
            <div
              role="tablist"
              aria-label="Directory category"
              className="flex items-center gap-6 sm:gap-8 overflow-x-auto no-scrollbar -mb-px"
            >
              {primaryTabs.map((tab) => {
                const active = typeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleTypeChange(tab.id)}
                    className={cn(
                      'relative pb-3.5 pt-1 text-sm whitespace-nowrap shrink-0 transition-colors flex items-baseline gap-2 cursor-pointer',
                      active
                        ? 'text-ink font-semibold'
                        : 'text-ink-muted hover:text-ink font-medium'
                    )}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={cn(
                        'font-tabular text-[11px]',
                        active ? 'text-ink' : 'text-[#86868b]'
                      )}
                    >
                      {tab.count}
                    </span>
                    {active && (
                      <motion.span
                        layoutId="marketplace-tab-underline"
                        transition={prefersReducedMotion ? { duration: 0 } : SPRING_SNAPPY}
                        className="absolute left-0 right-0 bottom-0 h-[2px] bg-ink"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="pb-3 flex items-center gap-3 text-xs font-tabular text-ink-muted shrink-0">
              <span>
                {resultCount} {resultNoun}
              </span>
              {hasActiveFilters && (
                <>
                  <span aria-hidden="true">·</span>
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="text-ink underline underline-offset-4 hover:text-ink-muted transition-colors font-sans font-medium cursor-pointer"
                  >
                    Reset
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Slim Open-Canvas Search, Sort & Niche Controls */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 flex-1 max-w-2xl">
              <div className="relative flex-1">
                <Search
                  className="w-4 h-4 text-[#86868b] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by name, @handle, niche, or deliverable..."
                  aria-label="Search brands, creators, handles, niches, or deliverables"
                  className="w-full pl-10 pr-16 py-2.5 rounded-xl bg-white border border-hairline text-sm text-ink placeholder:text-[#86868b] focus:border-ink focus:outline-none transition-colors min-h-[42px]"
                />
                {query ? (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-lg hover:bg-panel flex items-center justify-center text-ink-muted hover:text-ink transition-colors cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <kbd className="hidden sm:inline-flex items-center justify-center w-5 h-5 rounded border border-hairline bg-canvas text-[11px] font-mono text-[#86868b] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                    /
                  </kbd>
                )}
              </div>

              <div className="relative shrink-0">
                <select
                  value={sortMode}
                  onChange={(e) => setSortMode(e.target.value as SortMode)}
                  aria-label="Sort directory results"
                  className="w-full sm:w-auto appearance-none pl-3.5 pr-9 py-2.5 rounded-xl bg-white border border-hairline text-[13px] font-medium text-ink focus:border-ink focus:outline-none cursor-pointer transition-colors min-h-[42px]"
                >
                  {SORT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="w-3.5 h-3.5 text-ink-muted absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* Clean interactive niche filter buttons */}
            <div
              role="group"
              aria-label="Filter by niche"
              className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 lg:pb-0"
            >
              {EXPLORE_NICHE_FILTERS.map((niche) => {
                const active = activeNiche === niche.id;
                return (
                  <button
                    key={niche.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setActiveNiche(niche.id);
                      setSpotlightIndex(0);
                    }}
                    className={cn(
                      'relative px-3 py-1.5 rounded-lg text-xs whitespace-nowrap shrink-0 transition-colors cursor-pointer min-h-[34px]',
                      active
                        ? 'text-ink font-semibold'
                        : 'text-ink-muted hover:text-ink font-medium'
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="marketplace-niche-indicator"
                        transition={prefersReducedMotion ? { duration: 0 } : SPRING_SNAPPY}
                        className="absolute inset-0 rounded-lg bg-white border border-hairline"
                      />
                    )}
                    <span className="relative z-10">{niche.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </header>

        {/* ------------------------------------------------------------------ */}
        {/* OBSIDIAN EDITORIAL SPOTLIGHT DECK (only when not searching)        */}
        {/* ------------------------------------------------------------------ */}
        {activeSpotlight && viewMode === 'cards' && (
          <section
            aria-label="Featured spotlight"
            className="rounded-3xl overflow-hidden bg-ink text-white grid grid-cols-1 lg:grid-cols-12 items-stretch"
          >
            {/* Photographic Plate */}
            <div className="relative lg:col-span-5 min-h-[260px] sm:min-h-[320px] lg:min-h-[360px] bg-[#2a2a2d] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSpotlight.id}
                  initial={
                    prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.03 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={
                    prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.99 }
                  }
                  transition={{ duration: 0.4, ease: PREMIUM_EASE }}
                  className="absolute inset-0"
                >
                  <SafeImage
                    src={activeSpotlight.image}
                    alt={activeSpotlight.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-top"
                    fallbackLabel={activeSpotlight.initials}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                    <div className="text-xs text-white/85 font-tabular">
                      Featured · {getEntityLabel(activeSpotlight)}
                    </div>
                    <div className="text-xs text-white/80 font-tabular">
                      {activeSpotlight.location}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Editorial Dossier Copy */}
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSpotlight.id}
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: PREMIUM_EASE }}
                  className="space-y-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-white/70">
                      <span>{activeSpotlight.nicheLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-tabular">{activeSpotlight.handle}</span>
                      {isItemVerified(activeSpotlight) && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 text-[#b7c4a2]">
                            <BadgeCheck className="w-3.5 h-3.5 shrink-0" />
                            <span>Verified</span>
                          </span>
                        </>
                      )}
                    </div>

                    {activeSpotlight.type !== 'brief' && (
                      <div className="inline-flex items-center gap-1.5 text-xs font-tabular text-[#f1e6a6]">
                        <Star className="w-3.5 h-3.5 fill-current shrink-0" />
                        <span>{cleanRatingNumber(activeSpotlight.rating)}</span>
                        <span className="text-white/55">
                          ({activeSpotlight.reviewCount})
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2.5">
                    <h2 className="font-display text-[26px] sm:text-[32px] font-medium tracking-[-0.02em] leading-[1.12] text-white headline-balance">
                      {activeSpotlight.name}
                    </h2>
                    <p className="text-sm text-white/75 leading-relaxed max-w-[58ch]">
                      {activeSpotlight.bio}
                    </p>
                  </div>

                  {/* Three hairline-ruled stats */}
                  <div className="grid grid-cols-3 gap-4 pt-5 border-t border-white/15">
                    <div>
                      <div className="text-[11px] text-white/55 mb-1">
                        {activeSpotlight.meta1Label}
                      </div>
                      <div className="font-tabular text-sm sm:text-[15px] font-medium text-white truncate">
                        {activeSpotlight.meta1}
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] text-white/55 mb-1">
                        {activeSpotlight.meta2Label}
                      </div>
                      <div className="font-tabular text-sm sm:text-[15px] font-medium text-white truncate">
                        {activeSpotlight.meta2}
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] text-white/55 mb-1">
                        {activeSpotlight.meta3Label}
                      </div>
                      <div className="font-tabular text-sm sm:text-[15px] font-medium text-[#b7c4a2] truncate">
                        {activeSpotlight.meta3}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Actions + Cycle controls */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/12">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setPreviewItemId(activeSpotlight.id)}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white text-ink text-xs font-semibold hover:bg-[#e4e0db] transition-colors btn-press whitespace-nowrap cursor-pointer min-h-[40px]"
                  >
                    <span>Inspect dossier</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>

                  {canSendBriefToCreator(activeSpotlight) && (
                    <button
                      type="button"
                      onClick={() => openCreatorBriefModal(activeSpotlight)}
                      className="px-5 py-2.5 rounded-full border border-white/25 text-white text-xs font-medium hover:bg-white/10 transition-colors whitespace-nowrap cursor-pointer min-h-[40px]"
                    >
                      Send brief
                    </button>
                  )}

                  {canPitchBrand(activeSpotlight) && (
                    <button
                      type="button"
                      onClick={() => openBrandPitchModal(activeSpotlight)}
                      className="px-5 py-2.5 rounded-full border border-white/25 text-white text-xs font-medium hover:bg-white/10 transition-colors whitespace-nowrap cursor-pointer min-h-[40px]"
                    >
                      Pitch brief
                    </button>
                  )}
                </div>

                {spotlightPool.length > 1 && (
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-tabular text-[11px] text-white/60 mr-1">
                      0{safeSpotlightIdx + 1} / 0{spotlightPool.length}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setSpotlightIndex(
                          (prev) =>
                            (prev - 1 + spotlightPool.length) % spotlightPool.length
                        )
                      }
                      aria-label="Previous featured listing"
                      className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:text-white hover:border-white/50 transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSpotlightIndex((prev) => (prev + 1) % spotlightPool.length)
                      }
                      aria-label="Next featured listing"
                      className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:text-white hover:border-white/50 transition-colors cursor-pointer"
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* DYNAMIC RESULTS AREA                                               */}
        {/* ------------------------------------------------------------------ */}
        <div aria-live="polite">
          <AnimatePresence mode="wait">
            {showBriefsMode ? (
              <motion.section
                key={`briefs-${activeNiche}-${viewMode}-${sortMode}`}
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: PREMIUM_EASE }}
                aria-label="Open campaign briefs"
              >
                {filteredBriefs.length === 0 ? (
                  <EmptyState
                    icon={Briefcase}
                    title="No open briefs match your filters"
                    description="Clear your search query or switch niches to view all active funded briefs."
                    onReset={handleResetFilters}
                  />
                ) : viewMode === 'linkedin' ? (
                  <div className="border-t border-hairline overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[760px]">
                      <thead>
                        <tr className="border-b border-hairline text-[11px] font-medium text-[#86868b]">
                          <th className="py-3 pr-4 font-medium">Campaign &amp; Brand</th>
                          <th className="py-3 px-4 font-medium">Deliverables</th>
                          <th className="py-3 px-4 font-medium text-right">Spots</th>
                          <th className="py-3 px-4 font-medium text-right">Budget</th>
                          <th className="py-3 pl-4 font-medium text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredBriefs.map((brief, idx) => {
                          const alreadyPitched = pitches.some(
                            (p) => p.briefId === brief.id
                          );
                          const drawerItem = mapBriefToExploreItem(brief, idx);
                          return (
                            <tr
                              key={brief.id}
                              onClick={() => setPreviewItemId(drawerItem.id)}
                              className="group border-b border-hairline hover:bg-white transition-colors cursor-pointer"
                            >
                              <td className="py-4 pr-4">
                                <div className="text-[11px] text-[#3e6b48] mb-0.5">
                                  {brief.brand} · {brief.niche}
                                </div>
                                <div className="text-sm font-semibold text-ink group-hover:underline underline-offset-4">
                                  {brief.title}
                                </div>
                              </td>
                              <td className="py-4 px-4 text-xs text-ink-muted max-w-[260px] truncate">
                                {brief.deliverables}
                              </td>
                              <td className="py-4 px-4 text-right font-tabular text-xs text-ink">
                                {brief.spotsFilled}/{brief.spotsTotal} filled
                              </td>
                              <td className="py-4 px-4 text-right font-tabular text-sm font-semibold text-ink">
                                {formatCurrency(brief.budget)}
                              </td>
                              <td className="py-4 pl-4 text-right">
                                {isBrandUser ? (
                                  <Link
                                    href="/brand-deals"
                                    onClick={(e) => e.stopPropagation()}
                                    className="inline-flex items-center px-3.5 py-1.5 rounded-full border border-hairline bg-canvas text-ink-muted hover:text-ink text-xs font-medium whitespace-nowrap transition-colors"
                                  >
                                    Brand view
                                  </Link>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setSelectedBrief(brief);
                                    }}
                                    className={cn(
                                      'px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer',
                                      alreadyPitched
                                        ? 'border border-hairline bg-white text-ink hover:border-ink'
                                        : 'bg-ink text-white hover:bg-[#333336]'
                                    )}
                                  >
                                    {alreadyPitched ? 'Edit pitch' : 'Pitch'}
                                  </button>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div
                    className={cn(
                      'grid gap-6',
                      viewMode === 'cards'
                        ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
                        : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                    )}
                  >
                    {filteredBriefs.map((brief, idx) => {
                      const alreadyPitched = pitches.some(
                        (p) => p.briefId === brief.id
                      );
                      const mapped = mapBriefToExploreItem(brief, idx);
                      const fillRatio =
                        brief.spotsTotal > 0
                          ? Math.min(100, Math.round((brief.spotsFilled / brief.spotsTotal) * 100))
                          : 0;
                      return (
                        <article
                          key={brief.id}
                          onClick={() => setPreviewItemId(mapped.id)}
                          className="cursor-pointer group flex flex-col justify-between bg-white rounded-2xl border border-hairline overflow-hidden hover:border-ink/40 transition-colors card-hover-lift"
                        >
                          <div>
                            <div className="relative aspect-[16/10] w-full overflow-hidden bg-panel">
                              <SafeImage
                                src={mapped.image}
                                alt={brief.title}
                                fill
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                                fallbackLabel={mapped.initials}
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white font-tabular">
                                <span>{brief.brand}</span>
                                <span>{formatCurrency(brief.budget)}</span>
                              </div>
                            </div>

                            <div className="p-5 space-y-3">
                              <div className="flex items-center justify-between gap-2 text-xs text-ink-muted">
                                <span className="truncate">{brief.niche}</span>
                                <span className="font-tabular shrink-0 text-[#3e6b48]">
                                  {alreadyPitched ? 'Pitch sent' : brief.status}
                                </span>
                              </div>

                              <h2 className="font-display text-[19px] font-medium tracking-[-0.015em] leading-[1.25] text-ink">
                                {brief.title}
                              </h2>

                              <p className="text-[13px] text-ink-muted leading-relaxed line-clamp-2">
                                {brief.description}
                              </p>

                              {/* Subtle fill indicator */}
                              <div className="pt-2 space-y-1.5">
                                <div className="flex items-center justify-between text-[11px] font-tabular text-ink-muted">
                                  <span>{brief.deliverables}</span>
                                  <span className="text-ink shrink-0 ml-2">
                                    {brief.spotsFilled}/{brief.spotsTotal} filled
                                  </span>
                                </div>
                                <div className="h-[2px] w-full bg-hairline overflow-hidden rounded-full">
                                  <div
                                    className="h-full bg-ink transition-all duration-300"
                                    style={{ width: `${fillRatio}%` }}
                                  />
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="px-5 py-4 border-t border-hairline flex items-center justify-between gap-3">
                            <span className="text-xs font-tabular text-ink-muted truncate">
                              {brief.timeline}
                            </span>
                            {isBrandUser ? (
                              <Link
                                href="/brand-deals"
                                onClick={(e) => e.stopPropagation()}
                                className="px-4 py-1.5 rounded-full border border-hairline bg-canvas text-ink-muted hover:text-ink text-xs font-medium whitespace-nowrap transition-colors"
                              >
                                Brand view
                              </Link>
                            ) : (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedBrief(brief);
                                }}
                                className={cn(
                                  'px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors btn-press cursor-pointer',
                                  alreadyPitched
                                    ? 'border border-hairline bg-canvas text-ink hover:border-ink'
                                    : 'bg-ink text-white hover:bg-[#333336]'
                                )}
                              >
                                {alreadyPitched ? 'Edit pitch' : 'Pitch brief'}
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
              >
                <EmptyState
                  icon={SearchX}
                  title="No matching profiles found"
                  description="Try broadening your search terms or clearing the niche filter."
                  onReset={handleResetFilters}
                />
              </motion.section>
            ) : viewMode === 'cards' ? (
              /* ------------------------------------------------------------ */
              /* VIEW 1: EDITORIAL GALLERY CARDS                              */
              /* ------------------------------------------------------------ */
              <motion.section
                key={`gallery-${typeFilter}-${activeNiche}-${sortMode}`}
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: PREMIUM_EASE }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                aria-label="Directory gallery"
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
                      onClick={() => setPreviewItemId(item.id)}
                      className="group cursor-pointer flex flex-col justify-between bg-white rounded-2xl border border-hairline overflow-hidden hover:border-ink/40 transition-colors card-hover-lift"
                    >
                      <div>
                        {/* Clean Photographic Plate */}
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-panel">
                          <SafeImage
                            src={item.image}
                            alt={item.name}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                            fallbackLabel={item.initials}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                          <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white font-tabular">
                            <span>{item.location}</span>
                            <span>{item.meta1}</span>
                          </div>
                        </div>

                        {/* Unboxed Editorial Copy */}
                        <div className="p-5 space-y-3">
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <div className="flex items-center gap-1.5 min-w-0">
                              <span
                                className={cn('font-medium shrink-0', getEntityTextColor(item))}
                              >
                                {getEntityLabel(item)}
                              </span>
                              <span aria-hidden="true" className="text-[#86868b]">
                                ·
                              </span>
                              <span className="text-ink-muted truncate">
                                {item.nicheLabel}
                              </span>
                            </div>

                            {item.type === 'brief' ? (
                              <span className="font-tabular text-xs font-medium text-[#8c5f21] shrink-0">
                                {item.rating} filled
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 font-tabular text-xs font-medium text-ink shrink-0">
                                <Star className="w-3 h-3 fill-ink text-ink shrink-0" />
                                <span>{cleanRatingNumber(item.rating)}</span>
                                <span className="text-[#86868b]">
                                  ({item.reviewCount})
                                </span>
                              </span>
                            )}
                          </div>

                          <div className="space-y-1">
                            <div className="flex items-center gap-1.5 min-w-0">
                              <h2 className="font-display text-[19px] font-medium tracking-[-0.015em] text-ink truncate">
                                {item.name}
                              </h2>
                              {isItemVerified(item) && (
                                <BadgeCheck
                                  className="w-4 h-4 text-[#3e6b48] shrink-0"
                                  aria-label="Verified"
                                />
                              )}
                              {item.badgeLeft === 'New' && (
                                <span className="text-[11px] font-medium text-[#8c5f21] shrink-0">
                                  · New
                                </span>
                              )}
                            </div>
                            <p className="font-tabular text-xs text-[#86868b]">
                              {item.handle}
                            </p>
                          </div>

                          <p className="text-[13px] text-ink-muted leading-relaxed line-clamp-2">
                            {item.bio}
                          </p>
                        </div>
                      </div>

                      {/* Bottom Hairline Metadata + Action */}
                      <div className="px-5 py-4 border-t border-hairline flex items-center justify-between gap-3">
                        <div className="min-w-0 flex items-center gap-3 text-xs">
                          <div className="min-w-0">
                            <span className="block text-[10px] text-[#86868b]">
                              {item.meta2Label}
                            </span>
                            <span className="font-tabular font-medium text-ink truncate block max-w-[115px]">
                              {item.meta2}
                            </span>
                          </div>
                          <span aria-hidden="true" className="h-6 w-px bg-hairline shrink-0" />
                          <div className="min-w-0">
                            <span className="block text-[10px] text-[#86868b]">
                              {item.meta3Label}
                            </span>
                            <span className="font-tabular font-medium text-[#3e6b48] truncate block max-w-[100px]">
                              {item.meta3}
                            </span>
                          </div>
                        </div>

                        {isBriefItem && item.briefData ? (
                          isBrandUser ? (
                            <Link
                              href="/brand-deals"
                              onClick={(e) => e.stopPropagation()}
                              className="px-3.5 py-1.5 rounded-full border border-hairline bg-canvas text-ink-muted hover:text-ink text-xs font-medium whitespace-nowrap transition-colors shrink-0"
                            >
                              Brand view
                            </Link>
                          ) : (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedBrief(item.briefData ?? null);
                              }}
                              className={cn(
                                'px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors btn-press shrink-0 cursor-pointer',
                                alreadyPitched
                                  ? 'border border-hairline bg-canvas text-ink hover:border-ink'
                                  : 'bg-ink text-white hover:bg-[#333336]'
                              )}
                            >
                              {alreadyPitched ? 'Edit pitch' : 'Pitch'}
                            </button>
                          )
                        ) : (
                          <Link
                            href={getProfileHref(item)}
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-ink hover:bg-[#333336] text-white text-xs font-semibold transition-colors btn-press whitespace-nowrap shrink-0"
                          >
                            <span>Open</span>
                            <ArrowUpRight className="w-3 h-3" />
                          </Link>
                        )}
                      </div>
                    </article>
                  );
                })}
              </motion.section>
            ) : viewMode === 'pinterest' ? (
              /* ------------------------------------------------------------ */
              /* VIEW 2: PHOTO-FORWARD LOOKBOOK MASONRY                       */
              /* ------------------------------------------------------------ */
              <motion.section
                key={`lookbook-${typeFilter}-${activeNiche}-${sortMode}`}
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: PREMIUM_EASE }}
                className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
                aria-label="Visual lookbook"
              >
                {filteredDirectory.map((item, idx) => {
                  const heightClass =
                    idx % 3 === 0
                      ? 'h-[380px]'
                      : idx % 3 === 1
                        ? 'h-[300px]'
                        : 'h-[340px]';
                  return (
                    <article
                      key={item.id}
                      onClick={() => setPreviewItemId(item.id)}
                      className="break-inside-avoid cursor-pointer group relative rounded-2xl overflow-hidden bg-panel border border-hairline"
                    >
                      <div className={cn('relative w-full overflow-hidden', heightClass)}>
                        <SafeImage
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover object-top group-hover:scale-[1.04] transition-transform duration-500"
                          fallbackLabel={item.initials}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                        {/* Quiet top edge text */}
                        <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-xs text-white/90">
                          <span className="font-medium drop-shadow-sm">
                            {getEntityLabel(item)}
                          </span>
                          <span className="font-tabular drop-shadow-sm">
                            {item.meta1}
                          </span>
                        </div>

                        {/* Measured scrim caption */}
                        <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5 min-w-0">
                              <h2 className="font-display text-lg font-medium tracking-[-0.01em] truncate">
                                {item.name}
                              </h2>
                              {isItemVerified(item) && (
                                <BadgeCheck className="w-4 h-4 text-[#b7c4a2] shrink-0" />
                              )}
                            </div>
                            <span className="font-tabular text-xs text-white/90 shrink-0">
                              {item.type === 'brief'
                                ? `${item.rating} filled`
                                : `${cleanRatingNumber(item.rating)} ★`}
                            </span>
                          </div>
                          <div className="flex items-center justify-between gap-2 text-xs text-white/75">
                            <span className="truncate">
                              {item.nicheLabel} · {item.location}
                            </span>
                            <span className="inline-flex items-center gap-0.5 text-white opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                              <span>Inspect</span>
                              <ArrowUpRight className="w-3 h-3" />
                            </span>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </motion.section>
            ) : (
              /* ------------------------------------------------------------ */
              /* VIEW 3: HIGH-DENSITY EDITORIAL LEDGER                        */
              /* ------------------------------------------------------------ */
              <motion.section
                key={`ledger-${typeFilter}-${activeNiche}-${sortMode}`}
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: PREMIUM_EASE }}
                className="border-t border-hairline overflow-x-auto"
                aria-label="Directory ledger table"
              >
                <table className="w-full text-left border-collapse min-w-[820px]">
                  <thead>
                    <tr className="border-b border-hairline text-[11px] font-medium text-[#86868b]">
                      <th className="py-3 pr-4 font-medium">Profile</th>
                      <th className="py-3 px-4 font-medium">Category &amp; Location</th>
                      <th className="py-3 px-4 font-medium">Highlight</th>
                      <th className="py-3 px-4 font-medium text-right">Rating / Fill</th>
                      <th className="py-3 px-4 font-medium text-right">Rate / Budget</th>
                      <th className="py-3 pl-4 font-medium text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredDirectory.map((item) => {
                      const isBriefItem =
                        item.type === 'brief' && Boolean(item.briefData);
                      const alreadyPitched =
                        isBriefItem && item.briefData
                          ? pitches.some((p) => p.briefId === item.briefData?.id)
                          : false;

                      return (
                        <tr
                          key={item.id}
                          onClick={() => setPreviewItemId(item.id)}
                          className="group border-b border-hairline hover:bg-white transition-colors cursor-pointer"
                        >
                          <td className="py-3.5 pr-4">
                            <div className="flex items-center gap-3.5 min-w-0">
                              <div className="relative w-11 h-11 rounded-xl overflow-hidden bg-panel border border-hairline shrink-0">
                                <SafeImage
                                  src={item.image}
                                  alt={item.name}
                                  fill
                                  sizes="44px"
                                  className="object-cover object-top"
                                  fallbackLabel={item.initials}
                                />
                              </div>
                              <div className="min-w-0">
                                <div className="flex items-center gap-1.5">
                                  <span className="text-sm font-semibold text-ink group-hover:underline underline-offset-4 truncate">
                                    {item.name}
                                  </span>
                                  {isItemVerified(item) && (
                                    <BadgeCheck className="w-3.5 h-3.5 text-[#3e6b48] shrink-0" />
                                  )}
                                </div>
                                <div className="font-tabular text-[11px] text-[#86868b] truncate">
                                  {item.handle}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="py-3.5 px-4">
                            <div
                              className={cn(
                                'text-xs font-medium',
                                getEntityTextColor(item)
                              )}
                            >
                              {getEntityLabel(item)} · {item.nicheLabel}
                            </div>
                            <div className="text-[11px] text-[#86868b]">
                              {item.location}
                            </div>
                          </td>
                          <td className="py-3.5 px-4">
                            <div className="font-tabular text-xs text-ink">
                              {item.meta2}
                            </div>
                            <div className="text-[11px] text-[#3e6b48] font-tabular">
                              {item.meta3}
                            </div>
                          </td>
                          <td className="py-3.5 px-4 text-right font-tabular text-xs text-ink">
                            {item.type === 'brief' ? (
                              <span>{item.rating} filled</span>
                            ) : (
                              <span>
                                {cleanRatingNumber(item.rating)} ★{' '}
                                <span className="text-[#86868b]">
                                  ({item.reviewCount})
                                </span>
                              </span>
                            )}
                          </td>
                          <td className="py-3.5 px-4 text-right font-tabular text-[13px] font-semibold text-ink whitespace-nowrap">
                            {item.meta1}
                          </td>
                          <td className="py-3.5 pl-4 text-right">
                            {isBriefItem && item.briefData ? (
                              isBrandUser ? (
                                <Link
                                  href="/brand-deals"
                                  onClick={(e) => e.stopPropagation()}
                                  className="inline-flex items-center px-3.5 py-1.5 rounded-full border border-hairline bg-canvas text-ink-muted hover:text-ink text-xs font-medium whitespace-nowrap transition-colors"
                                >
                                  Brand view
                                </Link>
                              ) : (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedBrief(item.briefData ?? null);
                                  }}
                                  className="px-4 py-1.5 rounded-full bg-ink hover:bg-[#333336] text-white text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
                                >
                                  {alreadyPitched ? 'Edit pitch' : 'Pitch'}
                                </button>
                              )
                            ) : (
                              <Link
                                href={getProfileHref(item)}
                                onClick={(e) => e.stopPropagation()}
                                className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-ink hover:bg-[#333336] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                              >
                                <span>Profile</span>
                                <ArrowUpRight className="w-3 h-3" />
                              </Link>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </motion.section>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* -------------------------------------------------------------------- */}
      {/* SLIDE-OVER DOSSIER DRAWER                                            */}
      {/* -------------------------------------------------------------------- */}
      <AnimatePresence>
        {previewItem && (
          <div
            className="fixed inset-0 z-50 flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-label={`${previewItem.name} dossier`}
          >
            {/* Backdrop */}
            <motion.button
              type="button"
              aria-label="Close dossier"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setPreviewItemId(null)}
              className="absolute inset-0 bg-black/45 backdrop-blur-[2px] cursor-pointer"
            />

            {/* Panel */}
            <motion.aside
              initial={prefersReducedMotion ? { opacity: 0 } : { x: '100%' }}
              animate={prefersReducedMotion ? { opacity: 1 } : { x: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { x: '100%' }}
              transition={{ duration: 0.32, ease: PREMIUM_EASE }}
              className="relative z-10 w-full max-w-[480px] h-full bg-white shadow-2xl flex flex-col overflow-hidden"
            >
              {/* Drawer top controls */}
              <div className="px-6 py-4 border-b border-hairline flex items-center justify-between gap-4 shrink-0">
                <div className="flex items-center gap-2 text-xs font-tabular text-ink-muted">
                  <span>{getEntityLabel(previewItem)}</span>
                  {activeDrawerList.length > 1 && previewIndex >= 0 && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>
                        {previewIndex + 1} of {activeDrawerList.length}
                      </span>
                    </>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  {activeDrawerList.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          const prevIdx =
                            (previewIndex - 1 + activeDrawerList.length) %
                            activeDrawerList.length;
                          setPreviewItemId(activeDrawerList[prevIdx].id);
                        }}
                        aria-label="Previous listing"
                        className="w-8 h-8 rounded-full border border-hairline hover:border-ink flex items-center justify-center text-ink-muted hover:text-ink transition-colors cursor-pointer"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const nextIdx =
                            (previewIndex + 1) % activeDrawerList.length;
                          setPreviewItemId(activeDrawerList[nextIdx].id);
                        }}
                        aria-label="Next listing"
                        className="w-8 h-8 rounded-full border border-hairline hover:border-ink flex items-center justify-center text-ink-muted hover:text-ink transition-colors cursor-pointer"
                      >
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={() => setPreviewItemId(null)}
                    aria-label="Close drawer"
                    className="w-8 h-8 rounded-full hover:bg-panel flex items-center justify-center text-ink-muted hover:text-ink transition-colors cursor-pointer ml-1"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Scrollable dossier body */}
              <div className="flex-1 overflow-y-auto">
                <div className="relative h-64 w-full bg-panel overflow-hidden">
                  <SafeImage
                    src={previewItem.image}
                    alt={previewItem.name}
                    fill
                    sizes="480px"
                    className="object-cover object-top"
                    fallbackLabel={previewItem.initials}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
                  <div className="absolute bottom-4 left-6 right-6 text-white">
                    <div className="text-xs text-white/80 mb-1">
                      {previewItem.nicheLabel} · {previewItem.location}
                    </div>
                    <div className="flex items-center gap-2">
                      <h2 className="font-display text-2xl font-medium tracking-[-0.02em] truncate">
                        {previewItem.name}
                      </h2>
                      {isItemVerified(previewItem) && (
                        <BadgeCheck className="w-5 h-5 text-[#b7c4a2] shrink-0" />
                      )}
                    </div>
                  </div>
                </div>

                <div className="p-6 space-y-6">
                  <div className="flex items-center justify-between gap-4 text-xs border-b border-hairline pb-4">
                    <span className="font-tabular text-ink-muted">
                      {previewItem.handle}
                    </span>
                    {previewItem.type === 'brief' ? (
                      <span className="font-tabular text-[#8c5f21] font-medium">
                        {previewItem.rating} spots filled
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 font-tabular font-medium text-ink">
                        <Star className="w-3.5 h-3.5 fill-ink text-ink shrink-0" />
                        <span>{cleanRatingNumber(previewItem.rating)}</span>
                        <span className="text-[#86868b]">
                          ({previewItem.reviewCount} reviews)
                        </span>
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-ink-muted leading-relaxed">
                    {previewItem.bio}
                  </p>

                  {/* Hairline metric ledger */}
                  <div className="border-t border-b border-hairline divide-y divide-hairline">
                    <div className="py-3 flex items-center justify-between gap-4 text-xs">
                      <span className="text-[#86868b]">{previewItem.meta1Label}</span>
                      <span className="font-tabular font-semibold text-ink">
                        {previewItem.meta1}
                      </span>
                    </div>
                    <div className="py-3 flex items-center justify-between gap-4 text-xs">
                      <span className="text-[#86868b]">{previewItem.meta2Label}</span>
                      <span className="font-tabular font-medium text-ink text-right">
                        {previewItem.meta2}
                      </span>
                    </div>
                    <div className="py-3 flex items-center justify-between gap-4 text-xs">
                      <span className="text-[#86868b]">{previewItem.meta3Label}</span>
                      <span className="font-tabular font-medium text-[#3e6b48]">
                        {previewItem.meta3}
                      </span>
                    </div>
                  </div>

                  {/* Active briefs for brand profiles */}
                  {previewItem.type === 'brand' && previewBrandBriefs.length > 0 && (
                    <div className="space-y-3">
                      <h3 className="text-xs font-medium text-[#86868b]">
                        Active campaign briefs
                      </h3>
                      <div className="divide-y divide-hairline border-t border-b border-hairline">
                        {previewBrandBriefs.map((b) => (
                          <div
                            key={b.id}
                            className="py-3 flex items-center justify-between gap-3"
                          >
                            <div className="min-w-0">
                              <div className="text-xs font-semibold text-ink truncate">
                                {b.title}
                              </div>
                              <div className="text-[11px] font-tabular text-ink-muted truncate">
                                {b.deliverables}
                              </div>
                            </div>
                            <span className="font-tabular text-xs font-semibold text-ink shrink-0">
                              {formatCurrency(b.budget)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Brief details when inspecting an open brief */}
                  {previewItem.type === 'brief' && previewItem.briefData && (
                    <div className="space-y-2 text-xs">
                      <div className="text-[#86868b]">Usage &amp; timeline</div>
                      <p className="text-ink leading-relaxed">
                        {previewItem.briefData.timeline} ·{' '}
                        {previewItem.briefData.usageRights}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Sticky bottom actions */}
              <div className="p-5 border-t border-hairline bg-canvas/70 flex items-center gap-3 shrink-0">
                <Link
                  href={getProfileHref(previewItem)}
                  onClick={() => setPreviewItemId(null)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-3 px-4 rounded-full bg-ink hover:bg-[#333336] text-white text-xs font-semibold transition-colors btn-press whitespace-nowrap"
                >
                  <span>
                    {previewItem.type === 'brief'
                      ? 'View all briefs'
                      : 'Open full profile'}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>

                {canSendBriefToCreator(previewItem) && (
                  <button
                    type="button"
                    onClick={() => handlePreviewPrimaryAction(previewItem)}
                    className="px-5 py-3 rounded-full border border-hairline bg-white hover:border-ink text-ink text-xs font-semibold transition-colors btn-press whitespace-nowrap cursor-pointer"
                  >
                    Send brief
                  </button>
                )}

                {canPitchBrand(previewItem) && (
                  <button
                    type="button"
                    onClick={() => handlePreviewPrimaryAction(previewItem)}
                    className="px-5 py-3 rounded-full border border-hairline bg-white hover:border-ink text-ink text-xs font-semibold transition-colors btn-press whitespace-nowrap cursor-pointer"
                  >
                    Pitch brief
                  </button>
                )}
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {!isBrandUser && (
        <BriefPitchModal brief={selectedBrief} onClose={() => setSelectedBrief(null)} />
      )}
      {!isCreatorUser && (
        <SendBriefModal
          creator={selectedCreator}
          onClose={() => setSelectedCreator(null)}
        />
      )}
    </div>
  );
}

function EmptyState({
  icon: Icon,
  title,
  description,
  onReset,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  onReset: () => void;
}) {
  return (
    <div className="py-20 px-6 text-center border-t border-b border-hairline space-y-3">
      <Icon className="w-8 h-8 text-[#86868b] mx-auto" />
      <h2 className="font-display text-xl font-medium text-ink">{title}</h2>
      <p className="text-sm text-ink-muted max-w-md mx-auto">{description}</p>
      <div className="pt-2">
        <button
          type="button"
          onClick={onReset}
          className="px-5 py-2.5 rounded-full bg-ink text-white text-xs font-semibold hover:bg-[#333336] transition-colors btn-press cursor-pointer"
        >
          Reset filters
        </button>
      </div>
    </div>
  );
}
