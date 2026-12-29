'use client';

import Link from 'next/link';
import { useCollabs } from './CollabsProvider';

export function Footer() {
  const { joinedProfile } = useCollabs();

  return (
    <footer className="w-full border-t border-hairline bg-canvas mt-auto py-12">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-8">
            <Link
              href="/"
              className="font-display text-[20px] font-bold tracking-[-0.04em] text-ink whitespace-nowrap"
            >
              Collabs
            </Link>
            <span className="text-sm text-ink-muted">
              © 2026 Collabs Inc. Built for creators and brands.
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-muted">
            {!joinedProfile && (
              <>
                <Link href="/start-as-creator" className="hover:text-ink transition-colors whitespace-nowrap py-0.5 nav-link-underline">
                  Start as Creator
                </Link>
                <Link href="/hire-creators" className="hover:text-ink transition-colors whitespace-nowrap py-0.5 nav-link-underline">
                  Hire Creators
                </Link>
              </>
            )}
            {(!joinedProfile || joinedProfile.role === 'creator') && (
              <Link href="/creator-deals" className="hover:text-ink transition-colors whitespace-nowrap py-0.5 nav-link-underline">
                Creator Deals
              </Link>
            )}
            {(!joinedProfile || joinedProfile.role === 'brand') && (
              <>
                <Link href="/brand-deals" className="hover:text-ink transition-colors whitespace-nowrap py-0.5 nav-link-underline">
                  Brand Console
                </Link>
                {joinedProfile?.role === 'brand' && (
                  <Link href="/hire-creators" className="hover:text-ink transition-colors whitespace-nowrap py-0.5 nav-link-underline">
                    Post Brief
                  </Link>
                )}
              </>
            )}
            {(!joinedProfile || joinedProfile.role === 'creator') && (
              <Link href="/media-kit-builder" className="hover:text-ink transition-colors whitespace-nowrap py-0.5 nav-link-underline">
                Media Kit Builder
              </Link>
            )}
            {joinedProfile && (
              <Link href="/collab-flow" className="hover:text-ink transition-colors whitespace-nowrap py-0.5 nav-link-underline">
                Collab Flow
              </Link>
            )}
            {(!joinedProfile || joinedProfile.role === 'creator') && (
              <Link href="/connect-payout" className="hover:text-ink transition-colors whitespace-nowrap py-0.5 nav-link-underline">
                Connect Payout
              </Link>
            )}
            {joinedProfile?.role === 'brand' && (
              <Link href="/payouts" className="hover:text-ink transition-colors whitespace-nowrap py-0.5 nav-link-underline">
                Billing &amp; Payouts
              </Link>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
