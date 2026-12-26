'use client';

import { useMemo, useState } from 'react';
import {
  ArrowDownUp,
  Award,
  Camera,
  Gauge,
  Search,
  Sparkles,
  X,
  Flame,
  Crown,
  Calendar,
  Layers,
} from 'lucide-react';
import type { CarModel } from '@/types/car';
import { formatUSD } from '@/lib/cars';
import { CarCard } from './CarCard';
import { PhotoScannerModal } from './PhotoScannerModal';

type FilterTab =
  | 'all'
  | 'sth'
  | 'rlc'
  | 'car-culture'
  | 'kaido-house'
  | 'mini-gt'
  | 'recent';

type SortKey = 'value-desc' | 'year-desc' | 'trend-desc' | 'name-asc';

interface PriceGuideClientProps {
  cars: CarModel[];
}

const FILTER_TABS: Array<{
  id: FilterTab;
  label: string;
  shortLabel?: string;
  icon: typeof Layers;
}> = [
  { id: 'all', label: 'All Models', icon: Layers },
  {
    id: 'sth',
    label: 'STH Price Guide (Super Treasure Hunts)',
    shortLabel: 'STH Guide',
    icon: Flame,
  },
  { id: 'rlc', label: 'RLC Exclusives', icon: Crown },
  { id: 'car-culture', label: 'Car Culture & Chase', icon: Sparkles },
  { id: 'kaido-house', label: 'Kaido House', icon: Award },
  { id: 'mini-gt', label: 'Mini GT', icon: Gauge },
  { id: 'recent', label: '2026–2027 Releases', icon: Calendar },
];

