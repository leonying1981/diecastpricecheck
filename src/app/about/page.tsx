import type { Metadata } from 'next';
import Link from 'next/link';
import { Flame, Gauge, ShieldCheck, Warehouse } from 'lucide-react';
import { COMPLIANCE_DISCLAIMER, getAllCars, SITE_URL, SUPPORT_EMAIL } from '@/lib/cars';

export const metadata: Metadata = {
  title: 'About DiecastPriceCheck.com — Independent 1:64 Collector Price Guide',
  description:
    'Learn how DiecastPriceCheck.com tracks North American 1:64 Hot Wheels Super Treasure Hunt (STH), Red Line Club (RLC), and Car Culture Chase market valuations.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    url: `${SITE_URL}/about`,
    title: 'About DiecastPriceCheck.com',
    description:
      'Independent North American 1:64 diecast valuation reference built for collectors.',
  },
};

export default function AboutPage() {
  const carCount = getAllCars().length;

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-900">
          <Gauge className="h-3.5 w-3.5" />
          About Us
        </span>

        <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
          Built for 3-Second Price Checks in the Diecast Aisle
        </h1>

        <p className="mt-4 text-base leading-relaxed text-slate-600">
          <strong>DiecastPriceCheck.com</strong> is an independent North American
          1:64 diecast reference and comparison platform created for collectors
          hunting Target pegs, Walmart dump bins, hobby shops, and weekend swap
          meets. Our catalog currently tracks <strong>{carCount}</strong>{' '}
          high-demand Hot Wheels releases across Super Treasure Hunts (STH), Red
          Line Club (RLC) exclusives, and Car Culture / Boulevard Premium Chase
          editions.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
            <Flame className="h-5 w-5 text-amber-600" />
            <h2 className="mt-2 text-sm font-extrabold text-slate-900">
              Instant STH Specs
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Every listing documents toy numbers, case letters, Spectraflame
              finishes, Real Riders wheel styles, and anti-fake verification
              points.
            </p>
          </div>
          <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
            <ShieldCheck className="h-5 w-5 text-emerald-600" />
            <h2 className="mt-2 text-sm font-extrabold text-slate-900">
              Condition-Tiered Values
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Clear separation between Loose, Mint Carded, and UV Protector Grade
              benchmarks (+15%) so you never overpay for damaged packaging.
            </p>
          </div>
          <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
            <Warehouse className="h-5 w-5 text-sky-600" />
            <h2 className="mt-2 text-sm font-extrabold text-slate-900">
              Privacy-First Garage
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              No accounts, no cloud tracking. Your My Garage portfolio stays
              local to your device via browser storage with one-click CSV backup.
            </p>
          </div>
        </div>

        <div className="mt-8 space-y-4 text-sm leading-relaxed text-slate-600">
          <h2 className="text-xl font-black text-slate-950">
            Valuation Methodology
          </h2>
          <p>
            Estimated USD values published on DiecastPriceCheck.com are compiled
            as informational secondary-market benchmarks derived from North
            American collector demand, completed marketplace transactions,
            casting popularity, and package condition differentials. Because
            diecast prices fluctuate rapidly after new case drops, we provide
            direct links to live eBay active listings and sold/completed results
            on every vehicle page so buyers can verify current real-time comps.
          </p>

          <h2 className="pt-2 text-xl font-black text-slate-950">
            Independence &amp; Affiliate Disclosure
          </h2>
          <p>{COMPLIANCE_DISCLAIMER}</p>

          <p>
            Have a price correction, missing casting suggestion, or partnership
            inquiry? Reach us at{' '}
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="font-bold text-sky-700 hover:underline"
            >
              {SUPPORT_EMAIL}
            </a>{' '}
            or visit our{' '}
            <Link href="/contact" className="font-bold text-sky-700 hover:underline">
              Contact page
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
