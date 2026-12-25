import type { Metadata } from 'next';
import { getRlcCars, SITE_URL } from '@/lib/cars';
import { SeriesGuideClient } from '@/components/SeriesGuideClient';

export const metadata: Metadata = {
  title:
    'Hot Wheels RLC Price Guide (2020–2026) — Red Line Club Values | DiecastPriceCheck',
  description:
    'Track secondary-market values for Hot Wheels Red Line Club (RLC) exclusives from 2020–2026 including Ferrari F40, RWB Porsche 930, 2026 Chrome Numbered Chases (/5,000), and Skyline GT-R.',
  alternates: {
    canonical: '/rlc-price-guide',
  },
  openGraph: {
    url: `${SITE_URL}/rlc-price-guide`,
    title: 'Hot Wheels RLC Price Guide (2020–2026) | DiecastPriceCheck',
    description:
      'Year-by-year Red Line Club exclusive valuation guide (2020–2026) with Loose, Carded & Protector Grade estimates.',
    images: [`${SITE_URL}/og-image.png`],
  },
};

export default function RlcPriceGuidePage() {
  const rlcCars = getRlcCars();

  const collectionJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Hot Wheels Red Line Club (RLC) Price Guide (2020–2026)',
    url: `${SITE_URL}/rlc-price-guide`,
    description:
      'Valuation index for Hot Wheels Red Line Club (RLC) exclusive 1:64 diecast releases from 2020 through 2026.',
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'RLC Price Guide',
        item: `${SITE_URL}/rlc-price-guide`,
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
      <SeriesGuideClient
        cars={rlcCars}
        variant="rlc"
        badgeLabel="2020–2026 Red Line Club Index"
        titlePrefix="Hot Wheels RLC"
        titleHighlight="Price Guide"
        description={`Browse ${rlcCars.length} limited-run Mattel Creations & Red Line Club exclusives from 2020 through 2026—including the 2026 Ferrari F40, RWB Porsche 930, and first-ever /5,000 Chrome Numbered Chases.`}
      />
    </>
  );
}
