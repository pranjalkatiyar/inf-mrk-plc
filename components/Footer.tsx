'use client';

import Link from 'next/link';
import { useCollabs } from './CollabsProvider';

export function Footer() {
  const { joinedProfile } = useCollabs();

  return (
    <footer className="w-full bg-canvas px-2 pb-2 pt-10 mt-auto">
      <div className="max-w-[1424px] mx-auto bg-[#0a0a0a] rounded-[24px] px-6 sm:px-10 lg:px-[72px] pt-12 lg:pt-[72px] pb-6 flex flex-col gap-10 overflow-hidden">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-12">
          <div className="flex flex-col gap-3">
            <p className="text-[12px] leading-[16px] font-medium uppercase text-[#6e6e73] tracking-[0.02em]">
              Platform
            </p>
            <Link href="/marketplace" className="text-[14px] leading-[18px] text-[#d2d2d7] hover:text-white transition-colors">
              Marketplace
            </Link>
            <Link href="/for-creators" className="text-[14px] leading-[18px] text-[#d2d2d7] hover:text-white transition-colors">
              For Creators
            </Link>
            <Link href="/for-brands" className="text-[14px] leading-[18px] text-[#d2d2d7] hover:text-white transition-colors">
              For Brands
            </Link>
            <Link href="/landing-page-2" className="text-[14px] leading-[18px] text-[#d2d2d7] hover:text-white transition-colors">
              Overview
            </Link>
          </div>

          <div className="flex flex-col gap-3">
            <p className="text-[12px] leading-[16px] font-medium uppercase text-[#6e6e73] tracking-[0.02em]">
              Creators
            </p>
            <Link href="/start-as-creator" className="text-[14px] leading-[18px] text-[#d2d2d7] hover:text-white transition-colors">
              Start as Creator
            </Link>
            <Link href="/creator-deals" className="text-[14px] leading-[18px] text-[#d2d2d7] hover:text-white transition-colors">
              Creator Deals
            </Link>
            <Link href="/media-kit-builder" className="text-[14px] leading-[18px] text-[#d2d2d7] hover:text-white transition-colors">
              Media Kit Builder
            </Link>
            <Link href="/connect-payout" className="text-[14px] leading-[18px] text-[#d2d2d7] hover:text-white transition-colors">
              Connect Payout
            </Link>
          </div>

          <div className="flex flex-col gap-3">
            <p className="text-[12px] leading-[16px] font-medium uppercase text-[#6e6e73] tracking-[0.02em]">
              Brands
            </p>
            <Link href="/hire-creators" className="text-[14px] leading-[18px] text-[#d2d2d7] hover:text-white transition-colors">
              Hire Creators
            </Link>
            <Link href="/brand-deals" className="text-[14px] leading-[18px] text-[#d2d2d7] hover:text-white transition-colors">
              Brand Console
            </Link>
            <Link href="/payouts" className="text-[14px] leading-[18px] text-[#d2d2d7] hover:text-white transition-colors">
              Billing &amp; Payouts
            </Link>
            {joinedProfile && (
              <Link href="/collab-flow" className="text-[14px] leading-[18px] text-[#d2d2d7] hover:text-white transition-colors">
                Collab Flow
              </Link>
            )}
          </div>

          <div className="flex flex-col gap-3">
            <p className="text-[12px] leading-[16px] font-medium uppercase text-[#6e6e73] tracking-[0.02em]">
              Resources
            </p>
            <Link href="/help" className="text-[14px] leading-[18px] text-[#d2d2d7] hover:text-white transition-colors">
              Help Center
            </Link>
            <Link href="/dashboard" className="text-[14px] leading-[18px] text-[#d2d2d7] hover:text-white transition-colors">
              Dashboard
            </Link>
            <Link href="/notifications" className="text-[14px] leading-[18px] text-[#d2d2d7] hover:text-white transition-colors">
              Notifications
            </Link>
          </div>

          <div className="flex flex-col gap-3">
            <p className="text-[12px] leading-[16px] font-medium uppercase text-[#6e6e73] tracking-[0.02em]">
              Account
            </p>
            <Link href="/auth?mode=login" className="text-[14px] leading-[18px] text-[#d2d2d7] hover:text-white transition-colors">
              Sign in
            </Link>
            <Link href="/auth?mode=register" className="text-[14px] leading-[18px] text-[#d2d2d7] hover:text-white transition-colors">
              Join Collabs
            </Link>
            <Link href="/admin" className="text-[14px] leading-[18px] text-[#d2d2d7] hover:text-white transition-colors">
              Admin Console
            </Link>
          </div>
        </div>

        {/* Original Collabs Typographic Wordmark */}
        <div
          className="flex justify-center items-baseline text-white font-medium tracking-[-0.045em] leading-[0.95] select-none py-3"
          style={{ fontSize: 'clamp(56px, 16vw, 224px)' }}
          aria-label="Collabs"
        >
          <span>collabs</span>
          <span
            aria-hidden="true"
            className="inline-block rounded-full bg-rose-accent ml-[0.06em]"
            style={{ width: '0.16em', height: '0.16em' }}
          />
        </div>

        <div className="flex flex-col sm:flex-row justify-between gap-2 border-t border-white/10 pt-5">
          <span className="text-[12px] leading-[16px] font-medium uppercase text-[#6e6e73] tracking-[0.02em]">
            © 2026 Collabs
          </span>
          <span className="text-[12px] leading-[16px] font-medium uppercase text-[#6e6e73] tracking-[0.02em]">
            Verified creators. Locked escrow. Instant payouts.
          </span>
        </div>
      </div>
    </footer>
  );
}
