import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Flame,
  HelpCircle,
  Sparkles,
  Trophy,
} from 'lucide-react';
import type { CarModel } from '@/types/car';
import { formatUSD, getProtectorGradePrice } from '@/lib/cars';
import { PriceTrendBadge } from './PriceTrendBadge';
import { AddToGarageButton } from './AddToGarageButton';

const CASE_ORDER = [
  'A',
  'B',
  'C',
  'D',
  'E',
  'F',
  'G',
  'H',
  'J',
  'K',
  'L',
  'M',
  'N',
  'P',
  'Q',
];

export interface YearlySthFaq {
  q: string;
  a: string;
}

interface YearlySthGuideViewProps {
  year: number;
  cars: CarModel[];
  badgeText: string;
  headline: string;
  intro: string;
  highlights: Array<{ title: string; body: string }>;
  faqs: YearlySthFaq[];
  crossLinks: Array<{ href: string; label: string; sub: string }>;
}

export function YearlySthGuideView({
  year,
  cars,
  badgeText,
  headline,
  intro,
  highlights,
  faqs,
  crossLinks,
}: YearlySthGuideViewProps) {
  const orderedCars = [...cars].sort((a, b) => {
    const ai = CASE_ORDER.indexOf(a.caseLetter.toUpperCase());
    const bi = CASE_ORDER.indexOf(b.caseLetter.toUpperCase());
    const aPos = ai === -1 ? 99 : ai;
    const bPos = bi === -1 ? 99 : bi;
    return aPos - bPos || b.estimatedCardedPrice - a.estimatedCardedPrice;
  });

  const totalCarded = orderedCars.reduce(
    (sum, c) => sum + c.estimatedCardedPrice,
    0
  );
  const totalLoose = orderedCars.reduce(
    (sum, c) => sum + c.estimatedLoosePrice,
    0
  );
  const avgCarded = Math.round(totalCarded / Math.max(orderedCars.length, 1));
  const topGrail = orderedCars.reduce<CarModel | null>(
    (best, cur) =>
      !best || cur.estimatedCardedPrice > best.estimatedCardedPrice
        ? cur
        : best,
    null
  );

  return (
    <div>
      {/* Hero Header */}
      <section className="spectra-grid border-b border-slate-800 bg-motorsport-950 text-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-slate-400"
          >
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <span>/</span>
            <Link href="/sth-price-guide" className="hover:text-white">
              STH Price Guide
            </Link>
            <span>/</span>
            <span className="font-semibold text-amber-400">{year} STH List</span>
          </nav>

          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/15 px-3 py-1 text-xs font-black uppercase tracking-wider text-amber-300">
              <Flame className="h-3.5 w-3.5" />
              {badgeText}
            </span>
            <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">
              {headline}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              {intro}
            </p>
          </div>

          {/* KPI Strip */}
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Confirmed {year} Cases
              </p>
              <p className="tabular-nums mt-1 text-2xl font-black text-white">
                {orderedCars.length} / 15
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Full Set Value (Carded)
              </p>
              <p className="tabular-nums mt-1 text-2xl font-black text-amber-400">
                {formatUSD(totalCarded)}
              </p>
              <p className="mt-0.5 text-[11px] text-slate-400">
                Loose total: {formatUSD(totalLoose)}
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Avg. Carded Value
              </p>
              <p className="tabular-nums mt-1 text-2xl font-black text-white">
                {formatUSD(avgCarded)}
              </p>
            </div>
            <div className="rounded-xl border border-amber-400/30 bg-amber-400/10 p-4">
              <p className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-amber-300">
                <Trophy className="h-3.5 w-3.5" />
                #1 {year} Grail STH
              </p>
              <p className="tabular-nums mt-1 text-xl font-black text-white">
                {topGrail ? formatUSD(topGrail.estimatedCardedPrice) : '—'}
              </p>
              {topGrail && (
                <Link
                  href={`/cars/${topGrail.slug}`}
                  className="mt-0.5 block truncate text-xs font-semibold text-amber-300 hover:underline"
                >
                  Case {topGrail.caseLetter} · {topGrail.modelName}
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Case-by-Case Master Checklist Table */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-black tracking-tight text-slate-950 sm:text-2xl">
              {year} Super Treasure Hunt Checklist (Case A →{' '}
              {orderedCars[orderedCars.length - 1]?.caseLetter ?? 'Q'})
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Ordered chronologically by factory assortment case code with
              verified Mattel Toy #, Spectraflame paint, and North American USD
              market values.
            </p>
          </div>
          <Link
            href="/scan"
            className="inline-flex items-center gap-1.5 rounded-lg bg-amber-400 px-3.5 py-2 text-xs font-black uppercase tracking-wide text-slate-950 transition-colors hover:bg-amber-300"
          >
            <Sparkles className="h-3.5 w-3.5" />
            AI Photo Price Check
          </Link>
        </div>

        <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-slate-900 text-[11px] font-bold uppercase tracking-wider text-slate-300">
              <tr>
                <th className="px-4 py-3.5">Case</th>
                <th className="px-4 py-3.5">Toy #</th>
                <th className="px-4 py-3.5">Casting &amp; Spectraflame Finish</th>
                <th className="px-4 py-3.5 text-right">Loose</th>
                <th className="px-4 py-3.5 text-right">Carded</th>
                <th className="hidden px-4 py-3.5 text-right md:table-cell">
                  Protector
                </th>
                <th className="hidden px-4 py-3.5 text-right sm:table-cell">
                  30d
                </th>
                <th className="px-4 py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {orderedCars.map((car) => (
                <tr
                  key={car.id}
                  className="transition-colors hover:bg-slate-50/90"
                >
                  <td className="whitespace-nowrap px-4 py-3.5">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-amber-100 text-xs font-black text-amber-900">
                      {car.caseLetter}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 font-mono text-xs font-bold text-slate-700">
                    {car.toyNumber}
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-start gap-2.5">
                      <span
                        className="mt-1.5 h-3 w-3 shrink-0 rounded-full ring-2 ring-slate-200"
                        style={{ backgroundColor: car.accentColor }}
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <Link
                          href={`/cars/${car.slug}`}
                          className="inline-flex items-center gap-1 font-extrabold text-slate-950 hover:text-amber-700"
                        >
                          <span>{car.modelName}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                        </Link>
                        <p className="mt-0.5 text-xs text-slate-500">
                          {car.color} · {car.subSeries} · {car.wheelType}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="tabular-nums whitespace-nowrap px-4 py-3.5 text-right font-semibold text-slate-700">
                    {formatUSD(car.estimatedLoosePrice)}
                  </td>
                  <td className="tabular-nums whitespace-nowrap px-4 py-3.5 text-right font-black text-slate-950">
                    {formatUSD(car.estimatedCardedPrice)}
                  </td>
                  <td className="tabular-nums hidden whitespace-nowrap px-4 py-3.5 text-right font-bold text-emerald-700 md:table-cell">
                    {formatUSD(getProtectorGradePrice(car))}
                  </td>
                  <td className="hidden whitespace-nowrap px-4 py-3.5 text-right sm:table-cell">
                    <PriceTrendBadge trend={car.priceTrend30d} />
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 text-right">
                    <AddToGarageButton carId={car.id} size="sm" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Editorial Highlights */}
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center gap-2 text-amber-600">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <h3 className="text-sm font-black text-slate-950">
                  {item.title}
                </h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.body}
              </p>
            </div>
          ))}
        </div>

        {/* Cross-Links */}
        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {crossLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-colors hover:border-amber-300 hover:bg-amber-50/40"
            >
              <div>
                <p className="text-sm font-black text-slate-950 group-hover:text-amber-800">
                  {link.label}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">{link.sub}</p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-amber-600" />
            </Link>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="mt-10">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-amber-600" />
            <h2 className="text-xl font-black tracking-tight text-slate-950">
              {year} Super Treasure Hunt FAQ
            </h2>
          </div>
          <div className="mt-4 space-y-3">
            {faqs.map((faq) => (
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
        </div>
      </section>
    </div>
  );
}
