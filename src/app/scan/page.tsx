import type { Metadata } from 'next';
import Link from 'next/link';
import { Camera, Flame, SearchCheck, ShieldCheck } from 'lucide-react';
import { getAllCars, SITE_URL } from '@/lib/cars';
import { PhotoScanner } from '@/components/PhotoScanner';

export const metadata: Metadata = {
  title:
    'AI Hot Wheels Photo Price Checker & STH Scanner | DiecastPriceCheck',
  description:
    'Snap a photo of any 1:64 Hot Wheels card or loose car to identify the model, Toy #, check possible Super Treasure Hunt (STH) or 0/5 Chase traits, and compare live eBay Sold prices.',
  alternates: {
    canonical: '/scan',
  },
  openGraph: {
    url: `${SITE_URL}/scan`,
    title: 'AI Hot Wheels Photo Price Checker & STH Scanner',
    description:
      'Take a photo in Walmart or Target to identify 1:64 diecast cars, check STH clues, and compare eBay Sold prices instantly.',
  },
};

export default function ScanPage() {
  const catalog = getAllCars();

  return (
    <div>
      <section className="spectra-grid border-b border-slate-800 bg-motorsport-950 text-white">
        <div className="mx-auto max-w-4xl px-4 py-10 text-center sm:px-6 sm:py-12 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/15 px-3 py-1 text-xs font-black uppercase tracking-wider text-amber-300">
            <Camera className="h-3.5 w-3.5" />
            Gemini Vision • Beta
          </span>
          <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">
            AI Diecast Photo <span className="text-amber-400">Price Checker</span>
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Snap a photo of a Hot Wheels blister card or loose car in the aisle.
            Our AI reads the Toy #, flags potential STH or 0/5 Chase traits with
            a self-check list, and links straight to live eBay Sold comps.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
        <PhotoScanner catalog={catalog} />

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <SearchCheck className="h-5 w-5 text-sky-600" />
            <h2 className="mt-2 text-sm font-extrabold text-slate-900">
              Frame the Toy #
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Shooting the front card or top-center 5-character code on the card
              back (like <code className="font-mono">HKL09</code>) dramatically
              boosts accuracy.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <Flame className="h-5 w-5 text-amber-600" />
            <h2 className="mt-2 text-sm font-extrabold text-slate-900">
              Always Double-Check STH
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Store LED glare can mimic Spectraflame paint. Use our clickable
              checklist to verify rubber tires, &ldquo;TH&rdquo; tampo, and the
              gold flame behind the car.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <ShieldCheck className="h-5 w-5 text-emerald-600" />
            <h2 className="mt-2 text-sm font-extrabold text-slate-900">
              Private &amp; Fast
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Photos are compressed locally on your phone, processed in memory
              only, and never saved.{' '}
              <Link href="/" className="font-bold text-sky-700 hover:underline">
                Browse all {catalog.length} indexed models
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
