import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, DM_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { CollabsProvider } from '@/components/CollabsProvider';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { PageTransition } from '@/components/motion/MotionPrimitives';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-plus-jakarta-sans',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Collabs — Creator & Brand Collaboration Platform',
  description:
    'Discover vetted creators, manage pre-funded campaign briefs, automate usage rights, and release escrow-backed payouts in under two minutes.',
  openGraph: {
    title: 'Collabs — Creator & Brand Collaboration Platform',
    description:
      'Discover vetted creators, manage pre-funded campaign briefs, automate usage rights, and release escrow-backed payouts in under two minutes.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Collabs — Creator & Brand Collaboration Platform',
    description:
      'Discover vetted creators, manage pre-funded campaign briefs, automate usage rights, and release escrow-backed payouts in under two minutes.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-canvas text-ink antialiased" suppressHydrationWarning>
        <CollabsProvider>
          <Navbar />
          <main className="flex-grow pt-[72px]">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
        </CollabsProvider>
      </body>
    </html>
  );
}
