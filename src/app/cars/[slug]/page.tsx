import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  Package,
  ShieldCheck,
  ShoppingCart,
  TrendingUp,
} from 'lucide-react';
import {
  brandToSlug,
  formatUSD,
  getAllCars,
  getCarBySlug,
  getCarMaker,
  getCarSeoDescription,
  getCarSeoTitle,
  getPackagingLabels,
  getProtectorGradePrice,
  getRelatedCars,
  getSeriesFullName,
  isBoxedDiecast,
  SITE_URL,
} from '@/lib/cars';
import {
  buildAmazonSearchUrl,
  buildEbayActiveUrl,
  buildEbaySoldUrl,
  buildProtectorAmazonUrl,
} from '@/lib/affiliate';
import { CarVisualBadge } from '@/components/CarVisualBadge';
import { PriceTrendBadge } from '@/components/PriceTrendBadge';
import { AddToGarageButton } from '@/components/AddToGarageButton';
import { CarCard } from '@/components/CarCard';

export function generateStaticParams() {
  return getAllCars().map((car) => ({
    slug: car.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const car = getCarBySlug(slug);
  if (!car) return {};

  const title = getCarSeoTitle(car);
  const description = getCarSeoDescription(car);

  return {
    title,
    description,
    alternates: {
      canonical: `/cars/${car.slug}`,
    },
    openGraph: {
      type: 'article',
      url: `${SITE_URL}/cars/${car.slug}`,
      title,
      description,
      images: [
        {
          url: `${SITE_URL}/og-image.png`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${SITE_URL}/og-image.png`],
    },
  };
}

export default async function CarDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const car = getCarBySlug(slug);
  if (!car) notFound();

  const protectorPrice = getProtectorGradePrice(car);
  const relatedCars = getRelatedCars(car, 6);
  const seriesFullName = getSeriesFullName(car.series);
  const maker = getCarMaker(car.series);
  const pkg = getPackagingLabels(car.series);
  const boxed = isBoxedDiecast(car.series);

  const ebayActiveUrl = buildEbayActiveUrl(
    car.ebaySearchQuery,
    `car_${car.toyNumber}`
  );
  const ebaySoldUrl = buildEbaySoldUrl(
    car.ebaySearchQuery,
    `sold_${car.toyNumber}`
  );
  const amazonCaseUrl = buildAmazonSearchUrl(car.amazonSearchQuery);
  const protectorAmazonUrl = buildProtectorAmazonUrl(car.series);

  const protectorLabel = boxed
    ? 'Clear 1:64 Plastic Box Protectors for Mini GT & Kaido House (10-Pack)'
    : car.series === 'STH'
      ? 'Mainline Card UV Clamshell Protectors (10-Pack)'
      : 'Car Culture / RLC Wide UV Clamshell Protectors (10-Pack)';

  const seriesHub =
    car.series === 'STH'
      ? car.year === 2026
        ? {
            name: '2026 STH Price Guide',
            path: '/2026-sth-price-guide',
            url: `${SITE_URL}/2026-sth-price-guide`,
          }
        : car.year === 2027
          ? {
              name: '2027 STH Price Guide',
              path: '/2027-sth-price-guide',
              url: `${SITE_URL}/2027-sth-price-guide`,
            }
          : {
              name: 'STH Price Guide',
              path: '/sth-price-guide',
              url: `${SITE_URL}/sth-price-guide`,
            }
      : car.series === 'RLC'
        ? {
            name: 'RLC Price Guide',
            path: '/rlc-price-guide',
            url: `${SITE_URL}/rlc-price-guide`,
          }
        : car.series === 'Kaido House'
          ? {
              name: 'Kaido House Price Guide',
              path: '/kaido-house-price-guide',
              url: `${SITE_URL}/kaido-house-price-guide`,
            }
          : car.series === 'Mini GT'
            ? {
                name: 'Mini GT Price Guide',
                path: '/mini-gt-price-guide',
                url: `${SITE_URL}/mini-gt-price-guide`,
              }
            : {
                name: 'Car Culture & Chase Guide',
                path: '/car-culture-chase-price-guide',
                url: `${SITE_URL}/car-culture-chase-price-guide`,
              };

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: boxed
      ? `${car.year} ${maker} ${car.modelName} (${car.toyNumber})`
      : `${car.year} Hot Wheels ${seriesFullName} ${car.modelName}`,
    image: [`${SITE_URL}/og-image.png`],
    sku: car.toyNumber,
    mpn: car.toyNumber,
    brand: {
      '@type': 'Brand',
      name: car.brand,
    },
    category: '1:64 Diecast Model Cars',
    description: getCarSeoDescription(car),
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'USD',
      lowPrice: car.estimatedLoosePrice,
      highPrice: protectorPrice,
      offerCount: 3,
      availability: 'https://schema.org/InStock',
      url: `${SITE_URL}/cars/${car.slug}`,
    },
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: SITE_URL,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: seriesHub.name,
        item: seriesHub.url,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: `${car.year} ${car.modelName}`,
        item: `${SITE_URL}/cars/${car.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-500"
        >
          <Link href="/" className="hover:text-slate-900">
            Price Guide
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href={seriesHub.path} className="hover:text-slate-900">
            {seriesHub.name}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="truncate text-slate-900">
            {car.year} {car.modelName}
          </span>
        </nav>

        {/* Main 2-column Hero */}
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Visual Card & Authentication Details */}
          <div className="space-y-6 lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="p-4 sm:p-6">
                <CarVisualBadge car={car} size="hero" />

                <div className="mt-5 flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-slate-900 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
                    {car.year} Release
                  </span>
                  <span className="rounded-md bg-amber-100 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-900">
                    {car.rarityTier}
                  </span>
                  <span className="font-mono rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-bold text-slate-700">
                    {boxed ? `SKU ${car.toyNumber}` : `Toy #${car.toyNumber}`}
                  </span>
                  <PriceTrendBadge trend={car.priceTrend30d} suffix="30d" />
                </div>

                <h1 className="mt-4 text-2xl font-black tracking-tight text-slate-950 sm:text-4xl">
                  {boxed
                    ? `${maker} ${car.modelName}`
                    : `${car.year} Hot Wheels ${car.modelName}`}
                </h1>
                <p className="mt-2 text-sm font-medium text-slate-600 sm:text-base">
                  {seriesFullName} • {car.color} • {pkg.editionPrefix}
                  {car.caseLetter}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <AddToGarageButton
                    carId={car.id}
                    size="lg"
                    className="shadow-sm"
                  />
                  <Link
                    href="/my-garage"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 transition-colors hover:bg-slate-50"
                  >
                    Open My Garage
                  </Link>
                </div>
              </div>
            </div>

            {/* Authentication Specs Table */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-200 bg-slate-50 px-5 py-4 sm:px-6">
                <h2 className="text-base font-black text-slate-950 sm:text-lg">
                  Specifications &amp; Authentication Checklist
                </h2>
              </div>

              <dl className="grid divide-y divide-slate-100 sm:grid-cols-2 sm:divide-y-0">
                {[
                  [pkg.skuLabel, car.toyNumber],
                  ['Release Year', String(car.year)],
                  ['Brand / Marque', car.brand],
                  ['Series / Line', `${car.series} — ${car.subSeries}`],
                  [pkg.editionLabel, `${pkg.editionPrefix}${car.caseLetter}`],
                  ['Rarity Tier', car.rarityTier],
                  ['Paint / Finish', car.color],
                  ['Wheel Type', car.wheelType],
                ].map(([label, value], index) => (
                  <div
                    key={label}
                    className={`px-5 py-3.5 sm:px-6 ${
                      index >= 2 ? 'sm:border-t sm:border-slate-100' : ''
                    } ${index % 2 === 1 ? 'sm:border-l sm:border-slate-100' : ''}`}
                  >
                    <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      {label}
                    </dt>
                    <dd className="mt-1 text-sm font-bold text-slate-900">
                      {label === 'Brand / Marque' ? (
                        <Link
                          href={`/brands/${brandToSlug(car.brand)}`}
                          className="text-sky-700 hover:underline"
                        >
                          {value} Price Guide →
                        </Link>
                      ) : (
                        value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="border-t border-slate-200 bg-slate-50/70 px-5 py-5 sm:px-6">
                <h3 className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                  Key Authenticity &amp; Buying Checks
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {car.authenticationNotes.map((note) => (
                    <li
                      key={note}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right: Valuation Dashboard + Affiliate Comparison CTAs */}
          <div className="space-y-5 lg:col-span-5">
            {/* 3-Tier Valuation Board */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-200 bg-slate-950 px-5 py-4 text-white sm:px-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-black uppercase tracking-wider text-amber-400">
                    Current Market Valuation (USD)
                  </h2>
                  <TrendingUp className="h-4 w-4 text-emerald-400" />
                </div>
                <p className="mt-1 text-xs text-slate-400">
                  North American secondary-market benchmark estimates
                </p>
              </div>

              <div className="divide-y divide-slate-100">
                <div className="flex items-center justify-between px-5 py-4 sm:px-6">
                  <div>
                    <p className="text-sm font-extrabold text-slate-900">
                      Loose Value
                    </p>
                    <p className="text-xs text-slate-500">
                      {boxed
                        ? 'Opened / out of box, mint paint'
                        : 'Unboxed, mint paint, no card'}
                    </p>
                  </div>
                  <p className="tabular-nums text-2xl font-black text-slate-700">
                    {formatUSD(car.estimatedLoosePrice)}
                  </p>
                </div>

                <div className="flex items-center justify-between bg-amber-50/70 px-5 py-5 sm:px-6">
                  <div>
                    <span className="inline-block rounded bg-amber-400 px-1.5 py-0.5 text-[10px] font-black uppercase text-slate-950">
                      Benchmark
                    </span>
                    <p className="mt-1 text-sm font-extrabold text-slate-950">
                      {pkg.sealedLong}
                    </p>
                    <p className="text-xs text-slate-600">
                      {boxed
                        ? 'Factory cellophane / unopened box'
                        : 'Factory sealed, sharp corners'}
                    </p>
                  </div>
                  <p className="tabular-nums text-3xl font-black text-slate-950">
                    {formatUSD(car.estimatedCardedPrice)}
                  </p>
                </div>

                <div className="flex items-center justify-between px-5 py-4 sm:px-6">
                  <div>
                    <p className="text-sm font-extrabold text-slate-900">
                      {pkg.topGrade}
                    </p>
                    <p className="text-xs text-slate-500">
                      {boxed
                        ? 'Pristine box + clear protector (+15%)'
                        : 'Gem-mint carded + UV clamshell (+15%)'}
                    </p>
                  </div>
                  <p className="tabular-nums text-2xl font-black text-emerald-700">
                    {formatUSD(protectorPrice)}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-5 py-3 text-xs sm:px-6">
                <span className="font-semibold text-slate-600">
                  30-Day Market Trend
                </span>
                <PriceTrendBadge trend={car.priceTrend30d} />
              </div>
            </div>

            {/* One-Click Comparison & Affiliate CTAs */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="text-base font-black text-slate-950">
                Compare Prices &amp; Shop Now
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-500">
                Direct search links pre-filled with the exact casting name,
                year, and {boxed ? 'SKU number' : 'toy number'}.
              </p>

              <div className="mt-4 space-y-3">
                {/* Primary eBay CTA */}
                <a
                  href={ebayActiveUrl}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0064d2] px-5 py-3.5 text-sm font-extrabold text-white shadow-md shadow-blue-600/20 transition-all hover:bg-[#0053ad] active:scale-[0.99]"
                >
                  <ShoppingCart className="h-4 w-4" />
                  <span>Compare Active Listings on eBay</span>
                  <ExternalLink className="h-4 w-4 opacity-80" />
                </a>

                {/* Sold Comps Quick Link */}
                <a
                  href={ebaySoldUrl}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-xs font-bold text-blue-900 transition-colors hover:bg-blue-100"
                >
                  <span>Verify Recent eBay Sold Prices (Comps)</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                {/* Secondary Amazon CTA */}
                <a
                  href={amazonCaseUrl}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#ff9900] px-5 py-3.5 text-sm font-extrabold text-slate-950 shadow-sm transition-all hover:bg-[#e68a00] active:scale-[0.99]"
                >
                  <Package className="h-4 w-4" />
                  <span>
                    {boxed
                      ? `Shop ${maker} Models on Amazon`
                      : 'Shop Sealed Cases & Sets on Amazon'}
                  </span>
                  <ExternalLink className="h-4 w-4 opacity-80" />
                </a>
              </div>

              <p className="mt-3 text-center text-[11px] text-slate-400">
                Affiliate links may earn us a small commission at no extra cost
                to you.
              </p>
            </div>

            {/* Protector Accessory Cross-Sell Card */}
            <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white p-5 shadow-sm sm:p-6">
              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="inline-block rounded bg-emerald-100 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-emerald-800">
                    Preservation Upgrade
                  </span>
                  <h3 className="mt-1.5 text-sm font-extrabold leading-snug text-slate-950 sm:text-base">
                    {boxed
                      ? 'Protect This Box: 1:64 Clear Box Protectors (10-Pack)'
                      : 'Protect This Card: UV Clamshell Protectors (10-Pack)'}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {protectorLabel}.{' '}
                    {boxed
                      ? 'Prevent corner dings, shelf wear, and dust to preserve up to +15% Mint Box value.'
                      : 'Prevent soft corners, J-hook tears, and sun fading to preserve up to +15% Protector Grade value.'}
                  </p>
                  <a
                    href={protectorAmazonUrl}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="mt-3.5 inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-extrabold text-white transition-colors hover:bg-emerald-800"
                  >
                    <span>Shop Protectors on Amazon</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Models Internal Links */}
        <section className="mt-14 border-t border-slate-200 pt-10">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
                Internal Price Index
              </p>
              <h2 className="mt-1 text-2xl font-black tracking-tight text-slate-950">
                Related {car.brand} &amp; {car.year} Collector Models
              </h2>
            </div>
            <Link
              href="/"
              className="inline-flex items-center gap-1 text-sm font-bold text-sky-700 hover:text-sky-900"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to All Models
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {relatedCars.map((related) => (
              <CarCard key={related.id} car={related} />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
