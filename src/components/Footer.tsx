import Link from 'next/link';
import { Gauge, ShieldCheck } from 'lucide-react';
import { COMPLIANCE_DISCLAIMER, SUPPORT_EMAIL } from '@/lib/cars';

export function Footer() {
  const year = 2026;

  return (
    <footer className="mt-16 border-t border-slate-200 bg-motorsport-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand Column */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-amber-400 via-orange-500 to-rose-600">
                <Gauge className="h-4 w-4 text-white" strokeWidth={2.4} />
              </span>
              <span className="whitespace-nowrap text-base font-black tracking-tight">
                <span className="text-white">Diecast</span>
                <span className="text-amber-400">PriceCheck</span>
                <span className="text-slate-400">.com</span>
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-400">
              Fast, mobile-first North American valuation index for 1:64 Hot
              Wheels Super Treasure Hunts, Red Line Club exclusives, and Car
              Culture Chase releases.
            </p>
            <p className="mt-3 text-xs text-slate-500">
              Contact:{' '}
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="font-medium text-amber-400 hover:text-amber-300"
              >
                {SUPPORT_EMAIL}
              </a>
            </p>
          </div>

          {/* Collectors Column */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-slate-400">
              Collector Tools
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  Full 1:64 Price Guide
                </Link>
              </li>
              <li>
                <Link
                  href="/scan"
                  className="text-slate-300 transition-colors hover:text-amber-300"
                >
                  AI Photo Price Scanner
                </Link>
              </li>
              <li>
                <Link
                  href="/sth-price-guide"
                  className="text-slate-300 transition-colors hover:text-amber-300"
                >
                  Super Treasure Hunt (STH) Price Guide
                </Link>
              </li>
              <li>
                <Link
                  href="/2026-sth-price-guide"
                  className="text-slate-300 transition-colors hover:text-amber-300"
                >
                  2026 STH Price Guide (All 15 Cases)
                </Link>
              </li>
              <li>
                <Link
                  href="/2027-sth-price-guide"
                  className="text-slate-300 transition-colors hover:text-amber-300"
                >
                  2027 STH List &amp; Price Guide (Cases A–H)
                </Link>
              </li>
              <li>
                <Link
                  href="/rlc-price-guide"
                  className="text-slate-300 transition-colors hover:text-rose-300"
                >
                  Red Line Club (RLC) Price Guide
                </Link>
              </li>
              <li>
                <Link
                  href="/car-culture-chase-price-guide"
                  className="text-slate-300 transition-colors hover:text-sky-300"
                >
                  Car Culture &amp; 0/5 Chase Guide
                </Link>
              </li>
              <li>
                <Link
                  href="/kaido-house-price-guide"
                  className="text-slate-300 transition-colors hover:text-emerald-300"
                >
                  Kaido House x Mini GT Price Guide
                </Link>
              </li>
              <li>
                <Link
                  href="/mini-gt-price-guide"
                  className="text-slate-300 transition-colors hover:text-indigo-300"
                >
                  Mini GT 1:64 &amp; Mijo Chase Guide
                </Link>
              </li>
              <li>
                <Link
                  href="/collector-gear"
                  className="text-slate-300 transition-colors hover:text-emerald-300"
                >
                  Protectors &amp; Display Cases
                </Link>
              </li>
              <li>
                <Link
                  href="/my-garage"
                  className="text-slate-300 transition-colors hover:text-sky-300"
                >
                  My Garage Portfolio Calculator
                </Link>
              </li>
            </ul>
            <p className="mt-4 text-[10px] font-bold uppercase tracking-wider text-slate-500">
              Top Marques
            </p>
            <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-xs">
              <Link href="/brands/porsche" className="text-slate-400 hover:text-white">
                Porsche
              </Link>
              <Link href="/brands/nissan" className="text-slate-400 hover:text-white">
                Nissan
              </Link>
              <Link href="/brands/ferrari" className="text-slate-400 hover:text-white">
                Ferrari
              </Link>
              <Link href="/brands/lamborghini" className="text-slate-400 hover:text-white">
                Lamborghini
              </Link>
            </div>
          </div>

          {/* Legal & Compliance Column */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-slate-400">
              Company & Legal
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link
                  href="/about"
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  About DiecastPriceCheck
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  Privacy Policy & Disclosures
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  Contact Support
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Compliance & Affiliate Disclaimer */}
        <div className="mt-10 rounded-xl border border-white/10 bg-white/5 p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
            <p className="text-xs leading-relaxed text-slate-300">
              {COMPLIANCE_DISCLAIMER}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>&copy; {year} DiecastPriceCheck.com. All rights reserved.</p>
          <p>Values shown in USD based on North American secondary-market estimates.</p>
        </div>
      </div>
    </footer>
  );
}
