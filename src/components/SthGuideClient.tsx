'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Flame, Search, Trophy, X } from 'lucide-react';
import type { CarModel } from '@/types/car';
import { formatUSD } from '@/lib/cars';
import { PriceTrendBadge } from './PriceTrendBadge';
import { AddToGarageButton } from './AddToGarageButton';

interface SthGuideClientProps {
  sthCars: CarModel[];
}

export function SthGuideClient({ sthCars }: SthGuideClientProps) {
  const [selectedYear, setSelectedYear] = useState<number | 'all'>('all');
  const [query, setQuery] = useState('');

  const years = useMemo(() => {
    const unique = Array.from(new Set(sthCars.map((c) => c.year)));
    return unique.sort((a, b) => b - a);
  }, [sthCars]);

  const totals = useMemo(() => {
    const totalCarded = sthCars.reduce(
      (sum, c) => sum + c.estimatedCardedPrice,
      0
    );
    const totalLoose = sthCars.reduce(
      (sum, c) => sum + c.estimatedLoosePrice,
      0
    );
    const grail = sthCars.reduce<CarModel | null>(
      (best, cur) =>
        !best || cur.estimatedCardedPrice > best.estimatedCardedPrice
          ? cur
          : best,
      null
    );
    const avgCarded = Math.round(totalCarded / Math.max(sthCars.length, 1));
    return { totalCarded, totalLoose, grail, avgCarded };
  }, [sthCars]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sthCars.filter((car) => {
      if (selectedYear !== 'all' && car.year !== selectedYear) return false;
      if (!q) return true;
      return `${car.modelName} ${car.brand} ${car.toyNumber} ${car.caseLetter} ${car.color} ${car.year}`
        .toLowerCase()
        .includes(q);
    });
  }, [sthCars, selectedYear, query]);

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
      {/* Dark Gold Header */}
      <section className="spectra-grid border-b border-slate-800 bg-motorsport-950 text-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/15 px-3 py-1 text-xs font-black uppercase tracking-wider text-amber-300">
              <Flame className="h-3.5 w-3.5" />
              2020–2027 Master Index
            </span>
            <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">
              Hot Wheels Super Treasure Hunt (STH){' '}
              <span className="text-amber-400">Price Guide</span>
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              Complete year-by-year STH price guide covering {sthCars.length}{' '}
              Super Treasure Hunts from 2020 through 2027—including all 15 2026
              Cases A–Q and early 2027 Cases A–H with verified Mattel toy codes
              and live eBay comparison links.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link
                href="/2026-sth-price-guide"
                className="inline-flex items-center gap-1 rounded-lg bg-amber-400 px-3 py-1.5 text-xs font-black text-slate-950 transition-colors hover:bg-amber-300"
              >
                2026 Full Set (15/15 Cases A–Q)
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/2027-sth-price-guide"
                className="inline-flex items-center gap-1 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-white/20"
              >
                2027 Early List (Cases A–H)
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* KPI Strip */}
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Indexed STH Models
              </p>
              <p className="tabular-nums mt-1 text-2xl font-black text-white">
                {sthCars.length}
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Combined Carded Value
              </p>
              <p className="tabular-nums mt-1 text-2xl font-black text-amber-400">
                {formatUSD(totals.totalCarded)}
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Average STH (Carded)
              </p>
              <p className="tabular-nums mt-1 text-2xl font-black text-white">
                {formatUSD(totals.avgCarded)}
              </p>
            </div>
            <div className="rounded-xl border border-amber-400/30 bg-amber-400/10 p-4">
              <p className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-amber-300">
                <Trophy className="h-3.5 w-3.5" />
                Top Grail STH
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
                  {totals.grail.year} {totals.grail.modelName}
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
                    ? 'bg-amber-400 text-slate-950'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                }`}
              >
                {year}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter STH by name or case..."
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-9 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-400/30"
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

        {/* Yearly Grouped Tables / Cards */}
        <div className="mt-8 space-y-10">
          {groupedByYear.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
              <p className="font-bold text-slate-900">
                No Super Treasure Hunts match your filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedYear('all');
                }}
                className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-xs font-bold text-white"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            groupedByYear.map(([year, cars]) => {
              const yearCardedTotal = cars.reduce(
                (s, c) => s + c.estimatedCardedPrice,
                0
              );
              const yearLooseTotal = cars.reduce(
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
                      <span className="tabular-nums rounded-lg bg-amber-400 px-3 py-1 text-lg font-black text-slate-950">
                        {year}
                      </span>
                      <div>
                        <h2 className="text-base font-black sm:text-lg">
                          {year} Super Treasure Hunts
                        </h2>
                        <p className="text-xs text-slate-400">
                          {cars.length} indexed {cars.length === 1 ? 'model' : 'models'}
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
                          Year Carded Total
                        </p>
                        <p className="tabular-nums text-lg font-black text-amber-400 sm:text-xl">
                          {formatUSD(yearCardedTotal)}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Desktop Table */}
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-slate-100 text-left text-sm">
                      <thead className="bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        <tr>
                          <th className="px-5 py-3">Model / Spectraflame Color</th>
                          <th className="px-4 py-3">Case</th>
                          <th className="px-4 py-3">Toy #</th>
                          <th className="px-4 py-3 text-right">Loose</th>
                          <th className="px-4 py-3 text-right">Carded</th>
                          <th className="px-4 py-3 text-center">30d Trend</th>
                          <th className="px-5 py-3 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {cars.map((car) => (
                          <tr
                            key={car.id}
                            className="transition-colors hover:bg-slate-50"
                          >
                            <td className="px-5 py-3.5">
                              <Link
                                href={`/cars/${car.slug}`}
                                className="flex items-center gap-3 group"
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
                              <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-800">
                                Case {car.caseLetter}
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
