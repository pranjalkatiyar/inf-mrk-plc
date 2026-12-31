'use client';

import { usePathname } from 'next/navigation';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { PageTransition } from './motion/MotionPrimitives';
import { useCollabs } from './CollabsProvider';

export function AppChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { joinedProfile } = useCollabs();
  const isHomeRoute = pathname === '/';
  const isForCreatorsRoute =
    pathname === '/for-creators' || pathname.startsWith('/for-creators/');
  const isAdminRoute = pathname === '/admin' || pathname.startsWith('/admin/');
  const isLanding2Route =
    pathname === '/landing-page-2' || pathname.startsWith('/landing-page-2/');
  const isLanding3Route =
    pathname === '/landing-page-3' || pathname.startsWith('/landing-page-3/');
  const isDashboardRoute =
    pathname === '/dashboard' || pathname.startsWith('/dashboard/');
  const isLandingRoute =
    isHomeRoute || isForCreatorsRoute || isLanding2Route || isLanding3Route;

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
