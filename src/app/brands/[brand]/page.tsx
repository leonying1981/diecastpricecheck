import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronRight, Trophy } from 'lucide-react';
import {
  formatUSD,
  getAllBrands,
  getCarsByBrandSlug,
  SITE_URL,
} from '@/lib/cars';
import { CarCard } from '@/components/CarCard';

export function generateStaticParams() {
  return getAllBrands().map((b) => ({ brand: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ brand: string }>;
}): Promise<Metadata> {
  const { brand: slug } = await params;
  const data = getCarsByBrandSlug(slug);
  if (!data) return {};

  const title = `Hot Wheels ${data.brand} Price Guide — STH, RLC & Chase Values | DiecastPriceCheck`;
  const description = `Compare 2020–2026 market values for ${data.cars.length} collectible Hot Wheels ${data.brand} releases across Super Treasure Hunts (STH), RLC exclusives, and Car Culture Chase 0/5 models.`;

  return {
    title,
    description,
    alternates: { canonical: `/brands/${slug}` },
    openGraph: {
      url: `${SITE_URL}/brands/${slug}`,
      title,
      description,
    },
  };
}

export default async function BrandHubPage({
  params,
}: {
  params: Promise<{ brand: string }>;
}) {
  const { brand: slug } = await params;
  const data = getCarsByBrandSlug(slug);
  if (!data) notFound();

  const { brand, cars } = data;
  const totalCarded = cars.reduce((s, c) => s + c.estimatedCardedPrice, 0);
  const sthCount = cars.filter((c) => c.series === 'STH').length;
  const rlcCount = cars.filter((c) => c.series === 'RLC').length;
  const ccCount = cars.filter((c) => c.series === 'Car Culture').length;
  const topCar = cars[0];
  const otherBrands = getAllBrands()
    .filter((b) => b.slug !== slug)
    .slice(0, 8);

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      {
        '@type': 'ListItem',
        position: 2,
        name: `${brand} Price Guide`,
        item: `${SITE_URL}/brands/${slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="spectra-grid border-b border-slate-800 bg-motorsport-950 text-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-1.5 text-xs font-semibold text-slate-400"
          >
            <Link href="/" className="hover:text-white">
              Price Guide
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-amber-300">{brand}</span>
          </nav>

          <h1 className="text-3xl font-black tracking-tight sm:text-5xl">
            Hot Wheels <span className="text-amber-400">{brand}</span> Price
            Guide
          </h1>
          <p className="mt-2.5 max-w-2xl text-sm text-slate-300 sm:text-base">
            All {cars.length} indexed {brand} 1:64 collector models across Super
            Treasure Hunts ({sthCount}), RLC exclusives ({rlcCount}), and Car
            Culture / Chase ({ccCount}).
          </p>

          <div className="mt-7 grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Indexed {brand} Models
              </p>
              <p className="tabular-nums mt-1 text-2xl font-black text-white">
                {cars.length}
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Combined Carded Value
              </p>
              <p className="tabular-nums mt-1 text-2xl font-black text-amber-400">
                {formatUSD(totalCarded)}
              </p>
            </div>
            <div className="rounded-xl border border-amber-400/30 bg-amber-400/10 p-4">
              <p className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-amber-300">
                <Trophy className="h-3.5 w-3.5" />
                Top {brand} Grail
              </p>
              <p className="tabular-nums mt-1 text-xl font-black text-white">
                {formatUSD(topCar.estimatedCardedPrice)}
              </p>
              <p className="truncate text-xs font-semibold text-amber-200">
                {topCar.year} {topCar.modelName}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {cars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>

        <div className="mt-12 border-t border-slate-200 pt-8">
          <h2 className="text-sm font-black uppercase tracking-wider text-slate-500">
            Browse Other Marques
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {otherBrands.map((b) => (
              <Link
                key={b.slug}
                href={`/brands/${b.slug}`}
                className="rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-100"
              >
                {b.brand}{' '}
                <span className="tabular-nums text-slate-400">({b.count})</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
