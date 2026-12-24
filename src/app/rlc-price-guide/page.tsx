import type { Metadata } from 'next';
import { getRlcCars, SITE_URL } from '@/lib/cars';
import { SeriesGuideClient } from '@/components/SeriesGuideClient';

export const metadata: Metadata = {
  title:
    'Hot Wheels RLC Price Guide (2020–2025) — Red Line Club Values | DiecastPriceCheck',
  description:
    'Track secondary-market values for Hot Wheels Red Line Club (RLC) exclusives including Skyline GT-R BNR34, RWB Porsche 930, Countach LP500 S, Ferrari LaFerrari, and more.',
  alternates: {
    canonical: '/rlc-price-guide',
  },
  openGraph: {
    url: `${SITE_URL}/rlc-price-guide`,
    title: 'Hot Wheels RLC Price Guide (2020–2025) | DiecastPriceCheck',
    description:
      'Year-by-year Red Line Club exclusive valuation guide with Loose, Carded & Protector Grade estimates.',
  },
};

export default function RlcPriceGuidePage() {
  const rlcCars = getRlcCars();

  const collectionJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Hot Wheels Red Line Club (RLC) Price Guide (2020–2025)',
    url: `${SITE_URL}/rlc-price-guide`,
    description:
      'Valuation index for Hot Wheels Red Line Club (RLC) exclusive 1:64 diecast releases.',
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
        badgeLabel="Red Line Club Master Index"
        titlePrefix="Hot Wheels RLC"
        titleHighlight="Price Guide"
        description={`Browse ${rlcCars.length} limited-run Mattel Creations & Red Line Club exclusives from 2020 through 2025, featuring Spectraflame paint specs, opening-part details, annual set totals, and live eBay comparison links.`}
      />
    </>
  );
}
