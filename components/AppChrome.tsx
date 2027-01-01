'use client';

import { usePathname } from 'next/navigation';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { PageTransition } from './motion/MotionPrimitives';
import { useCollabs } from './CollabsProvider';
import { DashboardShell } from './dashboard/DashboardShell';

export function AppChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { joinedProfile } = useCollabs();
  const isHomeRoute = pathname === '/';
  const isForCreatorsRoute =
    pathname === '/for-creators' || pathname.startsWith('/for-creators/');
  const isForBrandsRoute =
    pathname === '/for-brands' || pathname.startsWith('/for-brands/');
  const isAdminRoute = pathname === '/admin' || pathname.startsWith('/admin/');
  const isLanding2Route =
    pathname === '/landing-page-2' || pathname.startsWith('/landing-page-2/');
  const isLanding3Route =
    pathname === '/landing-page-3' || pathname.startsWith('/landing-page-3/');
  const isDashboardRoute =
    pathname === '/dashboard' || pathname.startsWith('/dashboard/');
  const isMarketplaceRoute =
    pathname === '/marketplace' || pathname.startsWith('/marketplace/');
  const isSidebarRoute =
    isMarketplaceRoute ||
    pathname === '/notifications' ||
    pathname.startsWith('/notifications/') ||
    pathname === '/help' ||
    pathname.startsWith('/help/') ||
    pathname === '/connect-payout' ||
    pathname.startsWith('/connect-payout/') ||
    pathname === '/payouts' ||
    pathname.startsWith('/payouts/');
  const isLandingRoute =
    isHomeRoute ||
    isForCreatorsRoute ||
    isForBrandsRoute ||
    isLanding2Route ||
    isLanding3Route;

  if (isAdminRoute) {
    return <main className="min-h-screen bg-canvas">{children}</main>;
  }

  if (isLandingRoute) {
    if (!joinedProfile) {
      return <>{children}</>;
    }
    return (
      <>
        <Navbar />
        <div className={isLanding3Route ? 'pt-[56px]' : undefined}>{children}</div>
      </>
    );
  }

  if (isSidebarRoute && joinedProfile) {
    return (
      <>
        <Navbar />
        <main className="flex-grow pt-[56px] bg-canvas">
          <DashboardShell>{children}</DashboardShell>
        </main>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="flex-grow pt-[56px] bg-canvas">
        <PageTransition>{children}</PageTransition>
      </main>
      {!isDashboardRoute && <Footer />}
    </>
  );
}
