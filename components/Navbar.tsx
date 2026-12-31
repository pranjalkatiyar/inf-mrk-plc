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
  Search,
  ShieldCheck,
  User,
  X,
} from 'lucide-react';
import { useCollabs } from './CollabsProvider';
import { getWorkspaceLinksForRole } from './WorkspaceSubNav';
import { PREMIUM_EASE, SPRING_SNAPPY, ScrollProgressBar } from './motion/MotionPrimitives';

const MARKETING_NAV_ITEMS = [
  { label: 'For Creators', href: '/for-creators' },
  { label: 'For Brands', href: '/for-brands' },
  { label: 'Marketplace', href: '/marketplace' },
  { label: 'Reviews', href: '/marketplace?sort=reviews' },
  { label: 'Collab Flow', href: '/collab-flow', requiresAuth: true },
  { label: 'Payouts', href: '/payouts' },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { joinedProfile, profiles, switchProfile, signOutProfile } = useCollabs();
  const otherProfiles = profiles.filter(
    (p) => p.email.toLowerCase() !== joinedProfile?.email.toLowerCase()
  );
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [navSearch, setNavSearch] = useState('');
  const menuRef = useRef<HTMLDivElement>(null);

  const handleNavSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = navSearch.trim();
    router.push(
      trimmed
        ? `/dashboard/find-creators?q=${encodeURIComponent(trimmed)}`
        : '/dashboard/find-creators'
    );
  };

  const inAccountNavbar = Boolean(joinedProfile);
  const sourceItems = inAccountNavbar
    ? getWorkspaceLinksForRole(joinedProfile?.role)
    : MARKETING_NAV_ITEMS;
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
    if (pathname === '/me' || pathname === '/profile') {
      window.dispatchEvent(new Event('collabs:edit-profile'));
    } else {
      router.push('/me?edit=1');
    }
  }

  function handleSignOut() {
    setProfileMenuOpen(false);
    setMobileOpen(false);
    signOutProfile();
  }

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 h-[56px] border-b backdrop-blur-[20px] transition-[background-color,border-color] duration-300 ${scrolled
        ? 'border-black/[0.06] bg-white/92'
        : 'border-transparent bg-white/86'
        }`}
    >
      <div className="max-w-[1440px] mx-auto px-[clamp(20px,5.56vw,80px)] h-full flex items-center justify-between gap-6 relative">
        {/* Zone 1: Brand wordmark */}
        <Link
          href={inAccountNavbar ? '/dashboard' : '/'}
          className="font-display text-[24px] leading-[28px] font-medium tracking-[-0.02em] text-ink whitespace-nowrap shrink-0 transition-opacity hover:opacity-75 inline-flex items-baseline"
        >
          <span>collabs</span>
          <span
            aria-hidden="true"
            className="inline-block w-1.5 h-1.5 rounded-full bg-rose-accent ml-0.5"
          />
        </Link>

        {/* Zone 2: Search bar when logged in, editorial navigation when logged out */}
        {inAccountNavbar ? (
          <form
            onSubmit={handleNavSearchSubmit}
            role="search"
            className="hidden md:flex items-center flex-1 max-w-md lg:absolute lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 w-full"
          >
            <div className="relative w-full">
              <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={navSearch}
                onChange={(e) => setNavSearch(e.target.value)}
                placeholder={
                  joinedProfile?.role === 'brand'
                    ? 'Search creators, niches, handles...'
                    : 'Search brands, briefs, niches...'
                }
                aria-label="Search marketplace"
                className="w-full h-9 pl-10 pr-4 rounded-full bg-panel border border-hairline text-[13px] text-ink placeholder:text-ink-muted focus:bg-white focus:border-ink/40 focus:outline-none transition-colors"
              />
            </div>
          </form>
        ) : (
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 lg:absolute lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2"
          >
            <AnimatePresence initial={false} mode="popLayout">
              {visibleNavItems.map((item) => {
                const itemPath = item.href.split('?')[0];
                const isActive = pathname === itemPath;
                return (
                  <motion.div
                    key={`mkt-${item.href}`}
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2, ease: PREMIUM_EASE }}
                    className="shrink-0"
                  >
                    <Link
                      href={item.href}
                      className={`relative text-[14px] leading-[18px] transition-colors whitespace-nowrap shrink-0 py-1 inline-block ${isActive
                        ? 'font-medium text-ink'
                        : 'font-normal text-ink-muted hover:text-ink nav-link-underline'
                        }`}
                    >
                      {item.label}
                      {isActive && (
                        <motion.span
                          layoutId="navbar-active-underline"
                          aria-hidden="true"
                          transition={SPRING_SNAPPY}
                          className="absolute left-0 right-0 -bottom-[4px] h-[1px] bg-ink"
                        />
                      )}
                    </Link>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </nav>
        )}

        {/* Zone 3: Auth & Account actions */}
        <div className="flex items-center gap-2 shrink-0">
          {joinedProfile ? (
            <>
              <Link
                href="/dashboard"
                className={`hidden sm:inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full text-[13px] font-medium btn-press whitespace-nowrap shrink-0 transition-colors border ${pathname === '/dashboard'
                  ? 'bg-panel border-hairline text-ink font-semibold'
                  : 'border-transparent text-ink-muted hover:text-ink hover:bg-panel'
                  }`}
              >
                <LayoutDashboard className="w-3.5 h-3.5 shrink-0" />
                <span>Dashboard</span>
              </Link>

              <div
                ref={menuRef}
                className="relative hidden sm:block"
                onMouseEnter={() => setProfileMenuOpen(true)}
                onMouseLeave={() => setProfileMenuOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setProfileMenuOpen((open) => !open)}
                  aria-haspopup="menu"
                  aria-expanded={profileMenuOpen}
                  aria-label="Account menu"
                  className={`inline-flex items-center justify-center w-9 h-9 bg-zinc-200 text-black rounded-full text-[13px] font-bold hover:bg-zinc-300 hover:shadow-sm btn-press whitespace-nowrap shrink-0 transition-colors ${pathname === '/me' || pathname === '/profile' || profileMenuOpen
                    ? 'ring-2 ring-black/15 ring-offset-2 ring-offset-canvas'
                    : ''
                    }`}
                >
                  <User className="w-5 h-5 shrink-0 text-black" strokeWidth={2.5} />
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
                      className="absolute right-0 top-full pt-2 w-60 z-50"
                    >
                      <div className="rounded-xl border border-border bg-surface shadow-xl overflow-hidden">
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
                          href="/me"
                          role="menuitem"
                          onClick={() => setProfileMenuOpen(false)}
                          className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13px] transition-colors ${pathname === '/me' || pathname === '/profile'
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
                          className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13px] transition-colors ${pathname === '/dashboard'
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
                          className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13px] transition-colors ${pathname === '/onboarding/status'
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

                      {otherProfiles.length > 0 && (
                        <div className="p-1.5 border-t border-hairline">
                          <div className="px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                            Switch account
                          </div>
                          {otherProfiles.map((profile) => (
                            <button
                              key={profile.email}
                              type="button"
                              role="menuitem"
                              onClick={() => {
                                switchProfile(profile.email);
                                setProfileMenuOpen(false);
                              }}
                              className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-[13px] font-medium text-ink hover:bg-panel transition-colors text-left"
                            >
                              <span className="truncate">{profile.name}</span>
                              <span className="text-[11px] text-ink-muted capitalize shrink-0">
                                {profile.role}
                              </span>
                            </button>
                          ))}
                        </div>
                      )}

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
                className="hidden sm:inline-flex items-center justify-center px-3 py-1.5 rounded-full text-[14px] leading-[18px] font-medium text-ink-muted hover:text-ink btn-press whitespace-nowrap shrink-0 transition-colors"
              >
                Sign in
              </Link>
              <Link
                href="/auth?mode=register"
                className="hidden sm:inline-flex items-center justify-center bg-ink text-white h-9 px-5 rounded-full text-[14px] leading-[18px] font-medium hover:bg-[#2c2c2e] btn-press whitespace-nowrap shrink-0"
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
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full text-text-primary hover:bg-surface-container btn-press"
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
            className="md:hidden border-t border-border bg-surface-dim/95 backdrop-blur-xl overflow-hidden"
          >
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.035, delayChildren: 0.04 } },
              }}
              className="px-4 py-4 flex flex-col gap-1"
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
                      className={`flex items-center min-h-[44px] px-2 rounded-lg text-base transition-colors ${isActive
                        ? 'font-semibold text-text-primary bg-surface-container'
                        : 'font-medium text-text-secondary hover:text-text-primary hover:bg-surface-dim'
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
                        href="/me"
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
                      className="flex items-center justify-center w-full min-h-[44px] py-2.5 rounded-full border border-border bg-surface text-text-primary text-sm font-medium btn-press"
                    >
                      Sign in
                    </Link>
                    <Link
                      href="/auth?mode=register"
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-center w-full min-h-[44px] py-2.5 rounded-full bg-neutral text-white text-sm font-medium btn-press"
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
