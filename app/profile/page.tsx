'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import {
  BadgeCheck,
  Bookmark,
  LayoutGrid,
  MessageSquareQuote,
  Tag,
} from 'lucide-react';
import { useCollabs } from '@/components/CollabsProvider';
import { ModalShell } from '@/components/ModalShell';
import { SafeImage } from '@/components/SafeImage';
import { Button } from '@/components/ui/button';
import { FormField, Input, Textarea } from '@/components/ui/form-controls';
import { PREMIUM_EASE, Reveal, SPRING_SNAPPY } from '@/components/motion/MotionPrimitives';
import { profileApi } from '@/lib/api/profile';
import type { ProfilePin, ProfilePortfolioData } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

type ProfileTab = 'grid' | 'packages' | 'reviews';

export default function ProfilePage() {
  const router = useRouter();
  const { hydrated, joinedProfile, showToast } = useCollabs();

  const [roleOverride, setRoleOverride] = useState<'creator' | 'brand' | null>(null);
  const effectiveRole: 'creator' | 'brand' =
    roleOverride ?? (joinedProfile?.role === 'brand' ? 'brand' : 'creator');

  const [portfolio, setPortfolio] = useState<ProfilePortfolioData | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [activeTab, setActiveTab] = useState<ProfileTab>('grid');
  const [bookmarked, setBookmarked] = useState(false);
  const [inviteSent, setInviteSent] = useState(false);
  const [selectedPin, setSelectedPin] = useState<ProfilePin | null>(null);

  // Local editable overrides so users can edit dummy profile details live
  const [editOpen, setEditOpen] = useState(false);
  const [edits, setEdits] = useState<
    Partial<
      Record<
        'creator' | 'brand',
        { displayName: string; handle: string; location: string; bio: string }
      >
    >
  >({});
  const [draftName, setDraftName] = useState('');
  const [draftHandle, setDraftHandle] = useState('');
  const [draftLocation, setDraftLocation] = useState('');
  const [draftBio, setDraftBio] = useState('');

  useEffect(() => {
    let active = true;
    profileApi.getProfile(effectiveRole).then((res) => {
      if (!active) return;
      setPortfolio(res.data);
    });
    return () => {
      active = false;
    };
  }, [effectiveRole]);

  const loading = !portfolio || portfolio.role !== effectiveRole;

  // Merge live user details (if signed in) and local edits on top of mock data
  const profileView = useMemo(() => {
    if (!portfolio) return null;
    const savedEdit = edits[effectiveRole];
    const matchesSignedInRole = joinedProfile?.role === effectiveRole;

    const handle =
      savedEdit?.handle ||
      (matchesSignedInRole
        ? joinedProfile.role === 'brand'
          ? `@${(joinedProfile.handleOrCompany || 'brand').toLowerCase().replace(/[^a-z0-9]/g, '') || 'brand'}`
          : joinedProfile.handleOrCompany.startsWith('@')
            ? joinedProfile.handleOrCompany
            : `@${joinedProfile.handleOrCompany}`
        : portfolio.handle);

    const displayName =
      savedEdit?.displayName ||
      (matchesSignedInRole ? joinedProfile.name : portfolio.displayName);

    const bio =
      savedEdit?.bio ||
      (matchesSignedInRole && joinedProfile.role === 'brand' && joinedProfile.brandBio
        ? joinedProfile.brandBio
        : portfolio.bio);

    const location = savedEdit?.location || portfolio.location;

    return {
      ...portfolio,
      handle,
      displayName,
      location,
      bio,
    };
  }, [portfolio, edits, effectiveRole, joinedProfile]);

  const filteredPins = useMemo(() => {
    if (!profileView) return [];
    if (activeCategory === 'all') return profileView.pins;
    return profileView.pins.filter((pin) => pin.category === activeCategory);
  }, [profileView, activeCategory]);

  useEffect(() => {
    if (!profileView) return;
    const onOpenEdit = () => {
      setDraftName(profileView.displayName);
      setDraftHandle(profileView.handle);
      setDraftLocation(profileView.location);
      setDraftBio(profileView.bio);
      setEditOpen(true);
    };
    window.addEventListener('collabs:edit-profile', onOpenEdit);

    const params = new URLSearchParams(window.location.search);
    if (params.get('edit') === '1') {
      params.delete('edit');
      const next = params.toString();
      window.history.replaceState({}, '', `${window.location.pathname}${next ? `?${next}` : ''}`);
      queueMicrotask(onOpenEdit);
    }

    return () => {
      window.removeEventListener('collabs:edit-profile', onOpenEdit);
    };
  }, [profileView]);

  function handleSaveEdit(e: React.FormEvent) {
    e.preventDefault();
    setEdits((prev) => ({
      ...prev,
      [effectiveRole]: {
        displayName: draftName.trim() || profileView?.displayName || '',
        handle: draftHandle.trim() || profileView?.handle || '',
        location: draftLocation.trim() || profileView?.location || '',
        bio: draftBio.trim() || profileView?.bio || '',
      },
    }));
    setEditOpen(false);
    showToast('Profile details updated.');
  }

  function handleHighlightClick(category: string, action?: 'filter' | 'rates' | 'reviews') {
    if (action === 'rates') {
      router.push('/profile/packages');
      return;
    }
    if (action === 'reviews') {
      router.push('/profile/reviews');
      return;
    }
    setActiveTab('grid');
    setActiveCategory(category);
  }

  if (!hydrated || loading || !profileView) {
    return (
      <div className="max-w-[1120px] mx-auto px-6 sm:px-8 py-12 space-y-8">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="w-32 h-32 rounded-full skeleton-shimmer shrink-0" />
          <div className="flex-1 w-full space-y-3">
            <div className="h-8 w-56 rounded-full skeleton-shimmer" />
            <div className="h-5 w-full max-w-md rounded-full skeleton-shimmer" />
            <div className="h-12 w-full max-w-xl rounded-2xl skeleton-shimmer" />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <div className="h-[320px] rounded-2xl skeleton-shimmer" />
          <div className="h-[260px] rounded-2xl skeleton-shimmer" />
          <div className="h-[340px] rounded-2xl skeleton-shimmer" />
        </div>
      </div>
    );
  }

  const onboardingHref =
    effectiveRole === 'brand' ? '/onboarding/brand' : '/onboarding/creator';
  const isOwnProfile = Boolean(joinedProfile && joinedProfile.role === profileView.role);
  const canInviteCreator =
    profileView.role === 'creator' && (!joinedProfile || joinedProfile.role === 'brand');
  const canPitchBrand =
    profileView.role === 'brand' && (!joinedProfile || joinedProfile.role === 'creator');
  const showCrossRoleActions = canInviteCreator || canPitchBrand;

  const openOwnEditModal = () => {
    setDraftName(profileView.displayName);
    setDraftHandle(profileView.handle);
    setDraftLocation(profileView.location);
    setDraftBio(profileView.bio);
    setEditOpen(true);
  };

  const handleCopyProfileLink = () => {
    const slug = profileView.handle.replace(/^@+/, '') || 'profile';
    const url =
      profileView.role === 'brand'
        ? `https://collabs.io/brand/${slug}`
        : `https://collabs.io/${slug}`;
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    showToast('Profile link copied to clipboard.');
  };

  return (
    <div className="min-h-[calc(100vh-68px)] bg-card">
      <div className="max-w-[1120px] w-full mx-auto px-5 sm:px-8 py-8 sm:py-10 space-y-10">
        {/* Compact Role Switcher Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-hairline">
          <div className="inline-flex items-center p-1 rounded-full bg-panel border border-hairline">
            {(['creator', 'brand'] as const).map((r) => {
              const active = effectiveRole === r;
              return (
                <button
                  key={r}
                  type="button"
                  onClick={() => {
                    setRoleOverride(r);
                    setActiveCategory('all');
                    setActiveTab('grid');
                    setInviteSent(false);
                  }}
                  className={cn(
                    'relative px-3.5 py-1 rounded-full text-xs transition-colors capitalize',
                    active ? 'text-white font-semibold' : 'text-ink-muted hover:text-ink font-medium'
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="profile-role-pill"
                      transition={SPRING_SNAPPY}
                      className="absolute inset-0 rounded-full bg-ink"
                    />
                  )}
                  <span className="relative z-10">{r} View</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* INSTAGRAM-INSPIRED CREATOR / BRAND HEADER */}
        <Reveal immediate y={12}>
          <header className="flex flex-col md:flex-row items-start md:items-center gap-8 md:gap-12">
            {/* Avatar with Story Ring */}
            <div className="shrink-0">
              <div className="rounded-full w-28 h-28 sm:w-32 sm:h-32 p-[2.5px] bg-gradient-to-br from-[#111111] via-[#52525B] to-[#111111]">
                <div className="w-full h-full rounded-full bg-white p-1">
                  <div className="relative w-full h-full rounded-full overflow-hidden bg-panel">
                    <SafeImage
                      src={profileView.avatar}
                      alt={profileView.displayName}
                      fill
                      sizes="128px"
                      className="object-cover object-top"
                      fallbackLabel={profileView.displayName.slice(0, 2).toUpperCase()}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Bio + Stats + CTAs */}
            <div className="flex-1 w-full space-y-4">
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                <h1 className="font-display text-[26px] font-bold tracking-tight text-ink">
                  {profileView.handle}
                </h1>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-700 text-white text-[11px] font-semibold">
                  <BadgeCheck className="w-3.5 h-3.5" />
                  <span>{profileView.ratingBadge}</span>
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-panel border border-hairline text-[11px] font-semibold text-ink">
                  {profileView.reliabilityBadge}
                </span>

                <div className="flex items-center gap-2 sm:ml-auto">
                  {isOwnProfile ? (
                    <>
                      <button
                        type="button"
                        onClick={openOwnEditModal}
                        className="px-5 py-2 rounded-xl bg-ink hover:bg-zinc-800 text-[13px] font-semibold text-white transition-colors btn-press"
                      >
                        Edit Profile
                      </button>
                      <button
                        type="button"
                        onClick={handleCopyProfileLink}
                        className="px-4 py-2 rounded-xl bg-panel hover:bg-hairline text-[13px] font-semibold text-ink transition-colors btn-press"
                      >
                        Copy Link
                      </button>
                    </>
                  ) : showCrossRoleActions ? (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          setInviteSent(true);
                          showToast(
                            canPitchBrand
                              ? `Pitch sent to ${profileView.displayName}.`
                              : `Invitation sent to ${profileView.displayName}.`
                          );
                        }}
                        className={cn(
                          'px-5 py-2 rounded-xl text-[13px] font-semibold text-white transition-colors btn-press',
                          inviteSent ? 'bg-emerald-700' : 'bg-ink hover:bg-zinc-800'
                        )}
                      >
                        {inviteSent ? profileView.primaryCtaDone : profileView.primaryCta}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          showToast(`Started message thread with ${profileView.displayName}.`)
                        }
                        className="px-4 py-2 rounded-xl bg-panel hover:bg-hairline text-[13px] font-semibold text-ink transition-colors btn-press"
                      >
                        {profileView.secondaryCta}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setBookmarked((prev) => !prev);
                          showToast(
                            !bookmarked
                              ? `Saved ${profileView.handle} to shortlist.`
                              : `Removed ${profileView.handle} from shortlist.`
                          );
                        }}
                        className={cn(
                          'w-9 h-9 rounded-xl flex items-center justify-center transition-colors btn-press',
                          bookmarked
                            ? 'bg-ink text-white'
                            : 'bg-panel hover:bg-hairline text-ink'
                        )}
                        aria-label={bookmarked ? 'Remove bookmark' : 'Save profile'}
                      >
                        <Bookmark className={cn('w-[18px] h-[18px]', bookmarked && 'fill-current')} />
                      </button>
                    </>
                  ) : null}
                </div>
              </div>

              {/* Metrics Row */}
              <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-[14px]">
                {profileView.stats.map((stat) => (
                  <div key={stat.label}>
                    <span className="font-bold font-tabular text-ink">{stat.value}</span>{' '}
                    <span className="text-ink-muted">{stat.label}</span>
                  </div>
                ))}
              </div>

              {/* Bio */}
              <div className="space-y-1 max-w-2xl">
                <div className="text-[14px] font-semibold text-ink">
                  {profileView.displayName} · {profileView.location}
                </div>
                <p className="text-[13px] text-ink-muted leading-relaxed">
                  {profileView.bio}
                </p>
              </div>
            </div>
          </header>
        </Reveal>

        {/* STORY HIGHLIGHTS / VISUAL FILTER RINGS */}
        <section
          className="flex items-center gap-6 overflow-x-auto pb-2"
          aria-label="Portfolio highlights"
        >
          {profileView.highlights.map((hl) => {
            const isActive =
              hl.action === 'filter' && activeTab === 'grid' && activeCategory === hl.category;
            return (
              <button
                key={hl.id}
                type="button"
                onClick={() => handleHighlightClick(hl.category, hl.action)}
                className="flex flex-col items-center gap-2 shrink-0 group"
              >
                {hl.kind === 'image' && hl.image ? (
                  <div
                    className={cn(
                      'w-16 h-16 rounded-full p-0.5 transition-colors',
                      isActive
                        ? 'border-2 border-ink'
                        : 'border border-hairline group-hover:border-ink'
                    )}
                  >
                    <div className="relative w-full h-full rounded-full overflow-hidden bg-panel">
                      <SafeImage
                        src={hl.image}
                        alt={hl.label}
                        fill
                        sizes="64px"
                        className="object-cover object-top"
                        fallbackLabel={hl.label.slice(0, 2).toUpperCase()}
                      />
                    </div>
                  </div>
                ) : (
                  <div
                    className={cn(
                      'w-16 h-16 rounded-full flex items-center justify-center font-tabular text-[13px] font-bold transition-colors border',
                      hl.tone === 'emerald'
                        ? 'bg-emerald-50 border-emerald-200 group-hover:border-emerald-700 text-emerald-700'
                        : 'bg-panel border-hairline group-hover:border-ink text-ink'
                    )}
                  >
                    {hl.statText}
                  </div>
                )}
                <span
                  className={cn(
                    'text-[11px] transition-colors',
                    isActive
                      ? 'font-semibold text-ink'
                      : 'font-medium text-ink-muted group-hover:text-ink'
                  )}
                >
                  {hl.label}
                </span>
              </button>
            );
          })}
        </section>

        {/* TAB BAR */}
        <div className="border-t border-hairline flex items-center justify-center gap-8 sm:gap-12 overflow-x-auto">
          <button
            type="button"
            onClick={() => setActiveTab('grid')}
            className={cn(
              'relative py-3.5 -mt-px flex items-center gap-2 text-[12px] uppercase tracking-wider whitespace-nowrap transition-colors',
              activeTab === 'grid'
                ? 'font-semibold text-ink'
                : 'font-medium text-ink-muted hover:text-ink'
            )}
          >
            {activeTab === 'grid' && (
              <motion.span
                layoutId="profile-tab-underline"
                transition={SPRING_SNAPPY}
                className="absolute top-0 inset-x-0 h-[2px] bg-ink"
              />
            )}
            <LayoutGrid className="w-4 h-4" />
            <span>{profileView.tabs.gridLabel}</span>
          </button>

          <Link
            href="/profile/packages"
            className="relative py-3.5 -mt-px flex items-center gap-2 text-[12px] uppercase tracking-wider whitespace-nowrap font-medium text-ink-muted hover:text-ink transition-colors"
          >
            <Tag className="w-4 h-4" />
            <span>{profileView.tabs.packagesLabel}</span>
          </Link>

          <Link
            href="/profile/reviews"
            className="relative py-3.5 -mt-px flex items-center gap-2 text-[12px] uppercase tracking-wider whitespace-nowrap font-medium text-ink-muted hover:text-ink transition-colors"
          >
            <MessageSquareQuote className="w-4 h-4" />
            <span>{profileView.tabs.reviewsLabel}</span>
          </Link>
        </div>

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
                className="p-4 rounded-xl bg-[#F7F7F5] border border-hairline hover:border-ink/30 transition-colors space-y-2"
              >
                <div className="font-semibold text-ink">{review.author}</div>
                <p className="text-ink-muted leading-relaxed">“{review.quote}”</p>
              </Link>
            ))}
          </div>
        </section>
      </div>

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

      {/* Live Edit Profile Modal */}
      <ModalShell
        open={editOpen}
        onClose={() => setEditOpen(false)}
        title="Edit Profile Details"
        subtitle="Preview updates immediately. Full channel settings are also available in onboarding."
      >
        <form onSubmit={handleSaveEdit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <FormField id="edit-display-name" label="Display Name">
              <Input
                id="edit-display-name"
                value={draftName}
                onChange={(e) => setDraftName(e.target.value)}
                required
              />
            </FormField>
            <FormField id="edit-handle" label="Handle">
              <Input
                id="edit-handle"
                value={draftHandle}
                onChange={(e) => setDraftHandle(e.target.value)}
                required
              />
            </FormField>
          </div>
          <FormField id="edit-location" label="Location">
            <Input
              id="edit-location"
              value={draftLocation}
              onChange={(e) => setDraftLocation(e.target.value)}
            />
          </FormField>
          <FormField id="edit-bio" label="Bio">
            <Textarea
              id="edit-bio"
              rows={3}
              value={draftBio}
              onChange={(e) => setDraftBio(e.target.value)}
            />
          </FormField>
          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-hairline">
            <Link
              href={onboardingHref}
              className="text-xs font-semibold text-ink underline underline-offset-4"
            >
              Open full onboarding →
            </Link>
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setEditOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" size="sm">
                Save Changes
              </Button>
            </div>
          </div>
        </form>
      </ModalShell>
    </div>
  );
}
