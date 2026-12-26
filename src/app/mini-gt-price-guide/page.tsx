import type { Metadata } from 'next';
import Link from 'next/link';
import { HelpCircle } from 'lucide-react';
import { getMiniGtCars, SITE_URL } from '@/lib/cars';
import { SeriesGuideClient } from '@/components/SeriesGuideClient';

export const metadata: Metadata = {
  title:
    'Mini GT 1:64 Price Guide (MGT00009–MGT01052) & Mijo Chase Values | DiecastPriceCheck',
  description:
    'Live Mini GT 1:64 price guide covering AO Racing Porsche 911 GT3 R Roxy (MGT00872, MGT01052), Top Secret Gold R34 (MGT00676), LB-Silhouette WORKS GT 35GT-RR & S15, BAPE RX-7, and Mijo Exclusive Raw Chases.',
  alternates: {
    canonical: '/mini-gt-price-guide',
  },
  openGraph: {
    url: `${SITE_URL}/mini-gt-price-guide`,
    title:
      'Mini GT 1:64 Price Guide & Mijo Chase Values (MGT00009–MGT01052)',
    description:
      'Compare Loose vs. Sealed Box USD values for top Mini GT Liberty Walk, AO Racing Roxy, Top Secret Gold & Mijo Exclusive Raw Chase models.',
    images: [`${SITE_URL}/og-image.png`],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mini GT 1:64 Price Guide & Mijo Chase Values',
    description:
      'Check Loose & Sealed Box values for Mini GT grails, LBWK Silhouettes, AO Racing Roxy & Mijo Chases.',
    images: [`${SITE_URL}/og-image.png`],
  },
};

const MINI_GT_FAQS = [
  {
    q: 'What is a Mini GT Mijo Exclusive Chase car?',
    a: 'For US distribution through M&J Toys (Mijo Exclusives), Mini GT releases blister-carded editions (-BL / -MJ) where a small fraction of each production run is replaced by an unpainted bare-metal Raw Chase with accented trim and wheels—such as the MGT00649 LB-Super Silhouette S15 ADVAN Chase. Because the blister is clear, Mijo Chases are immediately visible in the package.',
  },
  {
    q: 'Why do early Mini GT Liberty Walk numbers (MGT00009–MGT00245) cost so much?',
    a: 'Mini GT never re-runs exact discontinued SKUs. Early Liberty Walk GT-R R35 releases like MGT00009 Matte White (TRU Japan), MGT00076 Pink Pig, and MGT00168/MGT00245 LB-Silhouette 35GT-RR Ver.1 had much smaller initial production runs before Mini GT exploded globally, creating permanent scarcity.',
  },
  {
    q: 'Is Mini GT paper box (-L / -R) or US blister pack (-BL) worth more?',
    a: 'For standard releases, international paper boxes (-L LHD / -R RHD) and US Mijo blister packs (-BL) trade within 5%–10% of each other depending on buyer preference. For Mijo Exclusive Raw Chases, however, keeping the factory-sealed blister card uncreased is essential to command top resale value.',
  },
];

export default function MiniGtPriceGuidePage() {
  const cars = getMiniGtCars();

  const collectionJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Mini GT 1:64 Price Guide & Mijo Chase Values',
    url: `${SITE_URL}/mini-gt-price-guide`,
    description:
      'Secondary-market USD price guide for sought-after TSM Mini GT 1:64 models, AO Racing Porsche 911 GT3 R Roxy, Liberty Walk Silhouettes, Top Secret, and Mijo Raw Chases.',
  };

  const itemListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Top Mini GT 1:64 Grails & Mijo Exclusive Chases',
    numberOfItems: cars.length,
    itemListElement: cars.map((car, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: `Mini GT ${car.toyNumber} ${car.modelName}`,
      url: `${SITE_URL}/cars/${car.slug}`,
    })),
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: MINI_GT_FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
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
        name: 'Mini GT Price Guide',
        item: `${SITE_URL}/mini-gt-price-guide`,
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

      <SeriesGuideClient
        cars={cars}
        variant="mini-gt"
        badgeLabel="TSM Models · MGT Collector Index"
        titlePrefix="Mini GT 1:64"
        titleHighlight="Price Guide"
        description={`Track ${cars.length} high-demand TSM Mini GT 1:64 releases (MGT00009–MGT01052)—from AO Racing Roxy Porsche 911 GT3 R and Top Secret Gold R34 to early Liberty Walk 35GT-RR grails, BAPE RX-7, and Mijo Exclusive Raw Chases.`}
      />

      {/* Mini GT Collector FAQ + Silo Cross-link */}
      <section className="mx-auto max-w-4xl px-4 pb-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5">
          <div>
            <p className="text-sm font-black text-slate-950">
              Hunting Kaido House x Mini GT Raw Chases too?
            </p>
            <p className="mt-0.5 text-xs text-slate-600">
              Check KHMG001–KHMG276 Datsun 510, Skyline R34/R33, Silverado &amp;
              BLKLTD /300 valuations.
            </p>
          </div>
          <Link
            href="/kaido-house-price-guide"
            className="rounded-lg bg-emerald-600 px-4 py-2 text-xs font-black text-white transition-colors hover:bg-emerald-500"
          >
            Open Kaido House Guide →
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <HelpCircle className="h-5 w-5 text-indigo-600" />
          <h2 className="text-xl font-black tracking-tight text-slate-950">
            Mini GT Collector FAQ
          </h2>
        </div>
        <div className="mt-4 space-y-3">
          {MINI_GT_FAQS.map((faq) => (
            <details
              key={faq.q}
              className="group rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-sm"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-extrabold text-slate-900 sm:text-base">
                <span>{faq.q}</span>
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 text-lg font-bold leading-none text-slate-600 transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 border-t border-slate-100 pt-3 text-sm leading-relaxed text-slate-600">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
