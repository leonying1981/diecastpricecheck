'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  Award,
  Crown,
  Gauge,
  Search,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import type { CarModel } from '@/types/car';
import { formatUSD } from '@/lib/cars';
import { PriceTrendBadge } from './PriceTrendBadge';
import { AddToGarageButton } from './AddToGarageButton';

export type SeriesGuideVariant =
  | 'rlc'
  | 'car-culture'
  | 'kaido-house'
  | 'mini-gt';

interface SeriesGuideClientProps {
  cars: CarModel[];
  variant: SeriesGuideVariant;
  badgeLabel: string;
  titlePrefix: string;
  titleHighlight: string;
  description: string;
}

function isChaseCar(car: CarModel): boolean {
  return (
    car.caseLetter.toLowerCase().includes('chase') ||
    car.subSeries.toLowerCase().includes('chase') ||
    car.modelName.toLowerCase().includes('chase')
  );
}

const VARIANT_CONFIG: Record<
  SeriesGuideVariant,
  {
    icon: typeof Crown;
    badgeClass: string;
    highlightClass: string;
    valueClass: string;
    activePillClass: string;
    yearBadgeClass: string;
    sealedLabel: string;
    skuHeader: string;
    editionHeader: string;
    chaseButtonLabel: string;
    showChaseFilter: boolean;
    yearGroupSuffix: string;
    placeholder: string;
    thirdMetricLabel: string;
  }
> = {
  rlc: {
    icon: Crown,
    badgeClass: 'border-rose-400/40 bg-rose-500/15 text-rose-300',
    highlightClass: 'text-rose-400',
    valueClass: 'text-rose-400',
    activePillClass: 'bg-rose-600 text-white',
    yearBadgeClass: 'bg-rose-600 text-white',
    sealedLabel: 'Carded',
    skuHeader: 'Toy #',
    editionHeader: 'Set / Mix',
    chaseButtonLabel: 'Chases Only',
    showChaseFilter: false,
    yearGroupSuffix: 'RLC Exclusives',
    placeholder: 'Filter RLC by name or code...',
    thirdMetricLabel: 'Average RLC (Carded)',
  },
  'car-culture': {
    icon: Sparkles,
    badgeClass: 'border-sky-400/40 bg-sky-500/15 text-sky-300',
    highlightClass: 'text-sky-400',
    valueClass: 'text-sky-400',
    activePillClass: 'bg-sky-600 text-white',
    yearBadgeClass: 'bg-sky-500 text-white',
    sealedLabel: 'Carded',
    skuHeader: 'Toy #',
    editionHeader: 'Set / Mix',
    chaseButtonLabel: '0/5 Chases Only',
    showChaseFilter: true,
    yearGroupSuffix: 'Car Culture & Premium Releases',
    placeholder: 'Filter Premium by name or code...',
    thirdMetricLabel: '0/5 Chase Releases',
  },
  'kaido-house': {
    icon: Award,
    badgeClass: 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300',
    highlightClass: 'text-emerald-400',
    valueClass: 'text-emerald-400',
    activePillClass: 'bg-emerald-600 text-white',
    yearBadgeClass: 'bg-emerald-600 text-white',
    sealedLabel: 'Sealed Box',
    skuHeader: 'KHMG SKU',
    editionHeader: 'Edition / Chase',
    chaseButtonLabel: 'Raw Chases Only',
    showChaseFilter: true,
    yearGroupSuffix: 'Kaido House x Mini GT Releases',
    placeholder: 'Filter by KHMG#, model, or chase...',
    thirdMetricLabel: 'Raw Chase / LTD Pieces',
  },
  'mini-gt': {
    icon: Gauge,
    badgeClass: 'border-indigo-400/40 bg-indigo-500/15 text-indigo-300',
    highlightClass: 'text-indigo-400',
    valueClass: 'text-indigo-400',
    activePillClass: 'bg-indigo-600 text-white',
    yearBadgeClass: 'bg-indigo-600 text-white',
    sealedLabel: 'Sealed Box',
    skuHeader: 'MGT SKU',
    editionHeader: 'Packaging / Chase',
    chaseButtonLabel: 'Mijo Chases Only',
    showChaseFilter: true,
    yearGroupSuffix: 'Mini GT Collector Releases',
    placeholder: 'Filter by MGT00#, LBWK, Rexy...',
    thirdMetricLabel: 'Mijo Chase Editions',
  },
};