export function PriceGuideClient({ cars }: PriceGuideClientProps) {
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState<FilterTab>('all');
  const [sortBy, setSortBy] = useState<SortKey>('value-desc');
  const [scannerOpen, setScannerOpen] = useState(false);

  const counts = useMemo(
    () => ({
      all: cars.length,
      sth: cars.filter((c) => c.series === 'STH').length,
      rlc: cars.filter((c) => c.series === 'RLC').length,
      'car-culture': cars.filter((c) => c.series === 'Car Culture').length,
      'kaido-house': cars.filter((c) => c.series === 'Kaido House').length,
      'mini-gt': cars.filter((c) => c.series === 'Mini GT').length,
      recent: cars.filter((c) => c.year >= 2026).length,
    }),
    [cars]
  );

  const filteredCars = useMemo(() => {
    const q = query.trim().toLowerCase();
    const tokens = q ? q.split(/\s+/).filter(Boolean) : [];

    const filtered = cars.filter((car) => {
      if (activeTab === 'sth' && car.series !== 'STH') return false;
      if (activeTab === 'rlc' && car.series !== 'RLC') return false;
      if (activeTab === 'car-culture' && car.series !== 'Car Culture')
        return false;
      if (activeTab === 'kaido-house' && car.series !== 'Kaido House')
        return false;
      if (activeTab === 'mini-gt' && car.series !== 'Mini GT') return false;
      if (activeTab === 'recent' && car.year < 2026) return false;

      if (tokens.length === 0) return true;

      const haystack = [
        car.modelName,
        car.brand,
        car.toyNumber,
        String(car.year),
        car.series,
        car.subSeries,
        car.color,
        car.caseLetter,
        car.rarityTier,
        car.ebaySearchQuery,
      ]
        .join(' ')
        .toLowerCase();

      return tokens.every((token) => haystack.includes(token));
    });

    return [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'value-desc':
          return b.estimatedCardedPrice - a.estimatedCardedPrice;
        case 'year-desc':
          return (
            b.year - a.year || b.estimatedCardedPrice - a.estimatedCardedPrice
          );
        case 'trend-desc':
          return b.priceTrend30d - a.priceTrend30d;
        case 'name-asc':
          return a.modelName.localeCompare(b.modelName);
      }
    });
  }, [cars, query, activeTab, sortBy]);

  const stats = useMemo(() => {
    const totalValue = filteredCars.reduce(
      (sum, c) => sum + c.estimatedCardedPrice,
      0
    );
    const topCar = filteredCars.reduce<CarModel | null>(
      (best, cur) =>
        !best || cur.estimatedCardedPrice > best.estimatedCardedPrice
          ? cur
          : best,
      null
    );
    return { totalValue, topCar };
  }, [filteredCars]);

  const quickExamples = ['R34', 'Porsche', 'HKL09', 'STH', 'Ferrari', '2026'];

  return (
    <div>
      {/* Hero + Giant Aisle Search Bar */}
      <section className="spectra-grid relative overflow-hidden border-b border-slate-800 bg-motorsport-950 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[48rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-amber-500/20 via-rose-500/20 to-sky-500/20 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-10 sm:px-6 sm:pb-14 sm:pt-14 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-300">
              <Flame className="h-3.5 w-3.5" />
              North America 1:64 Real-Time Collector Index
            </span>
            <h1 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-5xl">
              Check Hot Wheels <span className="text-amber-400">STH</span>, RLC
              &amp; Chase Prices in 3 Seconds
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              Built for Target/Walmart aisles and diecast swap meets. Search by
              model, toy number, year, or series to see Loose, Mint Carded, and
              30-day trend benchmarks instantly.
            </p>
          </div>

          {/* Search Input */}
          <div className="mx-auto mt-7 max-w-3xl">
            <label htmlFor="car-search-input" className="sr-only">
              Search Hot Wheels models, toy numbers, years, or series
            </label>
            <div className="relative flex items-center">
              <Search
                className="pointer-events-none absolute left-4 h-5 w-5 text-slate-400 sm:left-5 sm:h-6 sm:w-6"
                strokeWidth={2.4}
              />
              <input
                id="car-search-input"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder='Search "R34", "Porsche", "HKL09", "STH", or "2025"...'
                autoComplete="off"
                className="w-full rounded-2xl border-2 border-white/15 bg-white py-4 pl-12 pr-28 text-base font-semibold text-slate-900 shadow-2xl shadow-black/40 placeholder:font-normal placeholder:text-slate-400 focus:border-amber-400 focus:outline-none focus:ring-4 focus:ring-amber-400/25 sm:py-5 sm:pl-14 sm:pr-40 sm:text-lg"
              />
              <div className="absolute right-2.5 flex items-center gap-1 sm:right-3">
                {query ? (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
                  >
                    <X className="h-5 w-5" />
                  </button>
                ) : null}
                <button
                  type="button"
                  onClick={() => setScannerOpen(true)}
                  aria-label="Scan car photo with AI"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-3 py-2 text-xs font-black text-slate-950 shadow-sm transition-colors hover:bg-amber-300 sm:px-3.5 sm:py-2.5 sm:text-sm"
                >
                  <Camera className="h-4 w-4" strokeWidth={2.5} />
                  <span>AI Scan</span>
                </button>
              </div>
            </div>

            {/* Quick search chips */}
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs">
              <span className="font-medium text-slate-400">Try:</span>
              {quickExamples.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setQuery(term)}
                  className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1 font-semibold text-slate-200 transition-colors hover:border-amber-400/60 hover:bg-amber-400/15 hover:text-amber-200"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Market Stats */}
          <div className="mx-auto mt-8 grid max-w-3xl grid-cols-3 gap-3 text-center">
            <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-3">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Indexed Cars
              </p>
              <p className="tabular-nums mt-1 text-xl font-black text-white sm:text-2xl">
                {cars.length}
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-3">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                STH Models
              </p>
              <p className="tabular-nums mt-1 text-xl font-black text-amber-400 sm:text-2xl">
                {counts.sth}
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-3">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Top Grail (Carded)
              </p>
              <p className="tabular-nums mt-1 text-xl font-black text-emerald-400 sm:text-2xl">
                {stats.topCar ? formatUSD(stats.topCar.estimatedCardedPrice) : '—'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Tabs + Grid */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 pb-4">
          {FILTER_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold transition-all sm:text-sm ${
                  active
                    ? 'bg-slate-950 text-white shadow-sm ring-2 ring-slate-950'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-100'
                }`}
              >
                <Icon
                  className={`h-3.5 w-3.5 ${active ? 'text-amber-400' : 'text-slate-500'}`}
                />
                <span>{tab.label}</span>
                <span
                  className={`tabular-nums ml-0.5 rounded-full px-1.5 py-0.5 text-[10px] font-black ${
                    active
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {counts[tab.id]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Results Meta & Sort */}
        <div className="mb-5 flex flex-col items-start justify-between gap-3 border-y border-slate-200 py-3 sm:flex-row sm:items-center">
          <div className="text-sm text-slate-600">
            Showing{' '}
            <span className="tabular-nums font-extrabold text-slate-950">
              {filteredCars.length}
            </span>{' '}
            {filteredCars.length === 1 ? 'model' : 'models'}
            {query ? (
              <>
                {' '}
                matching <span className="font-bold text-slate-900">&ldquo;{query}&rdquo;</span>
              </>
            ) : null}
            <span className="mx-2 text-slate-300">|</span>
            <span>
              Combined Carded Index:{' '}
              <span className="tabular-nums font-bold text-slate-900">
                {formatUSD(stats.totalValue)}
              </span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <ArrowDownUp className="h-4 w-4 text-slate-400" />
            <label htmlFor="sort-select" className="sr-only">
              Sort models
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 focus:border-slate-400 focus:outline-none sm:text-sm"
            >
              <option value="value-desc">Sort: Highest Carded Value</option>
              <option value="year-desc">Sort: Newest Releases</option>
              <option value="trend-desc">Sort: 30d Top Movers</option>
              <option value="name-asc">Sort: Model Name (A–Z)</option>
            </select>
          </div>
        </div>

        {/* Cards Grid */}
        {filteredCars.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredCars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <p className="text-lg font-bold text-slate-900">
              No models found matching &ldquo;{query}&rdquo;
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Try searching a brand (Porsche, Nissan, Ferrari), toy number
              (HKL09, HTF43), or switch your filter back to All Models.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveTab('all');
              }}
              className="mt-5 inline-flex items-center rounded-lg bg-slate-900 px-4 py-2 text-sm font-bold text-white hover:bg-slate-800"
            >
              Reset Search &amp; Filters
            </button>
          </div>
        )}
      </section>

      <PhotoScannerModal
        open={scannerOpen}
        onClose={() => setScannerOpen(false)}
        catalog={cars}
      />
    </div>
  );
}
