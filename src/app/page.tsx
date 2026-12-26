import type { Metadata } from 'next';
import Link from 'next/link';
import {
  CheckCircle2,
  Crown,
  Flame,
  HelpCircle,
  SearchCheck,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { getAllBrands, getAllCars, SITE_URL } from '@/lib/cars';
import { PriceGuideClient } from '@/components/PriceGuideClient';

export const metadata: Metadata = {
  title:
    'DiecastPriceCheck.com — Hot Wheels STH, RLC & Car Culture Chase Price Guide (2020–2027)',
  description:
    'Free mobile-first price check tool for 1:64 Hot Wheels collectors. Search 130+ verified 2020–2027 Super Treasure Hunts (all 15 2026 Cases A–Q + 2027 Cases A–H), 2026 RLC exclusives, and 10th Anniversary Car Culture Gold Chases 0/5.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    url: SITE_URL,
    title: 'DiecastPriceCheck.com — Live 1:64 Hot Wheels Price Guide (2020–2027)',
    description:
      'Instant valuations for 2026–2027 Hot Wheels Super Treasure Hunts (STH), RLC Exclusives & 10th Anniversary Gold Chase 0/5 models.',
    images: [`${SITE_URL}/og-image.png`],
  },
};

const FAQS = [
  {
    q: 'How can I tell if a Hot Wheels car is a real Super Treasure Hunt (STH)?',
    a: 'Every authentic Super Treasure Hunt combines four unmistakable factory traits: (1) glossy metallic Spectraflame paint over a polished ZAMAC body, (2) rubber Real Riders tires instead of hard plastic wheels, (3) a small "TH" logo printed somewhere on the vehicle tampo, and (4) a gold circle flame emblem printed on the cardboard card directly behind the blister.',
  },
  {
    q: 'What is the difference between a Regular Treasure Hunt (RTH) and a Super Treasure Hunt (STH)?',
    a: 'Regular Treasure Hunts use standard enamel/opaque paint, plastic wheels, and a silver/grey flame symbol behind the car. Super Treasure Hunts feature premium Spectraflame paint, rubber Real Riders tires, a gold flame icon on the card, and far lower production numbers—making STHs dramatically more valuable on the secondary market.',
  },
  {
    q: 'How do I verify real market prices using eBay Sold Listings?',
    a: 'Active asking prices on eBay often overstate what collectors actually pay. On every model page here, click our direct eBay search link and toggle "Sold Items" and "Completed Listings" in the filter sidebar. Average the 5–10 most recent identical condition sales (mint carded vs. loose) and ignore outliers with damaged cards or mismatched shipping costs.',
  },
  {
    q: 'Why is Mint Carded worth so much more than Loose—and what is Protector Grade?',
    a: 'Factory-sealed Hot Wheels STH and Chase cards typically command a 40% to 80% premium over loose cars because packaging preserves provenance and protects decals from shelf wear. Protector Grade adds roughly +15% over standard carded averages for sharp, uncreased J-hook corners, crystal-clear blisters, and immediate storage inside a rigid UV clamshell protector.',
  },
  {
    q: 'Do I need an account to track my collection in My Garage?',
    a: 'No. DiecastPriceCheck.com requires zero sign-up or passwords. Your My Garage portfolio is stored privately in your own browser using localStorage, and you can export a full CSV backup spreadsheet of your cars, conditions, quantities, and current estimated USD values at any time.',
  },
];