export function SeriesGuideClient({
  cars,
  variant,
  badgeLabel,
  titlePrefix,
  titleHighlight,
  description,
}: SeriesGuideClientProps) {
  const [selectedYear, setSelectedYear] = useState<number | 'all'>('all');
  const [chaseOnly, setChaseOnly] = useState(false);
  const [query, setQuery] = useState('');

  const cfg = VARIANT_CONFIG[variant];
  const Icon = cfg.icon;
  const isRlc = variant === 'rlc';

  const years = useMemo(() => {
    const unique = Array.from(new Set(cars.map((c) => c.year)));
    return unique.sort((a, b) => b - a);
  }, [cars]);

  const totals = useMemo(() => {
    const totalCarded = cars.reduce((sum, c) => sum + c.estimatedCardedPrice, 0);
    const chaseCount = cars.filter((c) => isChaseCar(c)).length;
    const grail = cars.reduce<CarModel | null>(
      (best, cur) =>
        !best || cur.estimatedCardedPrice > best.estimatedCardedPrice
          ? cur
          : best,
      null
    );
    const avgCarded = Math.round(totalCarded / Math.max(cars.length, 1));
    return { totalCarded, chaseCount, grail, avgCarded };
  }, [cars]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cars.filter((car) => {
      if (selectedYear !== 'all' && car.year !== selectedYear) return false;
      if (cfg.showChaseFilter && chaseOnly && !isChaseCar(car)) {
        return false;
      }
      if (!q) return true;
      return `${car.modelName} ${car.brand} ${car.toyNumber} ${car.subSeries} ${car.caseLetter} ${car.color} ${car.year}`
        .toLowerCase()
        .includes(q);
    });
  }, [cars, selectedYear, chaseOnly, query, cfg.showChaseFilter]);

  const groupedByYear = useMemo(() => {
    const map = new Map<number, CarModel[]>();
    for (const car of filtered) {
      const list = map.get(car.year) ?? [];
      list.push(car);
      map.set(car.year, list);
    }
    return Array.from(map.entries()).sort((a, b) => b[0] - a[0]);
  }, [filtered]);

  return (
    <div>
      {/* Hero Banner */}
      <section className="spectra-grid border-b border-slate-800 bg-motorsport-950 text-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <div className="max-w-3xl">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-black uppercase tracking-wider ${cfg.badgeClass}`}
            >
              <Icon className="h-3.5 w-3.5" />
              {badgeLabel}
            </span>
            <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">
              {titlePrefix}{' '}
              <span className={cfg.highlightClass}>{titleHighlight}</span>
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              {description}
            </p>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Indexed Models
              </p>
              <p className="tabular-nums mt-1 text-2xl font-black text-white">
                {cars.length}
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Combined {cfg.sealedLabel} Value
              </p>
              <p className={`tabular-nums mt-1 text-2xl font-black ${cfg.valueClass}`}>
                {formatUSD(totals.totalCarded)}
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                {cfg.thirdMetricLabel}
              </p>
              <p className="tabular-nums mt-1 text-2xl font-black text-white">
                {isRlc ? formatUSD(totals.avgCarded) : totals.chaseCount}
              </p>
            </div>
            <div className="rounded-xl border border-amber-400/30 bg-amber-400/10 p-4">
              <p className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-amber-300">
                <Trophy className="h-3.5 w-3.5" />
                Top Grail Value
              </p>
              <p className="tabular-nums mt-1 text-xl font-black text-white">
                {totals.grail
                  ? formatUSD(totals.grail.estimatedCardedPrice)
                  : '—'}
              </p>
              {totals.grail ? (
                <Link
                  href={`/cars/${totals.grail.slug}`}
                  className="mt-0.5 block truncate text-xs font-semibold text-amber-200 hover:underline"
                >
                  {totals.grail.toyNumber} · {totals.grail.modelName}
                </Link>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedYear('all')}
              className={`rounded-full px-3.5 py-2 text-xs font-bold transition-colors sm:text-sm ${
                selectedYear === 'all'
                  ? 'bg-slate-950 text-white'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
              }`}
            >
              All Years
            </button>
            {years.map((year) => (
              <button
                key={year}
                type="button"
                onClick={() => setSelectedYear(year)}
                className={`tabular-nums rounded-full px-3.5 py-2 text-xs font-bold transition-colors sm:text-sm ${
                  selectedYear === year
                    ? cfg.activePillClass
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                }`}
              >
                {year}
              </button>
            ))}
            {cfg.showChaseFilter && totals.chaseCount > 0 ? (
              <button
                type="button"
                onClick={() => setChaseOnly((prev) => !prev)}
                className={`rounded-full border px-3.5 py-2 text-xs font-black transition-colors sm:text-sm ${
                  chaseOnly
                    ? 'border-amber-400 bg-amber-400 text-slate-950'
                    : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100'
                }`}
              >
                {cfg.chaseButtonLabel} ({totals.chaseCount})
              </button>
            ) : null}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={cfg.placeholder}
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-9 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-400/30"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear filter"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            ) : null}
          </div>
        </div>

        {/* Yearly Grouped Tables */}
        <div className="mt-8 space-y-10">
          {groupedByYear.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
              <p className="font-bold text-slate-900">
                No models match your filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedYear('all');
                  setChaseOnly(false);
                }}
                className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-xs font-bold text-white"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            groupedByYear.map(([year, group]) => {
              const yearCardedTotal = group.reduce(
                (s, c) => s + c.estimatedCardedPrice,
                0
              );
              const yearLooseTotal = group.reduce(
                (s, c) => s + c.estimatedLoosePrice,
                0
              );

              return (
                <div
                  key={year}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-slate-900 px-5 py-4 text-white sm:px-6">
                    <div className="flex items-center gap-3">
                      <span
                        className={`tabular-nums rounded-lg px-3 py-1 text-lg font-black ${cfg.yearBadgeClass}`}
                      >
                        {year}
                      </span>
                      <div>
                        <h2 className="text-base font-black sm:text-lg">
                          {year} {cfg.yearGroupSuffix}
                        </h2>
                        <p className="text-xs text-slate-400">
                          {group.length} indexed{' '}
                          {group.length === 1 ? 'model' : 'models'}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-5 text-right">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          Year Loose Total
                        </p>
                        <p className="tabular-nums text-base font-extrabold text-slate-200 sm:text-lg">
                          {formatUSD(yearLooseTotal)}
                        </p>
                      </div>
                      <div className="border-l border-white/15 pl-5">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                          Year {cfg.sealedLabel} Total
                        </p>
                        <p className="tabular-nums text-lg font-black text-amber-400 sm:text-xl">
                          {formatUSD(yearCardedTotal)}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-slate-100 text-left text-sm">
                      <thead className="bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        <tr>
                          <th className="px-5 py-3">Model / Finish</th>
                          <th className="px-4 py-3">{cfg.editionHeader}</th>
                          <th className="px-4 py-3">{cfg.skuHeader}</th>
                          <th className="px-4 py-3 text-right">Loose</th>
                          <th className="px-4 py-3 text-right">
                            {cfg.sealedLabel}
                          </th>
                          <th className="px-4 py-3 text-center">30d Trend</th>
                          <th className="px-5 py-3 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {group.map((car) => (
                          <tr
                            key={car.id}
                            className="transition-colors hover:bg-slate-50"
                          >
                            <td className="px-5 py-3.5">
                              <Link
                                href={`/cars/${car.slug}`}
                                className="group flex items-center gap-3"
                              >
                                <span
                                  aria-hidden="true"
                                  className="h-8 w-2 shrink-0 rounded-full"
                                  style={{ backgroundColor: car.accentColor }}
                                />
                                <div>
                                  <p className="font-extrabold text-slate-900 group-hover:text-sky-700">
                                    {car.modelName}
                                  </p>
                                  <p className="text-xs text-slate-500">
                                    {car.color}
                                  </p>
                                </div>
                              </Link>
                            </td>
                            <td className="whitespace-nowrap px-4 py-3.5">
                              <span
                                className={`rounded px-2 py-0.5 text-xs font-bold ${
                                  isChaseCar(car)
                                    ? 'bg-slate-950 text-amber-300'
                                    : 'bg-slate-100 text-slate-800'
                                }`}
                              >
                                {car.caseLetter}
                              </span>
                            </td>
                            <td className="whitespace-nowrap px-4 py-3.5 font-mono text-xs font-bold text-slate-600">
                              {car.toyNumber}
                            </td>
                            <td className="tabular-nums whitespace-nowrap px-4 py-3.5 text-right font-bold text-slate-700">
                              {formatUSD(car.estimatedLoosePrice)}
                            </td>
                            <td className="tabular-nums whitespace-nowrap px-4 py-3.5 text-right text-base font-black text-slate-950">
                              {formatUSD(car.estimatedCardedPrice)}
                            </td>
                            <td className="whitespace-nowrap px-4 py-3.5 text-center">
                              <PriceTrendBadge trend={car.priceTrend30d} />
                            </td>
                            <td className="whitespace-nowrap px-5 py-3.5 text-right">
                              <div className="inline-flex items-center gap-2">
                                <AddToGarageButton carId={car.id} />
                                <Link
                                  href={`/cars/${car.slug}`}
                                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100"
                                >
                                  <span>Details</span>
                                  <ArrowUpRight className="h-3.5 w-3.5" />
                                </Link>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
}
