'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Camera, Crown, Flame, Gauge, Sparkles, Warehouse } from 'lucide-react';
import { useGarage } from '@/lib/garage';

export function Header() {
  const pathname = usePathname();
  const { totalCount, hydrated } = useGarage();

  const isHome = pathname === '/';
  const isScan = pathname?.startsWith('/scan');
  const isSth = pathname?.startsWith('/sth-price-guide');
  const isRlc = pathname?.startsWith('/rlc-price-guide');
  const isChase = pathname?.startsWith('/car-culture-chase-price-guide');
  const isGarage = pathname?.startsWith('/my-garage');

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-motorsport-950/95 text-white backdrop-blur-md">
      <div className="h-1 w-full bg-gradient-to-r from-amber-500 via-rose-500 to-sky-500" />
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-2.5 focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-amber-400 via-orange-500 to-rose-600 shadow-lg shadow-orange-500/20 ring-1 ring-white/20 transition-transform group-hover:scale-105">
            <Gauge className="h-5 w-5 text-white" strokeWidth={2.4} />
          </span>
          <div className="flex flex-col leading-none">
            <span className="whitespace-nowrap text-sm font-black tracking-tight sm:text-base">
              <span className="text-white">Diecast</span>
              <span className="text-amber-400">PriceCheck</span>
              <span className="text-slate-400">.com</span>
            </span>
            <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
              1:64 Collector Index
            </span>
          </div>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-1 sm:gap-2"
        >
          <Link
            href="/"
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-semibold transition-colors sm:px-3.5 sm:text-sm ${
              isHome
                ? 'bg-white/15 text-white'
                : 'text-slate-300 hover:bg-white/10 hover:text-white'
            }`}
          >
            <Gauge className="hidden h-4 w-4 sm:inline" />
            <span>Price Guide</span>
          </Link>

          <Link
            href="/scan"
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-semibold transition-colors sm:px-3.5 sm:text-sm ${
              isScan
                ? 'bg-amber-400/20 text-amber-300 ring-1 ring-amber-400/40'
                : 'text-slate-300 hover:bg-white/10 hover:text-amber-300'
            }`}
          >
            <Camera className="h-3.5 w-3.5 text-amber-400 sm:h-4 sm:w-4" />
            <span className="hidden sm:inline">Photo Scan</span>
            <span className="sm:hidden">Scan</span>
          </Link>

          <Link
            href="/sth-price-guide"
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-semibold transition-colors sm:px-3 sm:text-sm ${
              isSth
                ? 'bg-amber-500/20 text-amber-300 ring-1 ring-amber-400/40'
                : 'text-slate-300 hover:bg-white/10 hover:text-amber-300'
            }`}
          >
            <Flame className="h-3.5 w-3.5 text-amber-400 sm:h-4 sm:w-4" />
            <span className="hidden lg:inline">STH</span>
            <span className="hidden sm:inline lg:hidden">STH Guide</span>
            <span className="sm:hidden">STH</span>
          </Link>

          <Link
            href="/rlc-price-guide"
            className={`hidden items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold transition-colors lg:inline-flex ${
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
            className={`hidden items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold transition-colors lg:inline-flex ${
              isChase
                ? 'bg-sky-500/20 text-sky-300 ring-1 ring-sky-400/40'
                : 'text-slate-300 hover:bg-white/10 hover:text-sky-300'
            }`}
          >
            <Sparkles className="h-4 w-4 text-sky-400" />
            <span>Chase</span>
          </Link>

          <Link
            href="/my-garage"
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-semibold transition-colors sm:px-3.5 sm:text-sm ${
              isGarage
                ? 'bg-sky-500/20 text-sky-300 ring-1 ring-sky-400/40'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            <Warehouse className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            <span className="hidden sm:inline">My Garage</span>
            <span className="sm:hidden">Garage</span>
            <span className="tabular-nums inline-flex min-w-[1.25rem] items-center justify-center rounded-full bg-amber-400 px-1.5 py-0.5 text-[10px] font-black leading-none text-slate-950">
              {hydrated ? totalCount : 0}
            </span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
