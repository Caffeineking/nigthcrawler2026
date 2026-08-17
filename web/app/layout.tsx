import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap'
});

export const metadata: Metadata = {
  metadataBase: new URL('https://nightcrawler.app'),
  title: {
    default: 'Night Crawler · Nightlife, live.',
    template: '%s · Night Crawler'
  },
  description:
    "Find the bar that's packed, the kitchen still open, the spot your friends haven't been to yet. Pick a city. See it tonight.",
  applicationName: 'Night Crawler',
  keywords: ['nightlife', 'bars', 'clubs', 'late night eats', 'live music', 'nightclubs near me'],
  openGraph: {
    title: 'Night Crawler · Nightlife, live.',
    description: 'Bars, clubs, and late night eats in the cities that stay up.',
    type: 'website'
  }
};

export const viewport: Viewport = {
  themeColor: '#0a0d14',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
