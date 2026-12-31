import type { Metadata } from 'next';
import { DM_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { CollabsProvider } from '@/components/CollabsProvider';
import { AppChrome } from '@/components/AppChrome';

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
  title: 'Collabs — Brand deals that pay creators on time',
  description:
    'Connect with vetted brands, agree on clear briefs, and get instant milestone payouts—while brands discover, manage, and measure high-converting creator campaigns in one place.',
  openGraph: {
    title: 'Collabs — Brand deals that pay creators on time',
    description:
      'Two sides, one shared marketplace where creators land paid brand deals and brands scale what converts.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Collabs — Brand deals that pay creators on time',
    description:
      'Two sides, one shared marketplace where creators land paid brand deals and brands scale what converts.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-canvas text-ink antialiased" suppressHydrationWarning>
        <CollabsProvider>
          <AppChrome>{children}</AppChrome>
        </CollabsProvider>
      </body>
    </html>
  );
}
