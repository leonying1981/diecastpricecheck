import type { Metadata } from 'next';
import { getCarCultureCars, SITE_URL } from '@/lib/cars';
import { SeriesGuideClient } from '@/components/SeriesGuideClient';

export const metadata: Metadata = {
  title:
    '2026 Hot Wheels Car Culture Gold Chase 0/5 & Premium Price Guide | DiecastPriceCheck',
  description:
    'Complete price guide for all 8 Hot Wheels 2026 Car Culture 10th Anniversary Gold Chases (0/5)—Porsche 911 GT3 R, LB-ER34 Skyline, Datsun 510 Wagon, Mercedes 190 E Evo II—plus 2022–2025 Black Chases, Roxy, and Boulevard.',
  alternates: {
    canonical: '/car-culture-chase-price-guide',
  },
  openGraph: {
    url: `${SITE_URL}/car-culture-chase-price-guide`,
    title: '2026 Hot Wheels Car Culture Gold Chase 0/5 & Premium Price Guide',
    description:
      'Compare Loose and Mint Carded prices for all 8 2026 10th Anniversary Gold Chases, 0/5 Black Chases, Boulevard & Circuit Legends.',
    images: [`${SITE_URL}/og-image.png`],
  },
};

export default function CarCultureChaseGuidePage() {
  const cars = getCarCultureCars();

  const collectionJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Hot Wheels Car Culture & 2026 10th Anniversary Gold Chase 0/5 Price Guide',
    url: `${SITE_URL}/car-culture-chase-price-guide`,
    description:
      'Market values for all 8 Hot Wheels 2026 Car Culture Gold Chase 0/5 models plus 2022–2025 Black Chases and Boulevard releases.',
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
        badgeLabel="2026 10th Anniversary Gold Chase & 0/5 Index"
        titlePrefix="Car Culture & 0/5 Chase"
        titleHighlight="Price Guide"
        description={`Track ${cars.length} high-demand Hot Wheels Premium castings including all 8 2026 Car Culture 10th Anniversary Satin Gold Chases (0/5), classic Black Chases, AO Racing Rexy/Roxy, and Boulevard icons.`}
      />
    </>
  );
}
