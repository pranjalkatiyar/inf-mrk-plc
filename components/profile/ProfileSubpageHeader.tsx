'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { BadgeCheck, LayoutGrid, MessageSquareQuote, Tag } from 'lucide-react';
import { useCollabs } from '@/components/CollabsProvider';
import { SafeImage } from '@/components/SafeImage';
import { SPRING_SNAPPY } from '@/components/motion/MotionPrimitives';
import type { ProfilePortfolioData } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

export type ProfileSubpageTab = 'grid' | 'packages' | 'reviews';

interface ProfileSubpageHeaderProps {
  profile: ProfilePortfolioData;
  activeTab: ProfileSubpageTab;
  summaryLine: string;
  onRoleChange: (role: 'creator' | 'brand') => void;
}

export function ProfileSubpageHeader({
  profile,
  activeTab,
  summaryLine,
  onRoleChange,
}: ProfileSubpageHeaderProps) {
  const { joinedProfile, showToast } = useCollabs();
  const [inviteSent, setInviteSent] = useState(false);

  const isOwnProfile = Boolean(joinedProfile && joinedProfile.role === profile.role);
  const canInviteCreator =
    profile.role === 'creator' && (!joinedProfile || joinedProfile.role === 'brand');
  const canPitchBrand =
    profile.role === 'brand' && (!joinedProfile || joinedProfile.role === 'creator');

  const tabs = [
    {
      id: 'grid' as const,
      label: profile.tabs.gridLabel,
      href: '/profile',
      icon: LayoutGrid,
    },
    {
      id: 'packages' as const,
      label: profile.tabs.packagesLabel,
      href: '/profile/packages',
      icon: Tag,
    },
    {
      id: 'reviews' as const,
      label: profile.tabs.reviewsLabel,
      href: '/profile/reviews',
      icon: MessageSquareQuote,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Role Switcher Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-hairline">
        <div className="inline-flex items-center p-1 rounded-full bg-panel border border-hairline">
          {(['creator', 'brand'] as const).map((r) => {
            const active = profile.role === r;
            return (
              <button
                key={r}
                type="button"
                onClick={() => {
                  setInviteSent(false);
                  onRoleChange(r);
                }}
                className={cn(
                  'relative px-3.5 py-1 rounded-full text-xs transition-colors capitalize',
                  active
                    ? 'text-white font-semibold'
                    : 'text-ink-muted hover:text-ink font-medium'
                )}
              >
                {active && (
                  <motion.span
                    layoutId={`profile-sub-role-${activeTab}`}
                    transition={SPRING_SNAPPY}
                    className="absolute inset-0 rounded-full bg-ink"
                  />
                )}
                <span className="relative z-10">{r} View</span>
              </button>
            );
          })}
        </div>

        <Link
          href="/profile"
          className="px-3.5 py-1.5 rounded-full bg-[#F7F7F5] border border-hairline hover:border-ink text-xs font-medium text-ink transition-colors"
        >
          Back to Lookbook
        </Link>
      </div>

      {/* Compact Summary Strip */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
        <div className="flex items-center gap-4">
          <div className="rounded-full w-16 h-16 p-[2px] bg-gradient-to-br from-[#111111] via-[#52525B] to-[#111111] shrink-0">
            <div className="w-full h-full rounded-full bg-white p-0.5">
              <div className="relative w-full h-full rounded-full overflow-hidden bg-panel">
                <SafeImage
                  src={profile.avatar}
                  alt={profile.displayName}
                  fill
                  sizes="64px"
                  className="object-cover object-top"
                  fallbackLabel={profile.displayName.slice(0, 2).toUpperCase()}
                />
              </div>
            </div>
          </div>

          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="font-display text-[20px] font-bold tracking-tight text-ink">
                {profile.handle}
              </h1>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-700 text-white text-[11px] font-semibold">
                <BadgeCheck className="w-3 h-3" />
                <span>{profile.ratingBadge}</span>
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-panel border border-hairline text-[11px] font-semibold text-ink">
                {profile.reliabilityBadge}
              </span>
            </div>
            <div className="text-[13px] text-ink-muted truncate">{summaryLine}</div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {isOwnProfile ? (
            <Link
              href="/profile?edit=1"
              className="px-5 py-2 rounded-xl bg-ink hover:bg-zinc-800 text-[13px] font-semibold text-white transition-colors btn-press"
            >
              Edit Profile
            </Link>
          ) : canInviteCreator || canPitchBrand ? (
            <>
              <button
                type="button"
                onClick={() => {
                  setInviteSent(true);
                  showToast(
                    canPitchBrand
                      ? `Pitch sent to ${profile.displayName}.`
                      : `Invitation sent to ${profile.displayName}.`
                  );
                }}
                className={cn(
                  'px-5 py-2 rounded-xl text-[13px] font-semibold text-white transition-colors btn-press',
                  inviteSent ? 'bg-emerald-700' : 'bg-ink hover:bg-zinc-800'
                )}
              >
                {inviteSent ? profile.primaryCtaDone : profile.primaryCta}
              </button>
              <button
                type="button"
                onClick={() =>
                  showToast(`Started message thread with ${profile.displayName}.`)
                }
                className="px-4 py-2 rounded-xl bg-panel hover:bg-hairline text-[13px] font-semibold text-ink transition-colors btn-press"
              >
                {profile.secondaryCta}
              </button>
            </>
          ) : null}
        </div>
      </header>

      {/* Shared Tab Bar */}
      <nav
        aria-label="Profile sections"
        className="border-t border-hairline flex items-center justify-center gap-8 sm:gap-12 overflow-x-auto"
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <Link
              key={tab.id}
              href={tab.href}
              className={cn(
                'relative py-3.5 -mt-px flex items-center gap-2 text-[12px] uppercase tracking-wider whitespace-nowrap transition-colors',
                active
                  ? 'font-semibold text-ink'
                  : 'font-medium text-ink-muted hover:text-ink'
              )}
            >
              {active && (
                <motion.span
                  layoutId="profile-shared-tab-underline"
                  transition={SPRING_SNAPPY}
                  className="absolute top-0 inset-x-0 h-[2px] bg-ink"
                />
              )}
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
