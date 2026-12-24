'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Check,
  Download,
  ImageDown,
  Minus,
  Plus,
  Search,
  Share2,
  Trash2,
  Trophy,
  Warehouse,
} from 'lucide-react';
import type { CarModel } from '@/types/car';
import { formatUSD } from '@/lib/cars';
import { useGarage } from '@/lib/garage';
import {
  buildGarageShareText,
  downloadGarageShareCardPng,
} from '@/lib/garageShareCard';

interface MyGarageClientProps {
  allCars: CarModel[];
}

export function MyGarageClient({ allCars }: MyGarageClientProps) {
  const {
    entries,
    hydrated,
    totalCount,
    addCar,
    removeCar,
    updateCondition,
    updateQuantity,
    clearGarage,
    exportCsv,
  } = useGarage();

  const [quickQuery, setQuickQuery] = useState('');
  const [shareCopied, setShareCopied] = useState(false);

  const carsById = useMemo(
    () => new Map(allCars.map((car) => [car.id, car])),
    [allCars]
  );

  const ownedRows = useMemo(() => {
    return entries
      .map((entry) => {
        const car = carsById.get(entry.carId);
        if (!car) return null;
        const unitValue =
          entry.condition === 'carded'
            ? car.estimatedCardedPrice
            : car.estimatedLoosePrice;
        return {
          entry,
          car,
          unitValue,
          subtotal: unitValue * entry.quantity,
        };
      })
      .filter((r): r is NonNullable<typeof r> => r !== null)
      .sort((a, b) => b.unitValue - a.unitValue);
  }, [entries, carsById]);

  const portfolioValue = useMemo(
    () => ownedRows.reduce((sum, r) => sum + r.subtotal, 0),
    [ownedRows]
  );

  const topCarRow = ownedRows[0] ?? null;

  const quickResults = useMemo(() => {
    const q = quickQuery.trim().toLowerCase();
    if (!q) return [];
    return allCars
      .filter((c) =>
        `${c.year} ${c.brand} ${c.modelName} ${c.toyNumber} ${c.series}`
          .toLowerCase()
          .includes(q)
      )
      .slice(0, 6);
  }, [allCars, quickQuery]);

  return (
    <div>
      {/* Header Banner */}
      <section className="spectra-grid border-b border-slate-800 bg-motorsport-950 text-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/40 bg-sky-400/15 px-3 py-1 text-xs font-black uppercase tracking-wider text-sky-300">
                <Warehouse className="h-3.5 w-3.5" />
                Private Local Storage • Zero Login
              </span>
              <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                My Garage Portfolio Calculator
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-slate-300">
                Track your diecast collection privately in your browser. Toggle
                Loose or Mint Carded condition, adjust quantities, and export a
                CSV backup spreadsheet anytime.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={ownedRows.length === 0}
                onClick={async () => {
                  const text = buildGarageShareText(
                    ownedRows.map((r) => ({
                      car: r.car,
                      condition: r.entry.condition,
                      quantity: r.entry.quantity,
                      unitValue: r.unitValue,
                      subtotal: r.subtotal,
                    })),
                    totalCount,
                    portfolioValue
                  );
                  try {
                    await navigator.clipboard.writeText(text);
                    setShareCopied(true);
                    setTimeout(() => setShareCopied(false), 2000);
                  } catch {
                    // Ignore clipboard failure
                  }
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {shareCopied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Share2 className="h-4 w-4" />
                    Copy Share Text
                  </>
                )}
              </button>
              <button
                type="button"
                disabled={ownedRows.length === 0}
                onClick={() =>
                  downloadGarageShareCardPng(
                    ownedRows.map((r) => ({
                      car: r.car,
                      condition: r.entry.condition,
                      quantity: r.entry.quantity,
                      unitValue: r.unitValue,
                      subtotal: r.subtotal,
                    })),
                    totalCount,
                    portfolioValue
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-xl border border-sky-400/40 bg-sky-500/20 px-4 py-2.5 text-sm font-bold text-sky-200 transition-colors hover:bg-sky-500/30 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ImageDown className="h-4 w-4" />
                Share Card (PNG)
              </button>
              <button
                type="button"
                disabled={ownedRows.length === 0}
                onClick={() => exportCsv(carsById)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2.5 text-sm font-black text-slate-950 transition-colors hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Download className="h-4 w-4" />
                Export CSV Backup
              </button>
              {ownedRows.length > 0 ? (
                <button
                  type="button"
                  onClick={() => {
                    if (
                      window.confirm(
                        'Remove all cars from My Garage on this device?'
                      )
                    ) {
                      clearGarage();
                    }
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-rose-600/80"
                >
                  <Trash2 className="h-4 w-4" />
                  Clear All
                </button>
              ) : null}
            </div>
          </div>

          {/* 3 Live KPI Cards */}
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-white/10 bg-white/5 p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Total Cars Owned
              </p>
              <p className="tabular-nums mt-1.5 text-3xl font-black text-white">
                {hydrated ? totalCount : 0}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                {hydrated ? ownedRows.length : 0} unique castings
              </p>
            </div>

            <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                Estimated Portfolio Value
              </p>
              <p className="tabular-nums mt-1.5 text-3xl font-black text-emerald-400">
                {hydrated ? formatUSD(portfolioValue) : '$0'}
              </p>
              <p className="mt-1 text-xs text-emerald-200/80">
                Based on selected Carded / Loose condition
              </p>
            </div>

            <div className="rounded-xl border border-amber-400/30 bg-amber-400/10 p-5">
              <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
                <Trophy className="h-3.5 w-3.5" />
                Top Value Car
              </p>
              {hydrated && topCarRow ? (
                <>
                  <p className="tabular-nums mt-1.5 text-2xl font-black text-white">
                    {formatUSD(topCarRow.unitValue)}{' '}
                    <span className="text-xs font-semibold uppercase text-amber-200">
                      ({topCarRow.entry.condition})
                    </span>
                  </p>
                  <Link
                    href={`/cars/${topCarRow.car.slug}`}
                    className="mt-1 block truncate text-xs font-bold text-amber-200 hover:underline"
                  >
                    {topCarRow.car.year} {topCarRow.car.modelName}
                  </Link>
                </>
              ) : (
                <>
                  <p className="mt-1.5 text-2xl font-black text-slate-400">—</p>
                  <p className="mt-1 text-xs text-slate-400">
                    Add a model below to start tracking
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Quick Add Bar */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <label
            htmlFor="garage-quick-add"
            className="text-sm font-extrabold text-slate-900"
          >
            Quick-Add a Model to Your Garage
          </label>
          <div className="relative mt-2.5">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              id="garage-quick-add"
              type="search"
              value={quickQuery}
              onChange={(e) => setQuickQuery(e.target.value)}
              placeholder='Type model name or toy # (e.g. "R34", "HKL09", "Rexy")...'
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm font-medium text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20"
            />
          </div>

          {quickResults.length > 0 ? (
            <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {quickResults.map((car) => (
                <div
                  key={car.id}
                  className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3"
                >
                  <div className="min-w-0">
                    <p className="truncate text-xs font-extrabold text-slate-900">
                      {car.year} {car.modelName}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {car.series} • #{car.toyNumber} • Carded{' '}
                      {formatUSD(car.estimatedCardedPrice)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => addCar(car.id, 'carded')}
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-bold text-white hover:bg-slate-800"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add
                  </button>
                </div>
              ))}
            </div>
          ) : null}
        </div>

        {/* Owned List */}
        <div className="mt-6">
          {!hydrated ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm font-medium text-slate-500">
              Loading your saved garage...
            </div>
          ) : ownedRows.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
              <Warehouse className="mx-auto h-10 w-10 text-slate-300" />
              <h2 className="mt-3 text-lg font-black text-slate-900">
                Your Garage Is Empty
              </h2>
              <p className="mx-auto mt-1 max-w-md text-sm text-slate-500">
                Use the Quick-Add search box above or browse the Price Guide and
                tap &ldquo;+ Add to My Garage&rdquo; on any car you own.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <Link
                  href="/"
                  className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-bold text-white hover:bg-slate-800"
                >
                  Browse Price Guide
                </Link>
                <Link
                  href="/sth-price-guide"
                  className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50"
                >
                  Open STH Guide
                </Link>
              </div>
            </div>
          ) : (
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="divide-y divide-slate-100">
                {ownedRows.map(({ entry, car, unitValue, subtotal }) => (
                  <div
                    key={car.id}
                    className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <span
                        aria-hidden="true"
                        className="h-12 w-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: car.accentColor }}
                      />
                      <div className="min-w-0">
                        <Link
                          href={`/cars/${car.slug}`}
                          className="block truncate text-base font-extrabold text-slate-950 hover:text-sky-700"
                        >
                          {car.year} {car.modelName}
                        </Link>
                        <p className="text-xs text-slate-500">
                          {car.series} • #{car.toyNumber} • Loose{' '}
                          {formatUSD(car.estimatedLoosePrice)} / Carded{' '}
                          {formatUSD(car.estimatedCardedPrice)}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 sm:justify-end">
                      {/* Condition Toggle */}
                      <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5 text-xs font-bold">
                        <button
                          type="button"
                          onClick={() => updateCondition(car.id, 'carded')}
                          className={`rounded-md px-2.5 py-1.5 transition-colors ${
                            entry.condition === 'carded'
                              ? 'bg-white text-slate-950 shadow-sm'
                              : 'text-slate-500 hover:text-slate-800'
                          }`}
                        >
                          Carded
                        </button>
                        <button
                          type="button"
                          onClick={() => updateCondition(car.id, 'loose')}
                          className={`rounded-md px-2.5 py-1.5 transition-colors ${
                            entry.condition === 'loose'
                              ? 'bg-white text-slate-950 shadow-sm'
                              : 'text-slate-500 hover:text-slate-800'
                          }`}
                        >
                          Loose
                        </button>
                      </div>

                      {/* Quantity stepper */}
                      <div className="inline-flex items-center rounded-lg border border-slate-200 bg-white">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() =>
                            updateQuantity(car.id, entry.quantity - 1)
                          }
                          className="px-2 py-1.5 text-slate-600 hover:bg-slate-100"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="tabular-nums min-w-[2rem] text-center text-sm font-black text-slate-950">
                          {entry.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() =>
                            updateQuantity(car.id, entry.quantity + 1)
                          }
                          className="px-2 py-1.5 text-slate-600 hover:bg-slate-100"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      {/* Subtotal */}
                      <div className="min-w-[4.5rem] text-right">
                        <p className="tabular-nums text-base font-black text-slate-950">
                          {formatUSD(subtotal)}
                        </p>
                        <p className="tabular-nums text-[10px] font-semibold text-slate-500">
                          {formatUSD(unitValue)} ea
                        </p>
                      </div>

                      {/* Remove */}
                      <button
                        type="button"
                        aria-label={`Remove ${car.modelName}`}
                        onClick={() => removeCar(car.id)}
                        className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
