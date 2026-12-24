import type { Metadata } from 'next';
import { getCarCultureCars, SITE_URL } from '@/lib/cars';
import { SeriesGuideClient } from '@/components/SeriesGuideClient';

export const metadata: Metadata = {
  title:
    'Hot Wheels Car Culture & 0/5 Chase Price Guide | DiecastPriceCheck',
  description:
    'Live valuation index for Hot Wheels Car Culture Premium sets, Boulevard favorites, Team Transport, and rare 0/5 black Chase editions (Roxy, LB-ER34, Ferrari F50, Porsche 917KH, NSX-R).',
  alternates: {
    canonical: '/car-culture-chase-price-guide',
  },
  openGraph: {
    url: `${SITE_URL}/car-culture-chase-price-guide`,
    title: 'Hot Wheels Car Culture & 0/5 Chase Price Guide',
    description:
      'Compare Loose and Mint Carded prices for Car Culture 0/5 Chases, Boulevard, Silhouettes & Circuit Legends.',
  },
};

export default function CarCultureChaseGuidePage() {
  const cars = getCarCultureCars();

  const collectionJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Hot Wheels Car Culture & 0/5 Chase Price Guide',
    url: `${SITE_URL}/car-culture-chase-price-guide`,
    description:
      'Market values for Hot Wheels Car Culture 0/5 Chase cars, Boulevard, Team Transport, and Premium waves.',
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Car Culture & Chase Guide',
        item: `${SITE_URL}/car-culture-chase-price-guide`,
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
        cars={cars}
        variant="car-culture"
        badgeLabel="Premium & 0/5 Chase Index"
        titlePrefix="Car Culture & 0/5 Chase"
        titleHighlight="Price Guide"
        description={`Track ${cars.length} high-demand Hot Wheels Premium castings including 0/5 black Chases, AO Racing Rexy/Roxy, Boulevard JDM icons, and Team Transport sets—with instant Loose vs. Mint Carded comps.`}
      />
    </>
  );
}
