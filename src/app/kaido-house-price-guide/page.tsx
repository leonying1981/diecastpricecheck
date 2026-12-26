import type { Metadata } from 'next';
import Link from 'next/link';
import { HelpCircle } from 'lucide-react';
import { getKaidoHouseCars, SITE_URL } from '@/lib/cars';
import { SeriesGuideClient } from '@/components/SeriesGuideClient';

export const metadata: Metadata = {
  title:
    'Kaido House x Mini GT Price Guide (KHMG001–KHMG276) & Raw Chase Values | DiecastPriceCheck',
  description:
    'Live 1:64 Kaido House x Mini GT price guide covering KHMG001 Datsun 510 OG Green, Raw ZAMAC Chases, BLKLTD /300 Grails, Skyline GT-R R34/R33, Larry Chen BMW M3, Honda NSX & Chevy Silverado with Loose vs. Sealed Box USD values.',
  alternates: {
    canonical: '/kaido-house-price-guide',
  },
  openGraph: {
    url: `${SITE_URL}/kaido-house-price-guide`,
    title:
      'Kaido House x Mini GT Price Guide & Raw Chase Values (KHMG001–KHMG276)',
    description:
      'Check Loose & Factory Sealed Box USD values for Kaido House Datsun 510, Skyline R34/R33, Silverado, BMW M3 BLKLTD & Raw ZAMAC Chases.',
    images: [`${SITE_URL}/og-image.png`],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kaido House x Mini GT Price Guide & Raw Chase Values',
    description:
      'Compare Loose vs. Sealed Box USD market values for top KHMG releases and Raw Chases.',
    images: [`${SITE_URL}/og-image.png`],
  },
};

const KAIDO_FAQS = [
  {
    q: 'How can I tell if a Kaido House x Mini GT car is a Raw Chase?',
    a: 'Kaido House Chases feature an unpainted bare-metal (raw ZAMAC) exterior body instead of the standard painted finish shown on the box, while keeping the graphic livery, colored interior/roll cage, opening hood, and rainbow anodized chassis. Because Kaido House boxes are blind-packed, collectors only know if a box holds a Chase once the cellophane seal is opened.',
  },
  {
    q: 'Why do sealed Kaido House boxes sell for more than opened standard cars?',
    a: 'Factory cellophane-wrapped Kaido House boxes carry a "sealed chance at a Raw Chase" premium, especially on early Series 1 releases (KHMG001–KHMG016) and high-demand R34 Skyline or Silverado drops. Once opened and confirmed as the standard painted version, the resale price reflects loose/opened-box market value.',
  },
  {
    q: 'What are Kaido House BLKLTD and KaidoHouse.com Exclusive (/300) editions?',
    a: 'BLKLTD and direct KaidoHouse.com exclusives—such as KHMG007 Datsun 510 Pro Street and KHMG155 BMW M3 (E30) BLKLTD—are ultra-limited numbered drops (often capped at 300 pieces worldwide) sold directly by Jun Imai’s studio. They represent the top Grail tier of 1:64 Kaido House collecting, routinely trading between $250 and $400+.',
  },
];

export default function KaidoHousePriceGuidePage() {
  const cars = getKaidoHouseCars();

  const collectionJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Kaido House x Mini GT Price Guide & Raw Chase Values',
    url: `${SITE_URL}/kaido-house-price-guide`,
    description:
      'Secondary-market USD price guide for Kaido House x Mini GT 1:64 diecast models (KHMG001–KHMG276), Raw ZAMAC Chases, and BLKLTD exclusives.',
  };

  const itemListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Top Kaido House x Mini GT Models & Raw Chases',
    numberOfItems: cars.length,
    itemListElement: cars.map((car, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: `Kaido House ${car.toyNumber} ${car.modelName}`,
      url: `${SITE_URL}/cars/${car.slug}`,
    })),
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: KAIDO_FAQS.map((f) => ({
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
        name: 'Kaido House Price Guide',
        item: `${SITE_URL}/kaido-house-price-guide`,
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
        variant="kaido-house"
        badgeLabel="Jun Imai · KHMG Master Index"
        titlePrefix="Kaido House x Mini GT"
        titleHighlight="Price Guide"
        description={`Track ${cars.length} high-demand Kaido House x Mini GT 1:64 models (KHMG001–KHMG276)—including Series 1 Datsun 510 Grails, Raw ZAMAC Chases, BLKLTD /300 exclusives, Skyline R34/R33, Silverado trucks, and Larry Chen's #29 7-Eleven BMW M3.`}
      />

      {/* Kaido House Collector FAQ + Silo Cross-link */}
      <section className="mx-auto max-w-4xl px-4 pb-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-indigo-200 bg-indigo-50/70 p-5">
          <div>
            <p className="text-sm font-black text-slate-950">
              Also collecting standard Mini GT &amp; Mijo Chases?
            </p>
            <p className="mt-0.5 text-xs text-slate-600">
              Browse AO Racing Roxy/Rexy, Liberty Walk 35GT-RR/S15, Top Secret
              Gold R34 &amp; Mijo Raw Chases.
            </p>
          </div>
          <Link
            href="/mini-gt-price-guide"
            className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-black text-white transition-colors hover:bg-indigo-500"
          >
            Open Mini GT Price Guide →
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <HelpCircle className="h-5 w-5 text-emerald-600" />
          <h2 className="text-xl font-black tracking-tight text-slate-950">
            Kaido House Collector FAQ
          </h2>
        </div>
        <div className="mt-4 space-y-3">
          {KAIDO_FAQS.map((faq) => (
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
