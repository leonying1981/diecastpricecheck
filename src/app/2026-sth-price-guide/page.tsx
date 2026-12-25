import type { Metadata } from 'next';
import { getSthCars, SITE_URL } from '@/lib/cars';
import {
  YearlySthGuideView,
  type YearlySthFaq,
} from '@/components/YearlySthGuideView';

export const metadata: Metadata = {
  title:
    '2026 Hot Wheels Super Treasure Hunt (STH) Price Guide — All 15 Cases A–Q | DiecastPriceCheck',
  description:
    'Complete 2026 Hot Wheels Super Treasure Hunt list and price guide (Cases A–Q, JJM15–JJM29). Check Loose, Mint Carded & Protector Grade values for Ferrari F40 Competizione, Porsche 911 Carrera RS 2.7, Ford Mustang GTD, and all 15 2026 STHs.',
  alternates: {
    canonical: '/2026-sth-price-guide',
  },
  openGraph: {
    url: `${SITE_URL}/2026-sth-price-guide`,
    title:
      '2026 Hot Wheels Super Treasure Hunt (STH) Price Guide — All 15 Cases A–Q',
    description:
      'Full 2026 STH checklist from Case A Drift-Ender (JJM15) to Case Q 67 Pontiac Firebird 400 (JJM29) with live USD values.',
    images: [`${SITE_URL}/og-image.png`],
  },
  twitter: {
    card: 'summary_large_image',
    title: '2026 Hot Wheels STH Price Guide (All 15 Cases A–Q)',
    description:
      'Check Loose, Mint Carded & Protector Grade values for every 2026 Hot Wheels Super Treasure Hunt.',
    images: [`${SITE_URL}/og-image.png`],
  },
};

const FAQS_2026: YearlySthFaq[] = [
  {
    q: 'How many 2026 Hot Wheels Super Treasure Hunts are in the full set?',
    a: 'There are exactly 15 Super Treasure Hunts in the 2026 Hot Wheels mainline—one hidden per factory case from Case A through Case Q (Mattel skips the letters I and O). Toy numbers run from JJM15 (Case A Drift-Ender) through JJM29 (Case Q 1967 Pontiac Firebird 400).',
  },
  {
    q: 'Which 2026 Hot Wheels Super Treasure Hunt is the most valuable?',
    a: 'The Case C Ferrari F40 Competizione (JJM17) in Spectraflame Grigio Nardo is the #1 Grail of 2026, averaging around $185 Mint Carded and $98 Loose as Ferrari returned to the Hot Wheels STH lineup. The Case M Porsche 911 Carrera RS 2.7 (JJM24) in Spectraflame Root Beer ranks #2 around $124 Carded.',
  },
  {
    q: 'What are the Mattel toy numbers for the 2026 Super Treasure Hunts?',
    a: '2026 STH cards carry sequential JJM codes printed on the top-right back of the blister card: JJM15 (Drift-Ender, Case A), JJM16 (Ford Mustang GTD, B), JJM17 (Ferrari F40 Competizione, C), JJM18 (64 Impala, D), JJM19 (87 Ford Sierra Cosworth, E), JJM20 (Honda Civic Custom, F), JJM21 (Custom Otto, G), JJM22 (Lotus Sport Elise, H), JJM23 (Subaru Impreza WRX, J), JJM25 (94 Toyota Supra Tooned, K), JJM26 (Nissan Maxima Drift Car, L), JJM24 (Porsche 911 Carrera RS 2.7, M), JJM27 (23 Ram 1500, N), JJM28 (70 Plymouth AAR Cuda, P), and JJM29 (67 Pontiac Firebird 400, Q).',
  },
  {
    q: 'How much is a complete 2026 Super Treasure Hunt Master Set worth?',
    a: 'Individually, all 15 carded 2026 STHs total over $1,250 USD at year-end secondary-market averages. Sealed Mattel Creations 2026 Factory-Sealed Super Treasure Hunt sets often command an additional collector premium for guaranteed mint card corners and hologram stickers.',
  },
];

export default function Sth2026PriceGuidePage() {
  const cars2026 = getSthCars().filter((c) => c.year === 2026);

  const itemListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: '2026 Hot Wheels Super Treasure Hunts (All 15 Cases A–Q)',
    url: `${SITE_URL}/2026-sth-price-guide`,
    numberOfItems: cars2026.length,
    itemListElement: cars2026.map((car, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: `2026 Hot Wheels STH Case ${car.caseLetter} ${car.modelName} (${car.toyNumber})`,
      url: `${SITE_URL}/cars/${car.slug}`,
    })),
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS_2026.map((faq) => ({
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
        name: '2026 STH Price Guide',
        item: `${SITE_URL}/2026-sth-price-guide`,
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
        year={2026}
        cars={cars2026}
        badgeText="Complete 2026 Master Checklist · Cases A–Q"
        headline="2026 Hot Wheels Super Treasure Hunt (STH) Price Guide"
        intro="Verified Case A through Case Q valuation index for all 15 2026 Hot Wheels Super Treasure Hunts (JJM15–JJM29). Compare Loose, Mint Carded, and Protector Grade USD values anchored by Ferrari's return with the Case C F40 Competizione and Case M Porsche 911 Carrera RS 2.7."
        highlights={[
          {
            title: 'Ferrari Returns to STH (Case C)',
            body: 'The Spectraflame Grigio Nardo Ferrari F40 Competizione (JJM17) is the defining Grail of 2026, pulling strong demand from both mainline hunters and exotic collectors.',
          },
          {
            title: 'Strong JDM & Euro Middle Wave',
            body: 'Cases F through M deliver back-to-back enthusiast hits: Honda Civic Custom, Custom Otto, Subaru Impreza WRX, Tooned 94 Supra, Nissan Maxima Drift Car, and Porsche 911 Carrera RS 2.7.',
          },
          {
            title: 'Late-Year Case P & Q Scarcity',
            body: 'Late Q4 cases (' + "'70 Plymouth AAR Cuda & '67 Pontiac Firebird 400" + ') historically see uneven North American retail distribution, supporting resilient carded prices.',
          },
        ]}
        faqs={FAQS_2026}
        crossLinks={[
          {
            href: '/2027-sth-price-guide',
            label: '2027 Early STH List (Cases A–H)',
            sub: 'Track Ferrari 12Cilindri, Porsche 911 Carrera T & BMW M4 GT3',
          },
          {
            href: '/car-culture-chase-price-guide',
            label: '2026 Car Culture Gold Chases (0/5)',
            sub: 'All 8 10th Anniversary Satin Gold Chases with values',
          },
          {
            href: '/rlc-price-guide',
            label: '2026 RLC Exclusives & Chrome Chases',
            sub: 'Ferrari F40 RLC, RWB Porsche 930 & /5,000 Chases',
          },
        ]}
      />
    </>
  );
}
