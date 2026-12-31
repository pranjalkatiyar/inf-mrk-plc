'use client';

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { Suspense, useState } from 'react';
import {
  Bell,
  Bookmark,
  Briefcase,
  ChevronDown,
  Compass,
  GitBranch,
  HelpCircle,
  LayoutDashboard,
  Link2,
  Mail,
  Send,
  Settings,
  Star,
  Wallet,
} from 'lucide-react';
import { useCollabs } from '@/components/CollabsProvider';
import { SafeImage } from '@/components/SafeImage';
import { cn } from '@/lib/utils';

function DashboardShellInner({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { hydrated, joinedProfile, showToast } = useCollabs();
  const [copiedLink, setCopiedLink] = useState(false);
  const isOnDashboardHome = pathname === '/dashboard';
  const activeViewParam = searchParams.get('view') || 'deals';
  const [dashboardOpen, setDashboardOpen] = useState(true);

  if (!hydrated || !joinedProfile) {
    return <>{children}</>;
  }

  const role: 'creator' | 'brand' =
    joinedProfile.role === 'brand' ? 'brand' : 'creator';
  const displayName =
    joinedProfile.name || (role === 'brand' ? 'Claire Vance' : 'Maya Lin');
  const handleOrCompany =
    joinedProfile.handleOrCompany ||
    (role === 'brand' ? 'Solstice Skincare' : '@mayalin');
  const avatarSrc =
    role === 'brand'
      ? '/images/collabs-campaign-set.jpg'
      : '/images/creator-maya-lin.jpg';

  const dashboardSubItems =
    role === 'brand'
      ? [
          { label: 'Active Collabs', view: 'deals', href: '/dashboard?view=deals', icon: LayoutDashboard },
          { label: 'Creator Pitches', view: 'invitations', href: '/dashboard?view=invitations', icon: Mail },
          { label: 'Sent Offers', view: 'applications', href: '/dashboard?view=applications', icon: Send },
          { label: 'Shortlisted', view: 'saved', href: '/dashboard?view=saved', icon: Bookmark },
        ]
      : [
          { label: 'My Deals', view: 'deals', href: '/dashboard?view=deals', icon: LayoutDashboard },
          { label: 'Invitations', view: 'invitations', href: '/dashboard?view=invitations', icon: Mail },
          { label: 'Applications', view: 'applications', href: '/dashboard?view=applications', icon: Send },
          { label: 'Saved', view: 'saved', href: '/dashboard?view=saved', icon: Bookmark },
        ];

  const navItems =
    role === 'brand'
      ? [
          { label: 'Brand Deals', href: '/dashboard/brand-deals', icon: Briefcase },
          {
            label: 'Find Creators',
            href: '/dashboard/find-creators',
            icon: Compass,
          },
          {
            label: 'Reviews',
            href: '/dashboard/marketplace?sort=reviews',
            icon: Star,
          },
          { label: 'Collab Flow', href: '/dashboard/collab-flow', icon: GitBranch },
          { label: 'Payouts', href: '/payouts', icon: Wallet },
        ]
      : [
          {
            label: 'Creator Deals',
            href: '/dashboard/creator-deals',
            icon: Briefcase,
          },
          {
            label: 'Browse Briefs',
            href: '/dashboard/find-creators?tab=briefs',
            icon: Compass,
          },
          {
            label: 'Reviews',
            href: '/dashboard/marketplace?sort=reviews',
            icon: Star,
          },
          { label: 'Collab Flow', href: '/dashboard/collab-flow', icon: GitBranch },
          { label: 'Payouts', href: '/payouts', icon: Wallet },
        ];

  const handleCopyLink = () => {
    const url =
      role === 'brand'
        ? `https://collabs.io/brand/${(handleOrCompany || 'brand').toLowerCase().replace(/[^a-z0-9]/g, '')}`
        : `https://collabs.io/${handleOrCompany.replace(/^@+/, '')}`;
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    setCopiedLink(true);
    showToast('Profile link copied to clipboard.');
    window.setTimeout(() => setCopiedLink(false), 2400);
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-[calc(100vh-56px)] lg:h-[calc(100vh-56px)] lg:overflow-hidden bg-canvas">
      {/* FIXED LEFT SIDENAV RAIL */}
      <aside className="lg:w-60 shrink-0 bg-card border-b lg:border-b-0 lg:border-r border-hairline flex flex-col justify-between p-5 lg:h-full lg:overflow-y-auto">
        <div className="space-y-6">
          {/* Workspace role badge */}
          <div className="flex items-center justify-between px-1 gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted font-tabular">
              {role === 'brand' ? 'Brand Workspace' : 'Creator Workspace'}
            </span>
            <span className="px-2 py-0.5 rounded-full bg-panel border border-hairline text-[10px] font-semibold font-tabular text-ink">
              {role === 'brand' ? 'Brand' : 'Creator'}
            </span>
          </div>

          {/* Profile chip */}
          <Link
            href="/me"
            className="flex items-center gap-3 p-2.5 rounded-2xl bg-panel border border-hairline hover:border-ink/40 transition-colors"
          >
            <div className="relative w-9 h-9 rounded-full overflow-hidden border border-hairline shrink-0 bg-card">
              <SafeImage
                src={avatarSrc}
                alt={displayName}
                fill
                sizes="36px"
                className="object-cover object-top"
                fallbackLabel={displayName.slice(0, 2).toUpperCase()}
              />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-semibold text-ink truncate">
                {displayName}
              </div>
              <div className="text-xs font-tabular text-ink-muted truncate">
                {handleOrCompany} · 4.9 ★
              </div>
            </div>
          </Link>

          {/* Persistent nav items */}
          <nav
            className="flex lg:flex-col gap-1 overflow-x-auto no-scrollbar text-sm pb-1 lg:pb-0"
            aria-label="Dashboard workspace"
          >
            {/* Dashboard Dropdown */}
            <div className="shrink-0 lg:w-full">
              <button
                type="button"
                onClick={() => setDashboardOpen((open) => !open)}
                aria-expanded={dashboardOpen}
                className={cn(
                  'w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl whitespace-nowrap transition-colors',
                  isOnDashboardHome
                    ? 'bg-ink text-white font-semibold'
                    : 'text-ink-muted hover:text-ink hover:bg-panel font-medium'
                )}
              >
                <span className="flex items-center gap-2.5">
                  <LayoutDashboard className="w-4 h-4 shrink-0" />
                  <span>Dashboard</span>
                </span>
                <ChevronDown
                  className={cn(
                    'w-3.5 h-3.5 shrink-0 transition-transform duration-200',
                    dashboardOpen && 'rotate-180'
                  )}
                />
              </button>

              {dashboardOpen && (
                <div className="hidden lg:flex flex-col gap-0.5 mt-1 ml-3 pl-3 border-l border-hairline">
                  {dashboardSubItems.map((sub) => {
                    const SubIcon = sub.icon;
                    const subActive =
                      isOnDashboardHome && activeViewParam === sub.view;
                    return (
                      <Link
                        key={sub.view}
                        href={sub.href}
                        className={cn(
                          'flex items-center gap-2 px-2.5 py-2 rounded-lg text-[13px] whitespace-nowrap transition-colors',
                          subActive
                            ? 'bg-panel text-ink font-semibold'
                            : 'text-ink-muted hover:text-ink hover:bg-panel/70 font-medium'
                        )}
                      >
                        <SubIcon className="w-3.5 h-3.5 shrink-0" />
                        <span>{sub.label}</span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            {navItems.map((item) => {
              const Icon = item.icon;
              const basePath = item.href.split('?')[0];
              const sortParam = searchParams.get('sort');
              const isReviewsItem = item.label === 'Reviews';
              const isMarketplaceItem = basePath === '/dashboard/find-creators';
              const isActive = isReviewsItem
                ? sortParam === 'reviews' &&
                  (pathname === '/marketplace' ||
                    pathname.startsWith('/dashboard/find-creators') ||
                    pathname.startsWith('/dashboard/marketplace'))
                : isMarketplaceItem
                  ? sortParam !== 'reviews' &&
                    (pathname === '/marketplace' ||
                      pathname.startsWith('/dashboard/find-creators') ||
                      pathname.startsWith('/dashboard/marketplace'))
                  : pathname === basePath || pathname.startsWith(`${basePath}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'shrink-0 lg:w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl whitespace-nowrap transition-colors',
                    isActive
                      ? 'bg-ink text-white font-semibold'
                      : 'text-ink-muted hover:text-ink hover:bg-panel font-medium'
                  )}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom utility */}
        <div className="hidden lg:flex flex-col gap-1 pt-4 border-t border-hairline">
          <Link
            href="/notifications"
            className={cn(
              'flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs transition-colors',
              pathname === '/notifications' || pathname.startsWith('/notifications/')
                ? 'bg-ink text-white font-semibold'
                : 'font-medium text-ink-muted hover:text-ink hover:bg-panel'
            )}
          >
            <Bell className="w-4 h-4 shrink-0" />
            <span>Notifications</span>
          </Link>
          <Link
            href={role === 'brand' ? '/payouts' : '/connect-payout'}
            className={cn(
              'flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs transition-colors',
              pathname === '/connect-payout' || pathname.startsWith('/connect-payout/')
                ? 'bg-ink text-white font-semibold'
                : 'font-medium text-ink-muted hover:text-ink hover:bg-panel'
            )}
          >
            <Settings className="w-4 h-4 shrink-0" />
            <span>Account Settings</span>
          </Link>
          <Link
            href="/help"
            className={cn(
              'flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs transition-colors',
              pathname === '/help' || pathname.startsWith('/help/')
                ? 'bg-ink text-white font-semibold'
                : 'font-medium text-ink-muted hover:text-ink hover:bg-panel'
            )}
          >
            <HelpCircle className="w-4 h-4 shrink-0" />
            <span>Help &amp; Support</span>
          </Link>
          <button
            type="button"
            onClick={handleCopyLink}
            className="w-full mt-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-full bg-panel border border-hairline hover:border-ink/40 text-xs font-semibold text-ink transition-colors btn-press"
          >
            <Link2 className="w-3.5 h-3.5 shrink-0" />
            <span>{copiedLink ? 'Copied Link!' : 'Copy Profile Link'}</span>
          </button>
        </div>
      </aside>

      {/* SCROLLABLE RIGHT WORKSPACE */}
      <div className="flex-1 min-w-0 lg:h-full lg:overflow-y-auto">{children}</div>
    </div>
  );
}

export function DashboardShell({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<>{children}</>}>
      <DashboardShellInner>{children}</DashboardShellInner>
    </Suspense>
  );
}
