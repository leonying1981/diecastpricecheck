import type { Metadata } from 'next';
import {
  Box,
  ExternalLink,
  Eye,
  Package,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { buildAmazonSearchUrl } from '@/lib/affiliate';
import { COMPLIANCE_DISCLAIMER, SITE_URL } from '@/lib/cars';

export const metadata: Metadata = {
  title:
    'Best Hot Wheels Protectors, Display Cases & Collector Gear | DiecastPriceCheck',
  description:
    'Protect your Super Treasure Hunts, RLC exclusives, and Car Culture Chases. Compare UV clamshell protectors, 50-car acrylic wall displays, travel carriers, and inspection tools on Amazon.',
  alternates: {
    canonical: '/collector-gear',
  },
  openGraph: {
    url: `${SITE_URL}/collector-gear`,
    title: 'Best Hot Wheels Protectors & Display Cases | DiecastPriceCheck',
    description:
      'Essential UV clamshells, acrylic display cabinets, and grading tools for 1:64 diecast collectors.',
  },
};

const GEAR_ITEMS = [
  {
    title: 'Mainline UV Clamshell Protectors (10–25 Pack)',
    badge: 'STH Essential',
    desc: 'Rigid crystal-clear snap cases built for standard Hot Wheels mainline cards. Prevents soft corners, J-hook tears, and UV fading to keep STH values at Protector Grade (+15%).',
    query: 'Hot Wheels mainline protector pack UV clamshell 10 pack',
    icon: ShieldCheck,
    accent: 'bg-amber-100 text-amber-800',
  },
  {
    title: 'Car Culture & RLC Wide Card Protectors',
    badge: 'Premium & 0/5 Chase',
    desc: 'Oversized thick-card clamshells engineered specifically for Hot Wheels Car Culture, Boulevard, Pop Culture, and RLC blister cards without pinching edges.',
    query: 'Hot Wheels Car Culture Premium clamshell protector 10 pack',
    icon: Package,
    accent: 'bg-rose-100 text-rose-800',
  },
  {
    title: '1:64 Wall-Mount Acrylic Display Case (50 Cars)',
    badge: 'Loose Showcase',
    desc: 'Dustproof clear acrylic shelves with mirrored or matte black backing—ideal for displaying loose Super Treasure Hunts, RLCs, and custom wheel swaps.',
    query: '1:64 diecast wall mount acrylic display case 50 cars dustproof',
    icon: Box,
    accent: 'bg-sky-100 text-sky-800',
  },
  {
    title: 'Double-Sided 48-Car Travel Storage Carrier',
    badge: 'Swap Meet Ready',
    desc: 'Lightweight snap-latch carrying case with adjustable dividers so collectors can haul trades safely to weekend diecast shows without paint chips.',
    query: '48 car double sided diecast storage case clear plastic organizer',
    icon: Sparkles,
    accent: 'bg-indigo-100 text-indigo-800',
  },
  {
    title: 'Card-Safe Blister Opener & Adhesive Remover',
    badge: 'Mint Card Art',
    desc: 'Remove plastic bubbles cleanly from mainline cards while keeping the card artwork intact for binder storage or loose display customization.',
    query: 'acetone dispenser bottle Hot Wheels card opener kit',
    icon: Wrench,
    accent: 'bg-emerald-100 text-emerald-800',
  },
  {
    title: '10x LED Collector Loupe Magnifier',
    badge: 'Authenticity Check',
    desc: 'Inspect tiny "TH" tampos, Real Riders tire tread, factory rivet integrity, and blister reseal glue lines under harsh Walmart/Target lighting.',
    query: '10x illuminated jeweler loupe magnifier LED pocket',
    icon: Eye,
    accent: 'bg-slate-200 text-slate-800',
  },
];

export default function CollectorGearPage() {
  return (
    <div>
      <section className="spectra-grid border-b border-slate-800 bg-motorsport-950 text-white">
        <div className="mx-auto max-w-5xl px-4 py-10 text-center sm:px-6 sm:py-14 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-3 py-1 text-xs font-black uppercase tracking-wider text-emerald-300">
            <ShieldCheck className="h-3.5 w-3.5" />
            Preservation &amp; Display Gear
          </span>
          <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">
            Essential 1:64 Collector{' '}
            <span className="text-amber-400">Gear &amp; Protectors</span>
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Curated Amazon search shortcuts for UV clamshells, dustproof acrylic
            cases, swap-meet storage boxes, and inspection tools trusted by
            North American Hot Wheels collectors.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {GEAR_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${item.accent}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-slate-700">
                      {item.badge}
                    </span>
                  </div>

                  <h2 className="mt-4 text-lg font-black leading-snug text-slate-950">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.desc}
                  </p>
                </div>

                <a
                  href={buildAmazonSearchUrl(item.query)}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#ff9900] px-4 py-3 text-xs font-extrabold text-slate-950 shadow-sm transition-colors hover:bg-[#e68a00]"
                >
                  <span>Compare Options on Amazon</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </article>
            );
          })}
        </div>

        <div className="mt-10 rounded-xl border border-slate-200 bg-slate-100 p-4 text-center text-xs leading-relaxed text-slate-600">
          {COMPLIANCE_DISCLAIMER}
        </div>
      </section>
    </div>
  );
}
