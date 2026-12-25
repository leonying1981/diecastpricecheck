import type { Metadata, Viewport } from 'next';
import { GarageProvider } from '@/lib/garage';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { SITE_NAME, SITE_URL } from '@/lib/cars';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'DiecastPriceCheck.com — Live 1:64 Hot Wheels STH, RLC & Chase Price Guide',
    template: '%s',
  },
  description:
    'Instant mobile-first price check and valuation guide for 1:64 Hot Wheels Super Treasure Hunts (STH), Red Line Club (RLC) exclusives, and Car Culture Chase models. Check Loose, Carded & Protector Grade values in 3 seconds.',
  keywords: [
    'Hot Wheels price guide',
    '2026 STH price guide',
    '2027 Super Treasure Hunts',
    'Super Treasure Hunt values',
    '2026 RLC price guide',
    '2026 Car Culture Gold Chase 0/5 value',
    '1:64 diecast valuation',
    'Hot Wheels collector app',
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  manifest: '/manifest.json',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon-48.png', sizes: '48x48', type: 'image/png' },
      { url: '/icon-96.png', sizes: '96x96', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    shortcut: [{ url: '/favicon.ico' }],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'DiecastPriceCheck',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: 'DiecastPriceCheck.com — 1:64 Hot Wheels STH, RLC & Chase Price Guide',
    description:
      'Instant aisle-ready valuations for 2020–2027 Super Treasure Hunts, 2026 RLC Exclusives, and 10th Anniversary Car Culture Gold Chase 0/5 models.',
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: 'DiecastPriceCheck.com — Live 1:64 Hot Wheels STH, RLC & Chase Price Guide',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DiecastPriceCheck.com — 1:64 Diecast Price Guide',
    description:
      'Check Loose, Mint Carded & Protector Grade values for Hot Wheels 2026–2027 STH, RLC & Car Culture Chase cars in seconds.',
    images: [`${SITE_URL}/og-image.png`],
  },
};

export const viewport: Viewport = {
  themeColor: '#090d16',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
        <GarageProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </GarageProvider>
      </body>
    </html>
  );
}
