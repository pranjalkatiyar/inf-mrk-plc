import Link from 'next/link';

export function Footer() {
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
            <Link href="/start-as-creator" className="hover:text-ink transition-colors whitespace-nowrap">
              Start as Creator
            </Link>
            <Link href="/hire-creators" className="hover:text-ink transition-colors whitespace-nowrap">
              Hire Creators
            </Link>
            <Link href="/creator-deals" className="hover:text-ink transition-colors whitespace-nowrap">
              Creator Deals
            </Link>
            <Link href="/brand-deals" className="hover:text-ink transition-colors whitespace-nowrap">
              Brand Console
            </Link>
            <Link href="/media-kit-builder" className="hover:text-ink transition-colors whitespace-nowrap">
              Media Kit Builder
            </Link>
            <Link href="/collab-flow" className="hover:text-ink transition-colors whitespace-nowrap">
              Collab Flow
            </Link>
            <Link href="/connect-payout" className="hover:text-ink transition-colors whitespace-nowrap">
              Connect Payout
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
