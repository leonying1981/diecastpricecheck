import type { Metadata } from 'next';
import { getSthCars, SITE_URL } from '@/lib/cars';
import {
  YearlySthGuideView,
  type YearlySthFaq,
} from '@/components/YearlySthGuideView';

export const metadata: Metadata = {
  title:
    '2027 Hot Wheels Super Treasure Hunt (STH) List & Price Guide (Cases A–H) | DiecastPriceCheck',
  description:
    'Early 2027 Hot Wheels Super Treasure Hunt checklist and price guide (Cases A–H, JPD25–JPD34). Track values for Ferrari 12Cilindri, Porsche 911 Carrera T, BMW M4 GT3, 64 Lincoln Continental, and 67 Shelby GT500.',
  alternates: {
    canonical: '/2027-sth-price-guide',
  },
  openGraph: {
    url: `${SITE_URL}/2027-sth-price-guide`,
    title:
      '2027 Hot Wheels Super Treasure Hunt (STH) List & Price Guide (Cases A–H)',
    description:
      'First-look 2027 STH checklist covering Cases A–H with Mattel JPD toy codes, Spectraflame specs, and early secondary-market benchmarks.',
    images: [`${SITE_URL}/og-image.png`],
  },
  twitter: {
    card: 'summary_large_image',
    title: '2027 Hot Wheels STH List & Price Guide (Cases A–H)',
    description:
      'Early valuations and specs for 2027 Hot Wheels Super Treasure Hunts including Ferrari 12Cilindri and Porsche 911 Carrera T.',
    images: [`${SITE_URL}/og-image.png`],
  },
};

const FAQS_2027: YearlySthFaq[] = [
  {
    q: 'Which 2027 Hot Wheels Super Treasure Hunts have been confirmed so far?',
    a: 'Eight 2027 Super Treasure Hunts (Cases A through H) have been confirmed: Case A 64 Lincoln Continental (JPD26), Case B BMW M4 GT3 (JPD27), Case C Aston Martin DB5 Safari Edition (JPD25), Case D 87 Dodge D100 (JPD28), Case E 88 Mitsubishi Starion (JPD29), Case F Ferrari 12Cilindri (JPD34), Case G Porsche 911 Carrera T, and Case H 67 Shelby GT500. Cases J through Q will be added as Mattel reveals them.',
  },
  {
    q: 'What is the most valuable 2027 Hot Wheels Super Treasure Hunt so far?',
    a: 'The Case F Ferrari 12Cilindri (JPD34) in Spectraflame Giallo Montecarlo yellow is the early 2027 Grail frontrunner around $195 Carded, followed by the Case G Spectraflame Red Porsche 911 Carrera T (~$125) and Case H 67 Shelby GT500 (~$105).',
  },
  {
    q: 'Why do early 2027 STH prices fluctuate so much on eBay?',
    a: 'Before US long-card retail cases hit Target and Walmart pegs nationwide, early eBay listings are dominated by Malaysian factory loose pieces and international short cards, which trade at steep launch premiums. Prices typically stabilize 60–90 days after North American case distribution ramps up.',
  },
];

export default function Sth2027PriceGuidePage() {
  const cars2027 = getSthCars().filter((c) => c.year === 2027);

  const itemListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: '2027 Hot Wheels Super Treasure Hunts (Cases A–H)',
    url: `${SITE_URL}/2027-sth-price-guide`,
    numberOfItems: cars2027.length,
    itemListElement: cars2027.map((car, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: `2027 Hot Wheels STH Case ${car.caseLetter} ${car.modelName} (${car.toyNumber})`,
      url: `${SITE_URL}/cars/${car.slug}`,
    })),
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS_2027.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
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
      {
        '@type': 'ListItem',
        position: 3,
        name: '2027 STH Price Guide',
        item: `${SITE_URL}/2027-sth-price-guide`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <YearlySthGuideView
        year={2027}
        cars={cars2027}
        badgeText="Live 2027 Release Tracker · Cases A–H Confirmed"
        headline="2027 Hot Wheels Super Treasure Hunt (STH) Price Guide"
        intro="Early collector tracker and valuation guide for the 2027 Hot Wheels Super Treasure Hunt lineup (JPD25–JPD34). Follow Cases A through H as they hit pegs—led by the Case F Ferrari 12Cilindri, Case G Porsche 911 Carrera T, and Case B BMW M4 GT3."
        highlights={[
          {
            title: 'Back-to-Back Ferrari STH Momentum',
            body: 'Following 2026’s blockbuster Ferrari F40 Competizione, the Case F Ferrari 12Cilindri in Spectraflame Giallo Montecarlo immediately anchors 2027 Grail demand.',
          },
          {
            title: 'Standout Euro & JDM First Half',
            body: 'BMW M4 GT3 (Case B), Aston Martin DB5 Safari Edition (Case C), 88 Mitsubishi Starion (Case E), and Porsche 911 Carrera T (Case G) give 2027 one of the strongest first-half STH runs in years.',
          },
          {
            title: 'Updated Continuously Through Case Q',
            body: 'Bookmark this page—Cases J through Q toy codes, Spectraflame specs, and live eBay sold benchmarks are added as each 2027 assortment ships.',
          },
        ]}
        faqs={FAQS_2027}
        crossLinks={[
          {
            href: '/2026-sth-price-guide',
            label: '2026 Complete STH Guide (15/15)',
            sub: 'Full Case A–Q list with JJM15–JJM29 toy codes',
          },
          {
            href: '/sth-price-guide',
            label: 'All Years STH Master Index (2020–2027)',
            sub: 'Compare annual STH totals across every year',
          },
          {
            href: '/car-culture-chase-price-guide',
            label: '2026 Car Culture Gold Chases (0/5)',
            sub: 'All 8 10th Anniversary Satin Gold Chases',
          },
        ]}
      />
    </>
  );
}
