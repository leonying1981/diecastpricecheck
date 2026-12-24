import Link from 'next/link';
import { ArrowLeft, Flame, Gauge } from 'lucide-react';
import { getAllCars } from '@/lib/cars';

export default function NotFound() {
  const totalCars = getAllCars().length;
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-16 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-900 text-amber-400 shadow-lg">
        <Gauge className="h-7 w-7" />
      </span>
      <p className="mt-5 font-mono text-sm font-bold uppercase tracking-widest text-slate-500">
        404 • Casting Not Found
      </p>
      <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
        That model pulled out of the pit lane.
      </h1>
      <p className="mt-3 text-sm text-slate-600 sm:text-base">
        The page you requested doesn&rsquo;t exist. Head back to the main index
        to search all {totalCars} indexed Hot Wheels STH, RLC, and Car Culture
        Chase models.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-sm font-bold text-white hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Price Guide
        </Link>
        <Link
          href="/sth-price-guide"
          className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-black text-slate-950 hover:bg-amber-300"
        >
          <Flame className="h-4 w-4" />
          STH Price Guide
        </Link>
      </div>
    </div>
  );
}
