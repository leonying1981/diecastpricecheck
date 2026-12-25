import type { Metadata } from 'next';
import { getSthCars, SITE_URL } from '@/lib/cars';
import { SthGuideClient } from '@/components/SthGuideClient';

export const metadata: Metadata = {
  title:
    'STH Price Guide (2020–2027): Hot Wheels Super Treasure Hunt Values | DiecastPriceCheck',
  description:
    'The complete Hot Wheels STH price guide for 2020–2027. Browse all 15 2026 Cases A–Q plus early 2027 Super Treasure Hunts with real Mattel toy codes, annual set totals, and Loose vs Mint Carded values.',
  alternates: {
    canonical: '/sth-price-guide',
  },
  openGraph: {
    url: `${SITE_URL}/sth-price-guide`,
    title: 'Hot Wheels STH Price Guide (2020–2027) | DiecastPriceCheck',
    description:
      'Complete Super Treasure Hunt price guide grouped by year (2020–2027) with Case A–Q checklists, annual totals, and live valuation lookups.',
    images: [`${SITE_URL}/og-image.png`],
  },
};

export default function SthPriceGuidePage() {
  const sthCars = getSthCars();

  const collectionJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Hot Wheels Super Treasure Hunt (STH) Price Guide (2020–2027)',
    url: `${SITE_URL}/sth-price-guide`,
    description:
      'Year-by-year valuation guide for Hot Wheels Super Treasure Hunts (STH) from 2020 through 2027 with Loose and Mint Carded USD price estimates.',
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'STH Price Guide',
        item: `${SITE_URL}/sth-price-guide`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <SthGuideClient sthCars={sthCars} />
    </>
  );
}
