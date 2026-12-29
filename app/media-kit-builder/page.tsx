'use client';

import Link from 'next/link';
import { useState } from 'react';
import { BadgeCheck } from 'lucide-react';
import { useCollabs } from '@/components/CollabsProvider';
import { RoleMismatchGuard } from '@/components/RoleMismatchGuard';
import { SafeImage } from '@/components/SafeImage';
import { AnimatedCollapse, Reveal } from '@/components/motion/MotionPrimitives';

export default function MediaKitBuilderPage() {
  const { mediaKitProfile, saveMediaKitProfile, joinedProfile } = useCollabs();
  const [displayName, setDisplayName] = useState(mediaKitProfile.displayName);
  const [handle, setHandle] = useState(mediaKitProfile.handle);
  const [taglineLocation, setTaglineLocation] = useState(mediaKitProfile.taglineLocation);
  const [tiktokReelRate, setTiktokReelRate] = useState(mediaKitProfile.tiktokReelRate);
  const [storySequenceRate, setStorySequenceRate] = useState(mediaKitProfile.storySequenceRate);
  const [saved, setSaved] = useState(false);

  const initials = displayName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('') || 'ML';

  const normalizedSlug = handle.replace(/^@/, '').trim() || 'mayalin';

  const handlePublish = () => {
    saveMediaKitProfile({
      displayName: displayName.trim() || 'Maya Lin',
      handle: `@${normalizedSlug}`,
      taglineLocation: taglineLocation.trim() || 'Skincare & Everyday Minimalism · Los Angeles',
      tiktokReelRate: tiktokReelRate.trim() || '$2,800',
      storySequenceRate: storySequenceRate.trim() || '$1,150',
    });
    setSaved(true);
  };

  if (joinedProfile?.role === 'brand') {
    return (
      <RoleMismatchGuard
        requiredRole="creator"
        title="Media Kit Builder is for creators"
        description="Creator media kits and rate cards are managed by creator accounts. Use Brand Console to review creator profiles and manage your campaign briefs."
      />
    );
  }

  return (
    <div className="pt-12 sm:pt-16 pb-20">
      <section className="max-w-[1280px] mx-auto px-6 sm:px-8">
        <Reveal immediate y={16} className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-semibold tracking-[0.08em] text-ink-muted block mb-3">
              Media Kit Builder
            </span>
            <h1 className="font-display text-[clamp(2.2rem,4vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-ink headline-balance mb-2">
              Build your live-synced media kit
            </h1>
            <p className="text-ink-muted max-w-2xl">
              Customize your bio and package rates—your verified audience stats stay updated
              automatically.
            </p>
          </div>
          <Link
            href="/marketplace"
            className="text-sm font-medium text-ink nav-link-underline py-0.5 whitespace-nowrap shrink-0"
          >
            Browse Open Briefs →
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* EDITOR */}
          <Reveal immediate delay={0.08} y={20} className="lg:col-span-5 bg-card rounded-3xl p-7 sm:p-8 border border-hairline flex flex-col gap-5">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="mk-input-name" className="text-xs font-semibold text-ink-muted">
                Display Name
              </label>
              <input
                id="mk-input-name"
                type="text"
                value={displayName}
                onChange={(e) => {
                  setDisplayName(e.target.value);
                  setSaved(false);
                }}
                className="w-full rounded-xl border border-hairline bg-canvas px-4 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="mk-input-handle" className="text-xs font-semibold text-ink-muted">
                Public Handle
              </label>
              <input
                id="mk-input-handle"
                type="text"
                value={handle}
                onChange={(e) => {
                  setHandle(e.target.value);
                  setSaved(false);
                }}
                className="w-full rounded-xl border border-hairline bg-canvas px-4 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="mk-input-sub" className="text-xs font-semibold text-ink-muted">
                Tagline &amp; Location
              </label>
              <input
                id="mk-input-sub"
                type="text"
                value={taglineLocation}
                onChange={(e) => {
                  setTaglineLocation(e.target.value);
                  setSaved(false);
                }}
                className="w-full rounded-xl border border-hairline bg-canvas px-4 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="mk-input-rate1" className="text-xs font-semibold text-ink-muted">
                  TikTok + Reel Rate
                </label>
                <input
                  id="mk-input-rate1"
                  type="text"
                  value={tiktokReelRate}
                  onChange={(e) => {
                    setTiktokReelRate(e.target.value);
                    setSaved(false);
                  }}
                  className="w-full rounded-xl border border-hairline bg-canvas px-4 py-2.5 text-sm font-tabular text-ink focus:border-ink focus:outline-none"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="mk-input-rate2" className="text-xs font-semibold text-ink-muted">
                  Story Sequence
                </label>
                <input
                  id="mk-input-rate2"
                  type="text"
                  value={storySequenceRate}
                  onChange={(e) => {
                    setStorySequenceRate(e.target.value);
                    setSaved(false);
                  }}
                  className="w-full rounded-xl border border-hairline bg-canvas px-4 py-2.5 text-sm font-tabular text-ink focus:border-ink focus:outline-none"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={handlePublish}
              className="bg-ink text-white py-3 px-6 rounded-full text-sm font-medium mt-2 hover:bg-ink/90 btn-press"
            >
              Publish Media Kit
            </button>

            <AnimatedCollapse open={saved}>
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-medium px-4 py-3 rounded-xl">
                Media kit published at collabs.io/@{normalizedSlug}
              </div>
            </AnimatedCollapse>
          </Reveal>

          {/* LIVE PREVIEW */}
          <Reveal immediate delay={0.14} y={20} className="lg:col-span-7 bg-panel rounded-3xl p-7 sm:p-8 border border-hairline flex flex-col gap-6">
            <div className="flex justify-between items-center text-xs text-ink-muted">
              <span className="font-tabular">collabs.io/@{normalizedSlug}</span>
              <span className="text-emerald-700 font-semibold">Verified Live Stats</span>
            </div>

            <div className="bg-card rounded-2xl p-6 sm:p-7 border border-hairline flex flex-col gap-6">
              <div className="flex items-center gap-4">
                <div className="relative w-14 h-14 rounded-full overflow-hidden border border-hairline bg-panel shrink-0">
                  <SafeImage
                    src="/images/creator-maya-lin.jpg"
                    alt={displayName || 'Maya Lin'}
                    fill
                    sizes="56px"
                    className="object-cover object-top"
                    fallbackLabel={initials}
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <div className="font-display font-bold text-lg text-ink truncate">
                      {displayName || 'Maya Lin'}
                    </div>
                    <BadgeCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                  </div>
                  <div className="text-sm text-ink-muted truncate">{taglineLocation}</div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 bg-panel p-5 rounded-xl border border-hairline">
                <div>
                  <div className="font-tabular text-xl font-bold text-ink">420K</div>
                  <div className="text-xs text-ink-muted">Followers</div>
                </div>
                <div>
                  <div className="font-tabular text-xl font-bold text-ink">6.8%</div>
                  <div className="text-xs text-ink-muted">Engagement</div>
                </div>
                <div>
                  <div className="font-tabular text-xl font-bold text-ink">4.9x</div>
                  <div className="text-xs text-ink-muted">Avg. ROAS</div>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <div className="flex justify-between items-center p-4 rounded-xl border border-hairline gap-4">
                  <span className="text-sm font-medium text-ink">
                    1× TikTok + 1× IG Reel Bundle
                  </span>
                  <span className="font-tabular font-bold text-sm text-ink shrink-0">
                    {tiktokReelRate}
                  </span>
                </div>
                <div className="flex justify-between items-center p-4 rounded-xl border border-hairline gap-4">
                  <span className="text-sm font-medium text-ink">4-Frame Story Sequence</span>
                  <span className="font-tabular font-bold text-sm text-ink shrink-0">
                    {storySequenceRate}
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
