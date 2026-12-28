'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useCollabs } from './CollabsProvider';

const NAV_ITEMS = [
  { label: 'For Creators', href: '/for-creators' },
  { label: 'For Brands', href: '/for-brands' },
  { label: 'Marketplace', href: '/marketplace' },
  { label: 'Collab Flow', href: '/collab-flow' },
  { label: 'Payouts', href: '/payouts' },
];

export function Navbar() {
  const pathname = usePathname();
  const { joinedProfile, openJoinModal } = useCollabs();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-40 border-b border-hairline/80 bg-canvas/85 backdrop-blur-md">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8 h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand wordmark */}
        <Link
          href="/"
          className="font-display text-[20px] font-bold tracking-[-0.04em] text-ink whitespace-nowrap shrink-0"
        >
          Collabs
        </Link>

        {/* Zone 2: 5 clean single-line navigation links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-6 lg:gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative text-sm tracking-tight transition-colors whitespace-nowrap shrink-0 py-1 ${
                  isActive
                    ? 'font-semibold text-ink'
                    : 'font-medium text-ink-muted hover:text-ink'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-[2px] h-[1.5px] bg-ink"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          {joinedProfile ? (
            <button
              type="button"
              onClick={() => openJoinModal(joinedProfile.role)}
              className="hidden sm:inline-flex items-center justify-center bg-ink text-white px-4 py-2 rounded-full text-[14px] font-medium hover:bg-ink/90 active:opacity-85 transition-colors whitespace-nowrap shrink-0"
            >
              {joinedProfile.name.split(' ')[0]}
            </button>
          ) : (
            <Link
              href="/start-as-creator"
              className="hidden sm:inline-flex items-center justify-center bg-ink text-white px-4 py-2 rounded-full text-[14px] font-medium hover:bg-ink/90 active:opacity-85 transition-colors whitespace-nowrap shrink-0"
            >
              Join Collabs
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-ink hover:bg-panel transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-hairline bg-canvas px-6 py-5 flex flex-col gap-3">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`py-2 text-base transition-colors ${
                  isActive ? 'font-semibold text-ink' : 'font-medium text-ink-muted'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/creator-deals"
            onClick={() => setMobileOpen(false)}
            className="py-2 text-base font-medium text-ink-muted"
          >
            Open Deals &amp; Brand Ratings
          </Link>
          <Link
            href="/brand-deals"
            onClick={() => setMobileOpen(false)}
            className="py-2 text-base font-medium text-ink-muted"
          >
            Creator Pitches &amp; Ratings
          </Link>
          <Link
            href="/start-as-creator"
            onClick={() => setMobileOpen(false)}
            className="mt-2 w-full py-3 rounded-full bg-ink text-white text-sm font-medium text-center"
          >
            {joinedProfile ? joinedProfile.name : 'Join Collabs'}
          </Link>
        </div>
      )}
    </header>
  );
}
