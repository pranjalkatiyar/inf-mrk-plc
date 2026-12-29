'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Menu,
  Pencil,
  ShieldCheck,
  User,
  X,
} from 'lucide-react';
import { useCollabs } from './CollabsProvider';
import { getWorkspaceLinksForRole, isAccountRoute } from './WorkspaceSubNav';
import { PREMIUM_EASE, SPRING_SNAPPY, ScrollProgressBar } from './motion/MotionPrimitives';

const MARKETING_NAV_ITEMS = [
  { label: 'For Creators', href: '/for-creators' },
  { label: 'For Brands', href: '/for-brands' },
  { label: 'Marketplace', href: '/marketplace' },
  { label: 'Collab Flow', href: '/collab-flow', requiresAuth: true },
  { label: 'Payouts', href: '/payouts' },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { joinedProfile, signOutProfile } = useCollabs();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const inAccountNavbar = Boolean(joinedProfile) && isAccountRoute(pathname);
  const sourceItems = inAccountNavbar
    ? getWorkspaceLinksForRole(joinedProfile?.role)
    : MARKETING_NAV_ITEMS.filter((item) => {
        if (!joinedProfile) return true;
        if (joinedProfile.role === 'creator' && item.href === '/for-brands') return false;
        if (joinedProfile.role === 'brand' && item.href === '/for-creators') return false;
        return true;
      });
  const visibleNavItems = sourceItems.filter(
    (item) => !('requiresAuth' in item && item.requiresAuth) || Boolean(joinedProfile)
  );

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!profileMenuOpen) return;
    const onPointerDown = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setProfileMenuOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setProfileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [profileMenuOpen]);

  function handleEditProfile() {
    setProfileMenuOpen(false);
    setMobileOpen(false);
    if (pathname === '/profile') {
      window.dispatchEvent(new Event('collabs:edit-profile'));
    } else {
      router.push('/profile?edit=1');
    }
  }

  function handleSignOut() {
    setProfileMenuOpen(false);
    setMobileOpen(false);
    signOutProfile();
  }

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 border-b backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-300 ${
        scrolled
          ? 'border-hairline bg-canvas/92 shadow-[0_6px_24px_-16px_rgba(17,17,17,0.16)]'
          : 'border-hairline/70 bg-canvas/80'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8 h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark */}
        <Link
          href={inAccountNavbar ? '/dashboard' : '/'}
          className="font-display text-[20px] font-bold tracking-[-0.04em] text-ink whitespace-nowrap shrink-0 transition-opacity hover:opacity-75"
        >
          Collabs
        </Link>

        {/* Zone 2: Workspace links when inside account, marketing links otherwise */}
        <nav
          aria-label={inAccountNavbar ? 'Workspace navigation' : 'Primary'}
          className="hidden md:flex items-center gap-6 lg:gap-7"
        >
          <AnimatePresence initial={false} mode="popLayout">
            {visibleNavItems.map((item) => {
              const itemPath = item.href.split('?')[0];
              const isActive = pathname === itemPath;
              return (
                <motion.div
                  key={`${inAccountNavbar ? 'ws' : 'mkt'}-${item.href}`}
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2, ease: PREMIUM_EASE }}
                  className="shrink-0"
                >
                  <Link
                    href={item.href}
                    className={`relative text-sm tracking-tight transition-colors whitespace-nowrap shrink-0 py-1 inline-block ${
                      isActive
                        ? 'font-semibold text-ink'
                        : 'font-medium text-ink-muted hover:text-ink nav-link-underline'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-underline"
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

        {/* Zone 3: Auth & Account actions */}
        <div className="flex items-center gap-2 shrink-0">
          {joinedProfile ? (
            <>
              <Link
                href="/dashboard"
                className={`hidden sm:inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full text-[13px] font-medium btn-press whitespace-nowrap shrink-0 transition-colors border ${
                  pathname === '/dashboard'
                    ? 'bg-panel border-hairline text-ink font-semibold'
                    : 'border-transparent text-ink-muted hover:text-ink hover:bg-panel'
                }`}
              >
                <LayoutDashboard className="w-3.5 h-3.5 shrink-0" />
                <span>Dashboard</span>
              </Link>

              <div ref={menuRef} className="relative hidden sm:block">
                <button
                  type="button"
                  onClick={() => setProfileMenuOpen((open) => !open)}
                  aria-haspopup="menu"
                  aria-expanded={profileMenuOpen}
                  className={`inline-flex items-center justify-center gap-1.5 bg-ink text-white px-4 py-2 rounded-full text-[13px] font-medium hover:bg-ink/90 hover:shadow-sm btn-press whitespace-nowrap shrink-0 ${
                    pathname === '/profile' || profileMenuOpen
                      ? 'ring-2 ring-ink/20 ring-offset-2 ring-offset-canvas'
                      : ''
                  }`}
                >
                  <User className="w-3.5 h-3.5 shrink-0" />
                  <span>{joinedProfile.name.split(' ')[0]} · Profile</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${
                      profileMenuOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {profileMenuOpen && (
                    <motion.div
                      role="menu"
                      aria-label="Account menu"
                      initial={{ opacity: 0, y: 6, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.97 }}
                      transition={{ duration: 0.16, ease: PREMIUM_EASE }}
                      className="absolute right-0 mt-2 w-60 rounded-2xl border border-hairline bg-card shadow-[0_14px_38px_-12px_rgba(17,17,17,0.2)] overflow-hidden z-50"
                    >
                      <div className="px-4 py-3 border-b border-hairline bg-panel/60">
                        <div className="text-sm font-semibold text-ink truncate">
                          {joinedProfile.name}
                        </div>
                        <div className="text-xs text-ink-muted truncate font-tabular">
                          {joinedProfile.handleOrCompany} · {joinedProfile.role}
                        </div>
                      </div>

                      <div className="p-1.5 flex flex-col gap-0.5">
                        <Link
                          href="/profile"
                          role="menuitem"
                          onClick={() => setProfileMenuOpen(false)}
                          className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13px] transition-colors ${
                            pathname === '/profile'
                              ? 'bg-panel font-semibold text-ink'
                              : 'font-medium text-ink hover:bg-panel'
                          }`}
                        >
                          <User className="w-4 h-4 text-ink-muted shrink-0" />
                          <span>View Profile</span>
                        </Link>
                        <Link
                          href="/dashboard"
                          role="menuitem"
                          onClick={() => setProfileMenuOpen(false)}
                          className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13px] transition-colors ${
                            pathname === '/dashboard'
                              ? 'bg-panel font-semibold text-ink'
                              : 'font-medium text-ink hover:bg-panel'
                          }`}
                        >
                          <LayoutDashboard className="w-4 h-4 text-ink-muted shrink-0" />
                          <span>Dashboard</span>
                        </Link>
                        <Link
                          href="/onboarding/status"
                          role="menuitem"
                          onClick={() => setProfileMenuOpen(false)}
                          className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13px] transition-colors ${
                            pathname === '/onboarding/status'
                              ? 'bg-panel font-semibold text-ink'
                              : 'font-medium text-ink hover:bg-panel'
                          }`}
                        >
                          <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                          <span>Verification</span>
                        </Link>
                        <button
                          type="button"
                          role="menuitem"
                          onClick={handleEditProfile}
                          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13px] font-medium text-ink hover:bg-panel transition-colors text-left"
                        >
                          <Pencil className="w-4 h-4 text-ink-muted shrink-0" />
                          <span>Edit Profile</span>
                        </button>
                      </div>

                      <div className="p-1.5 border-t border-hairline">
                        <button
                          type="button"
                          role="menuitem"
                          onClick={handleSignOut}
                          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13px] font-medium text-ink-muted hover:text-ink hover:bg-panel transition-colors text-left"
                        >
                          <LogOut className="w-4 h-4 shrink-0" />
                          <span>Sign out</span>
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </>
          ) : (
            <>
              <Link
                href="/auth?mode=login"
                className="hidden sm:inline-flex items-center justify-center px-3.5 py-2 rounded-full text-[14px] font-medium text-ink-muted hover:text-ink hover:bg-panel btn-press whitespace-nowrap shrink-0 transition-colors"
              >
                Sign in
              </Link>
              <Link
                href="/auth?mode=register"
                className="hidden sm:inline-flex items-center justify-center bg-ink text-white px-4 py-2 rounded-full text-[14px] font-medium hover:bg-ink/90 hover:shadow-sm btn-press whitespace-nowrap shrink-0"
              >
                Join Collabs
              </Link>
            </>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-ink hover:bg-panel btn-press"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={mobileOpen ? 'close' : 'menu'}
                initial={{ opacity: 0, rotate: -45, scale: 0.85 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 45, scale: 0.85 }}
                transition={{ duration: 0.16, ease: PREMIUM_EASE }}
                className="inline-flex"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>

      <ScrollProgressBar />

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{
              opacity: 1,
              height: 'auto',
              transition: {
                height: { duration: 0.28, ease: PREMIUM_EASE },
                opacity: { duration: 0.2, delay: 0.04 },
              },
            }}
            exit={{
              opacity: 0,
              height: 0,
              transition: {
                height: { duration: 0.22, ease: PREMIUM_EASE },
                opacity: { duration: 0.14 },
              },
            }}
            className="md:hidden border-t border-hairline bg-canvas/95 backdrop-blur-xl overflow-hidden"
          >
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.035, delayChildren: 0.04 } },
              }}
              className="px-6 py-5 flex flex-col gap-3"
            >
              {visibleNavItems.map((item) => {
                const itemPath = item.href.split('?')[0];
                const isActive = pathname === itemPath;
                return (
                  <motion.div
                    key={item.href}
                    variants={{
                      hidden: { opacity: 0, x: -8 },
                      visible: {
                        opacity: 1,
                        x: 0,
                        transition: { duration: 0.22, ease: PREMIUM_EASE },
                      },
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`block py-2 text-base transition-colors ${
                        isActive
                          ? 'font-semibold text-ink'
                          : 'font-medium text-ink-muted hover:text-ink'
                      }`}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                );
              })}

              {inAccountNavbar ? (
                <>
                  <motion.div
                    variants={{
                      hidden: { opacity: 0, x: -8 },
                      visible: {
                        opacity: 1,
                        x: 0,
                        transition: { duration: 0.22, ease: PREMIUM_EASE },
                      },
                    }}
                  >
                    <Link
                      href="/onboarding/status"
                      onClick={() => setMobileOpen(false)}
                      className="block py-2 text-base font-medium text-ink-muted hover:text-ink transition-colors"
                    >
                      Verification Status
                    </Link>
                  </motion.div>
                  <motion.div
                    variants={{
                      hidden: { opacity: 0, x: -8 },
                      visible: {
                        opacity: 1,
                        x: 0,
                        transition: { duration: 0.22, ease: PREMIUM_EASE },
                      },
                    }}
                  >
                    <Link
                      href="/"
                      onClick={() => setMobileOpen(false)}
                      className="block py-2 text-base font-medium text-ink-muted hover:text-ink transition-colors"
                    >
                      Back to Home
                    </Link>
                  </motion.div>
                </>
              ) : (
                <>
                  {(!joinedProfile || joinedProfile.role === 'creator') && (
                    <motion.div
                      variants={{
                        hidden: { opacity: 0, x: -8 },
                        visible: {
                          opacity: 1,
                          x: 0,
                          transition: { duration: 0.22, ease: PREMIUM_EASE },
                        },
                      }}
                    >
                      <Link
                        href="/creator-deals"
                        onClick={() => setMobileOpen(false)}
                        className="block py-2 text-base font-medium text-ink-muted hover:text-ink transition-colors"
                      >
                        Open Deals &amp; Brand Ratings
                      </Link>
                    </motion.div>
                  )}
                  {(!joinedProfile || joinedProfile.role === 'brand') && (
                    <motion.div
                      variants={{
                        hidden: { opacity: 0, x: -8 },
                        visible: {
                          opacity: 1,
                          x: 0,
                          transition: { duration: 0.22, ease: PREMIUM_EASE },
                        },
                      }}
                    >
                      <Link
                        href="/brand-deals"
                        onClick={() => setMobileOpen(false)}
                        className="block py-2 text-base font-medium text-ink-muted hover:text-ink transition-colors"
                      >
                        Creator Pitches &amp; Ratings
                      </Link>
                    </motion.div>
                  )}
                </>
              )}

              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 6 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.24, ease: PREMIUM_EASE },
                  },
                }}
                className="mt-2 flex flex-col gap-2"
              >
                {joinedProfile ? (
                  <>
                    <div className="rounded-2xl border border-hairline bg-card p-2 flex flex-col gap-1">
                      <Link
                        href="/profile"
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium text-ink hover:bg-panel"
                      >
                        <User className="w-4 h-4 text-ink-muted shrink-0" />
                        <span>View Profile</span>
                      </Link>
                      <Link
                        href="/dashboard"
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium text-ink hover:bg-panel"
                      >
                        <LayoutDashboard className="w-4 h-4 text-ink-muted shrink-0" />
                        <span>Dashboard</span>
                      </Link>
                      <Link
                        href="/onboarding/status"
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium text-ink hover:bg-panel"
                      >
                        <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                        <span>Verification</span>
                      </Link>
                      <button
                        type="button"
                        onClick={handleEditProfile}
                        className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium text-ink hover:bg-panel text-left"
                      >
                        <Pencil className="w-4 h-4 text-ink-muted shrink-0" />
                        <span>Edit Profile</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleSignOut}
                        className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium text-ink-muted hover:text-ink hover:bg-panel text-left border-t border-hairline mt-1 pt-3"
                      >
                        <LogOut className="w-4 h-4 shrink-0" />
                        <span>Sign out</span>
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <Link
                      href="/auth?mode=login"
                      onClick={() => setMobileOpen(false)}
                      className="block w-full py-3 rounded-full border border-hairline bg-card text-ink text-sm font-medium text-center btn-press"
                    >
                      Sign in
                    </Link>
                    <Link
                      href="/auth?mode=register"
                      onClick={() => setMobileOpen(false)}
                      className="block w-full py-3 rounded-full bg-ink text-white text-sm font-medium text-center btn-press"
                    >
                      Join Collabs
                    </Link>
                  </>
                )}
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
