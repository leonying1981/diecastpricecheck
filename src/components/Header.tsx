'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Award, Camera, Crown, Flame, Gauge, Sparkles, Warehouse } from 'lucide-react';
import { useGarage } from '@/lib/garage';

export function Header() {
  const pathname = usePathname();
  const { totalCount, hydrated } = useGarage();

  const isHome = pathname === '/';
  const isScan = pathname?.startsWith('/scan');
  const isSth =
    pathname?.startsWith('/sth-price-guide') ||
    pathname?.startsWith('/2026-sth-price-guide') ||
    pathname?.startsWith('/2027-sth-price-guide');
  const isRlc = pathname?.startsWith('/rlc-price-guide');
  const isChase = pathname?.startsWith('/car-culture-chase-price-guide');
  const isKaido = pathname?.startsWith('/kaido-house-price-guide');
  const isMiniGt = pathname?.startsWith('/mini-gt-price-guide');
  const isGarage = pathname?.startsWith('/my-garage');

  return (
    <header className="sticky top-0 z-40 overflow-x-clip border-b border-white/10 bg-motorsport-950/95 text-white backdrop-blur-md">
      <div className="h-1 w-full bg-gradient-to-r from-amber-500 via-rose-500 to-sky-500" />

      {/* Row 1: Brand Logo + Desktop Nav (md+) / Mobile Garage Button (<md) */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6 sm:py-3 lg:px-8">
        <Link
          href="/"
          className="group flex min-w-0 shrink items-center gap-2 focus:outline-none sm:gap-2.5"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-amber-400 via-orange-500 to-rose-600 shadow-lg shadow-orange-500/20 ring-1 ring-white/20 transition-transform group-hover:scale-105 sm:h-9 sm:w-9">
            <Gauge className="h-4 w-4 text-white sm:h-5 sm:w-5" strokeWidth={2.4} />
          </span>
          <div className="flex min-w-0 flex-col leading-none">
            <span className="whitespace-nowrap text-sm font-black tracking-tight sm:text-base">
              <span className="text-white">Diecast</span>
              <span className="text-amber-400">PriceCheck</span>
              <span className="text-slate-400">.com</span>
            </span>
            <span className="mt-0.5 hidden text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400 sm:block">
              1:64 Collector Index
            </span>
          </div>
        </Link>

        {/* Mobile Garage Shortcut (< md) */}
        <Link
          href="/my-garage"
          className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-2 text-xs font-semibold transition-colors md:hidden ${
            isGarage
              ? 'bg-sky-500/20 text-sky-300 ring-1 ring-sky-400/40'
              : 'bg-white/10 text-white hover:bg-white/20'
          }`}
        >
          <Warehouse className="h-3.5 w-3.5" />
          <span>Garage</span>
          <span className="tabular-nums inline-flex min-w-[1.25rem] items-center justify-center rounded-full bg-amber-400 px-1.5 py-0.5 text-[10px] font-black leading-none text-slate-950">
            {hydrated ? totalCount : 0}
          </span>
        </Link>

        {/* Tablet & Desktop Single-Row Navigation (md+) */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex lg:gap-1.5"
        >
          <Link
            href="/"
            className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-2 py-2 text-xs font-semibold transition-colors lg:px-3 lg:text-sm ${
              isHome
                ? 'bg-white/15 text-white'
                : 'text-slate-300 hover:bg-white/10 hover:text-white'
            }`}
          >
            <Gauge className="h-4 w-4" />
            <span className="hidden xl:inline">Price Guide</span>
            <span className="xl:hidden">Guide</span>
          </Link>

          <Link
            href="/scan"
            className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-2 py-2 text-xs font-semibold transition-colors lg:px-3 lg:text-sm ${
              isScan
                ? 'bg-amber-400/20 text-amber-300 ring-1 ring-amber-400/40'
                : 'text-slate-300 hover:bg-white/10 hover:text-amber-300'
            }`}
          >
            <Camera className="h-4 w-4 text-amber-400" />
            <span>Scan</span>
          </Link>

          <Link
            href="/sth-price-guide"
            className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg px-2 py-2 text-xs font-semibold transition-colors lg:px-2.5 lg:text-sm ${
              isSth
                ? 'bg-amber-500/20 text-amber-300 ring-1 ring-amber-400/40'
                : 'text-slate-300 hover:bg-white/10 hover:text-amber-300'
            }`}
          >
            <Flame className="h-4 w-4 text-amber-400" />
            <span>STH</span>
          </Link>

          <Link
            href="/rlc-price-guide"
            className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg px-2 py-2 text-xs font-semibold transition-colors lg:px-2.5 lg:text-sm ${
              isRlc
                ? 'bg-rose-500/20 text-rose-300 ring-1 ring-rose-400/40'
                : 'text-slate-300 hover:bg-white/10 hover:text-rose-300'
            }`}
          >
            <Crown className="h-4 w-4 text-rose-400" />
            <span>RLC</span>
          </Link>

          <Link
            href="/car-culture-chase-price-guide"
            className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg px-2 py-2 text-xs font-semibold transition-colors lg:px-2.5 lg:text-sm ${
              isChase
                ? 'bg-sky-500/20 text-sky-300 ring-1 ring-sky-400/40'
                : 'text-slate-300 hover:bg-white/10 hover:text-sky-300'
            }`}
          >
            <Sparkles className="h-4 w-4 text-sky-400" />
            <span>Chase</span>
          </Link>

          <Link
            href="/kaido-house-price-guide"
            className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg px-2 py-2 text-xs font-semibold transition-colors lg:px-2.5 lg:text-sm ${
              isKaido
                ? 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/40'
                : 'text-slate-300 hover:bg-white/10 hover:text-emerald-300'
            }`}
          >
            <Award className="h-4 w-4 text-emerald-400" />
            <span>Kaido</span>
          </Link>

          <Link
            href="/mini-gt-price-guide"
            className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg px-2 py-2 text-xs font-semibold transition-colors lg:px-2.5 lg:text-sm ${
              isMiniGt
                ? 'bg-indigo-500/20 text-indigo-300 ring-1 ring-indigo-400/40'
                : 'text-slate-300 hover:bg-white/10 hover:text-indigo-300'
            }`}
          >
            <span className="font-black text-indigo-400">M</span>
            <span>Mini GT</span>
          </Link>

          <Link
            href="/my-garage"
            className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-2 text-xs font-semibold transition-colors lg:px-3 lg:text-sm ${
              isGarage
                ? 'bg-sky-500/20 text-sky-300 ring-1 ring-sky-400/40'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            <Warehouse className="h-4 w-4" />
            <span className="hidden xl:inline">My Garage</span>
            <span className="xl:hidden">Garage</span>
            <span className="tabular-nums inline-flex min-w-[1.25rem] items-center justify-center rounded-full bg-amber-400 px-1.5 py-0.5 text-[10px] font-black leading-none text-slate-950">
              {hydrated ? totalCount : 0}
            </span>
          </Link>
        </nav>
      </div>

      {/* Row 2: Mobile Scrollable Quick Nav Strip (< md) */}
      <nav
        aria-label="Mobile quick navigation"
        className="no-scrollbar flex items-center gap-1.5 overflow-x-auto border-t border-white/10 px-3 py-2 sm:px-6 md:hidden"
      >
        <Link
          href="/"
          className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
            isHome
              ? 'bg-white/15 text-white'
              : 'text-slate-300 hover:bg-white/10 hover:text-white'
          }`}
        >
          <Gauge className="h-3.5 w-3.5" />
          <span>Price Guide</span>
        </Link>

        <Link
          href="/scan"
          className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
            isScan
              ? 'bg-amber-400/20 text-amber-300 ring-1 ring-amber-400/40'
              : 'text-slate-300 hover:bg-white/10 hover:text-amber-300'
          }`}
        >
          <Camera className="h-3.5 w-3.5 text-amber-400" />
          <span>Photo Scan</span>
        </Link>

        <Link
          href="/sth-price-guide"
          className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
            isSth
              ? 'bg-amber-500/20 text-amber-300 ring-1 ring-amber-400/40'
              : 'text-slate-300 hover:bg-white/10 hover:text-amber-300'
          }`}
        >
          <Flame className="h-3.5 w-3.5 text-amber-400" />
          <span>STH</span>
        </Link>

        <Link
          href="/rlc-price-guide"
          className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
            isRlc
              ? 'bg-rose-500/20 text-rose-300 ring-1 ring-rose-400/40'
              : 'text-slate-300 hover:bg-white/10 hover:text-rose-300'
          }`}
        >
          <Crown className="h-3.5 w-3.5 text-rose-400" />
          <span>RLC</span>
        </Link>

        <Link
          href="/car-culture-chase-price-guide"
          className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
            isChase
              ? 'bg-sky-500/20 text-sky-300 ring-1 ring-sky-400/40'
              : 'text-slate-300 hover:bg-white/10 hover:text-sky-300'
          }`}
        >
          <Sparkles className="h-3.5 w-3.5 text-sky-400" />
          <span>Chase</span>
        </Link>

        <Link
          href="/kaido-house-price-guide"
          className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
            isKaido
              ? 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/40'
              : 'text-slate-300 hover:bg-white/10 hover:text-emerald-300'
          }`}
        >
          <Award className="h-3.5 w-3.5 text-emerald-400" />
          <span>Kaido House</span>
        </Link>

        <Link
          href="/mini-gt-price-guide"
          className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
            isMiniGt
              ? 'bg-indigo-500/20 text-indigo-300 ring-1 ring-indigo-400/40'
              : 'text-slate-300 hover:bg-white/10 hover:text-indigo-300'
          }`}
        >
          <span>Mini GT</span>
        </Link>
      </nav>
    </header>
  );
}