export default function HomePage() {
  const cars = getAllCars();
  const topBrands = getAllBrands().slice(0, 8);

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'DiecastPriceCheck.com',
    alternateName: 'DiecastPriceCheck',
    url: SITE_URL,
    description:
      'Independent North American 1:64 Hot Wheels STH, RLC, and Car Culture Chase price guide and portfolio calculator.',
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE_URL}/?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };

  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'DiecastPriceCheck.com',
    alternateName: 'DiecastPriceCheck',
    url: SITE_URL,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/icon-512.png`,
      width: 512,
      height: 512,
    },
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <PriceGuideClient cars={cars} />

      {/* Browse by Guide & Marque */}
      <section className="mx-auto mt-6 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="grid gap-3 sm:grid-cols-3">
            <Link
              href="/rlc-price-guide"
              className="group flex items-center gap-3 rounded-xl border border-rose-200 bg-rose-50/70 p-4 transition-colors hover:bg-rose-100/70"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-rose-600 text-white">
                <Crown className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-black text-slate-950">RLC Price Guide</p>
                <p className="text-xs text-slate-600">2020–2026 Exclusives &amp; Chases</p>
              </div>
            </Link>

            <Link
              href="/car-culture-chase-price-guide"
              className="group flex items-center gap-3 rounded-xl border border-sky-200 bg-sky-50/70 p-4 transition-colors hover:bg-sky-100/70"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-600 text-white">
                <Sparkles className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-black text-slate-950">Car Culture &amp; Chase</p>
                <p className="text-xs text-slate-600">2026 Gold Chases 0/5 &amp; Boulevard</p>
              </div>
            </Link>

            <Link
              href="/collector-gear"
              className="group flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 transition-colors hover:bg-emerald-100/70"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-white">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-black text-slate-950">Protectors &amp; Cases</p>
                <p className="text-xs text-slate-600">UV clamshells &amp; displays</p>
              </div>
            </Link>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
            <span className="mr-1 text-[11px] font-bold uppercase tracking-wider text-slate-500">
              1:64 Collector Brands:
            </span>
            <Link
              href="/kaido-house-price-guide"
              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-50 px-3 py-1 text-xs font-black text-emerald-900 transition-colors hover:bg-emerald-100"
            >
              Kaido House &amp; Raw Chases (KHMG)
            </Link>
            <Link
              href="/mini-gt-price-guide"
              className="inline-flex items-center gap-1.5 rounded-full border border-indigo-300 bg-indigo-50 px-3 py-1 text-xs font-black text-indigo-900 transition-colors hover:bg-indigo-100"
            >
              Mini GT &amp; Mijo Chases (MGT)
            </Link>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
            <span className="mr-1 text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Yearly STH Guides:
            </span>
            <Link
              href="/2027-sth-price-guide"
              className="inline-flex items-center gap-1 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-black text-amber-900 transition-colors hover:bg-amber-100"
            >
              <Flame className="h-3 w-3 text-amber-600" />
              2027 STH List (Cases A–H)
            </Link>
            <Link
              href="/2026-sth-price-guide"
              className="inline-flex items-center gap-1 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-black text-amber-900 transition-colors hover:bg-amber-100"
            >
              <Flame className="h-3 w-3 text-amber-600" />
              2026 STH Complete Set (15/15)
            </Link>
            <Link
              href="/sth-price-guide"
              className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-bold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-200/70"
            >
              All Years (2020–2027)
            </Link>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
            <span className="mr-1 text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Browse Marques:
            </span>
            {topBrands.map((b) => (
              <Link
                key={b.slug}
                href={`/brands/${b.slug}`}
                className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-bold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-200/70"
              >
                {b.brand}{' '}
                <span className="tabular-nums text-slate-400">({b.count})</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Collector Identification Guide (SEO Editorial Section) */}
      <section className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 bg-slate-900 px-6 py-6 text-white sm:px-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-amber-400">
                  Collector Field Guide
                </p>
                <h2 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">
                  How to Spot Genuine Super Treasure Hunts &amp; Check Comps
                </h2>
              </div>
              <Link
                href="/sth-price-guide"
                className="inline-flex items-center gap-1.5 rounded-lg bg-amber-400 px-4 py-2 text-xs font-black uppercase tracking-wide text-slate-950 transition-colors hover:bg-amber-300"
              >
                <Flame className="h-4 w-4" />
                Browse STH Price Guide
              </Link>
            </div>
          </div>

          <div className="grid gap-6 p-6 sm:p-8 md:grid-cols-3">
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100 text-amber-700">
                <Sparkles className="h-5 w-5" />
              </div>
              <h3 className="mt-3 text-base font-extrabold text-slate-900">
                1. Spectraflame Paint Finish
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Hold the casting under Target or Walmart aisle LEDs. Standard
                mainlines look opaque and flat, whereas an STH uses translucent
                metallic <strong>Spectraflame</strong> lacquer that pops with
                candy-like depth over a polished chrome-bright body.
              </p>
            </div>

            <div className="rounded-xl border border-slate-100 bg-slate-50 p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-rose-100 text-rose-700">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <h3 className="mt-3 text-base font-extrabold text-slate-900">
                2. Real Riders &amp; TH Flame Mark
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Inspect the wheels closely for two-piece{' '}
                <strong>Real Riders rubber tires</strong> (with visible tread or
                matte sidewalls), a subtle <strong>&ldquo;TH&rdquo;</strong> logo
                on the car body, and the signature{' '}
                <strong>gold circle flame</strong> printed on the backing card
                behind the blister.
              </p>
            </div>

            <div className="rounded-xl border border-slate-100 bg-slate-50 p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sky-100 text-sky-700">
                <SearchCheck className="h-5 w-5" />
              </div>
              <h3 className="mt-3 text-base font-extrabold text-slate-900">
                3. Cross-Check eBay Sold Listings
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Before paying swap-meet prices, always compare our Loose and
                Mint Carded benchmarks against recent{' '}
                <strong>eBay Sold &amp; Completed Listings</strong>. Verify the
                exact toy number (e.g., <code className="rounded bg-slate-200 px-1 py-0.5 font-mono text-xs">HKL09</code>)
                and factor in shipping costs and card corner condition.
              </p>
            </div>
          </div>

          <div className="mx-6 mb-6 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 sm:mx-8 sm:mb-8">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
            <p className="text-xs leading-relaxed text-amber-900 sm:text-sm">
              <strong>Pro Tip for Car Culture Chase Buyers:</strong> Starting in
              2022, Hot Wheels Car Culture sets include a rare black-deco{' '}
              <strong>0/5 Chase</strong> variant printed in the bottom-right
              corner of the card. Always verify the <strong>0/5</strong> badge
              and check blister edges carefully against reseals.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="mx-auto mt-12 max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-200/70 px-3 py-1 text-xs font-bold uppercase tracking-wider text-slate-700">
            <HelpCircle className="h-3.5 w-3.5" />
            Collector FAQ
          </span>
          <h2 className="mt-3 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="mt-6 space-y-3">
          {FAQS.map((faq) => (
            <details
              key={faq.q}
              className="group rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-sm transition-colors open:border-slate-300"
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
