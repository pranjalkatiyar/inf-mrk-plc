'use client';

import { usePathname } from 'next/navigation';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { PageTransition } from './motion/MotionPrimitives';

export function AppChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHomeRoute = pathname === '/';
  const isForCreatorsRoute =
    pathname === '/for-creators' || pathname.startsWith('/for-creators/');
  const isAdminRoute = pathname === '/admin' || pathname.startsWith('/admin/');
  const isLanding2Route =
    pathname === '/landing-page-2' || pathname.startsWith('/landing-page-2/');
  const isLanding3Route =
    pathname === '/landing-page-3' || pathname.startsWith('/landing-page-3/');

  if (isAdminRoute) {
    return <main className="min-h-screen bg-canvas">{children}</main>;
  }

  if (isHomeRoute || isForCreatorsRoute || isLanding2Route || isLanding3Route) {
    return <>{children}</>;
  }

  return (
    <>
      <Navbar />
      <main className="flex-grow pt-[56px] bg-canvas">
        <PageTransition>{children}</PageTransition>
      </main>
      <Footer />
    </>
  );
}
