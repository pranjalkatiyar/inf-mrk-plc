'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { useCollabs } from './CollabsProvider';
import { PREMIUM_EASE, SPRING_SNAPPY } from './motion/MotionPrimitives';

export interface WorkspaceNavItem {
  label: string;
  href: string;
  requiresAuth?: boolean;
}

export const WORKSPACE_LINKS: WorkspaceNavItem[] = [
  { label: 'Creator Deals', href: '/dashboard/creator-deals' },
  { label: 'Brand Console', href: '/dashboard/brand-deals' },
  { label: 'Reviews', href: '/dashboard/marketplace?sort=reviews' },
  { label: 'Collab Flow', href: '/dashboard/collab-flow', requiresAuth: true },
  { label: 'Payouts', href: '/payouts' },
];

export function getWorkspaceLinksForRole(role?: 'creator' | 'brand'): WorkspaceNavItem[] {
  if (role === 'creator') {
    return [
      { label: 'Creator Deals', href: '/dashboard/creator-deals' },
      { label: 'Browse Briefs', href: '/dashboard/find-creators?tab=briefs' },
      { label: 'Reviews', href: '/dashboard/marketplace?sort=reviews' },
      { label: 'Collab Flow', href: '/dashboard/collab-flow', requiresAuth: true },
      { label: 'Payouts', href: '/payouts' },
    ];
  }
  if (role === 'brand') {
    return [
      { label: 'Brand Console', href: '/dashboard/brand-deals' },
      { label: 'Find Creators', href: '/dashboard/find-creators?tab=creators' },
      { label: 'Reviews', href: '/dashboard/marketplace?sort=reviews' },
      { label: 'Collab Flow', href: '/dashboard/collab-flow', requiresAuth: true },
      { label: 'Billing & Payouts', href: '/payouts' },
    ];
  }
  return WORKSPACE_LINKS;
}

const ACCOUNT_ROUTE_PREFIXES = [
  '/dashboard',
  '/me',
  '/profile',
  '/creator-deals',
  '/brand-deals',
  '/collab-flow',
  '/payouts',
  '/onboarding',
  '/media-kit-builder',
  '/pitch-brief',
  '/hire-creators',
  '/connect-payout',
  '/help',
  '/notifications',
];

export function isAccountRoute(pathname: string): boolean {
  return ACCOUNT_ROUTE_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
}

interface WorkspaceSubNavProps {
  rightSlot?: React.ReactNode;
}

/**
 * Contextual workspace navigation bar.
 * - When signed in on an account route, the fixed top Navbar promotes these links
 *   to the main navbar, so this inline instance only renders optional page-level rightSlot controls.
 * - When signed out, it renders the inline workspace bar with animated active/hover underlines.
 */
export function WorkspaceSubNav({ rightSlot }: WorkspaceSubNavProps) {
  const pathname = usePathname();
  const { joinedProfile } = useCollabs();

  const promotedToMainNavbar = Boolean(joinedProfile);

  if (promotedToMainNavbar) {
    if (!rightSlot) return null;
    return (
      <motion.div
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24, ease: PREMIUM_EASE }}
        className="flex flex-wrap items-center justify-end gap-3 mb-8"
      >
        {rightSlot}
      </motion.div>
    );
  }

  const visibleLinks = getWorkspaceLinksForRole(joinedProfile?.role).filter(
    (item) => !item.requiresAuth || Boolean(joinedProfile)
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: PREMIUM_EASE }}
      className="flex flex-wrap items-center justify-between gap-4 mb-10 pb-4 border-b border-hairline"
    >
      <nav
        aria-label="Workspace navigation"
        className="flex flex-wrap items-center gap-5 sm:gap-6"
      >
        <AnimatePresence initial={false}>
          {visibleLinks.map((item) => {
            const isActive = pathname === item.href;
            return (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -6 }}
                transition={{ duration: 0.22, ease: PREMIUM_EASE }}
                className="shrink-0"
              >
                <Link
                  href={item.href}
                  className={`relative text-xs tracking-tight transition-colors whitespace-nowrap py-1.5 inline-block ${
                    isActive
                      ? 'font-semibold text-ink'
                      : 'font-medium text-ink-muted hover:text-ink nav-link-underline'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="workspace-subnav-underline"
                      aria-hidden="true"
                      transition={SPRING_SNAPPY}
                      className="absolute left-0 right-0 -bottom-[2px] h-[1.5px] bg-ink rounded-full"
                    />
                  )}
                </Link>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </nav>

      {rightSlot && <div className="flex items-center gap-3 shrink-0">{rightSlot}</div>}
    </motion.div>
  );
}
