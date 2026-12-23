import { Flame, Crown, Sparkles } from 'lucide-react';
import type { CarModel } from '@/types/car';

interface CarVisualBadgeProps {
  car: CarModel;
  size?: 'compact' | 'hero';
}

export function CarVisualBadge({ car, size = 'compact' }: CarVisualBadgeProps) {
  const isHero = size === 'hero';
  const seriesStyles =
    car.series === 'STH'
      ? {
          badgeBg: 'bg-amber-400 text-slate-950',
          label: 'STH SUPER',
          ring: 'ring-amber-400/50',
          icon: Flame,
          subLabel: 'Spectraflame • Real Riders',
        }
      : car.series === 'RLC'
        ? {
            badgeBg: 'bg-rose-600 text-white',
            label: 'RLC EXCLUSIVE',
            ring: 'ring-rose-500/50',
            icon: Crown,
            subLabel: 'Limited Collector Edition',
          }
        : {
            badgeBg: 'bg-slate-900 text-white border border-white/25',
            label: car.caseLetter.includes('Chase') ? 'CHASE 0/5' : 'CAR CULTURE',
            ring: 'ring-slate-400/40',
            icon: Sparkles,
            subLabel: car.subSeries,
          };

  const Icon = seriesStyles.icon;

  return (
    <div
      className={`relative overflow-hidden ${
        isHero ? 'rounded-2xl p-6 sm:p-8' : 'rounded-t-xl px-4 py-3.5'
      } text-white`}
      style={{
        background: `linear-gradient(135deg, ${car.accentColor} 0%, #0f172a 78%, #090d16 100%)`,
      }}
    >
      {/* Metallic blister sheen overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background:
            'radial-gradient(circle at 18% 20%, rgba(255,255,255,0.55) 0%, transparent 45%), linear-gradient(115deg, transparent 35%, rgba(255,255,255,0.16) 50%, transparent 65%)',
        }}
      />

      {/* Top row: Series badge + Year/Toy# */}
      <div className="relative flex items-center justify-between gap-2">
        <span
          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider shadow-sm ${seriesStyles.badgeBg}`}
        >
          <Icon className="h-3 w-3" strokeWidth={2.6} />
          {seriesStyles.label}
        </span>

        <span className="font-mono text-[11px] font-bold tracking-wide text-white/90">
          {car.year} • #{car.toyNumber}
        </span>
      </div>

      {/* Stylized 1:64 diecast silhouette */}
      <div
        className={`relative flex items-end justify-between gap-3 ${
          isHero ? 'mt-7' : 'mt-3'
        }`}
      >
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/75">
            {car.brand} • Case {car.caseLetter}
          </p>
          {isHero ? (
            <p className="mt-1 text-sm font-semibold text-white/90">
              {seriesStyles.subLabel}
            </p>
          ) : null}
        </div>

        <svg
          aria-hidden="true"
          viewBox="0 0 180 56"
          className={`${
            isHero ? 'h-16 w-48 sm:h-20 sm:w-60' : 'h-10 w-28'
          } shrink-0 drop-shadow-[0_6px_12px_rgba(0,0,0,0.45)]`}
          fill="none"
        >
          {/* Ground shadow */}
          <ellipse cx="90" cy="49" rx="76" ry="4" fill="rgba(0,0,0,0.45)" />
          {/* Body silhouette */}
          <path
            d="M14 38C14 32 18 28 28 26L52 22L72 11C77 8 86 7 104 7H121C130 7 139 11 146 18L160 22C168 24 172 29 172 35V39C172 41 170 42 167 42H19C16 42 14 40 14 38Z"
            fill="rgba(255,255,255,0.22)"
            stroke="rgba(255,255,255,0.88)"
            strokeWidth="2.2"
          />
          {/* Window cabin */}
          <path
            d="M61 22L76 13C80 11 87 10 103 10H118C125 10 132 13 137 18L140 22H61Z"
            fill="rgba(9,13,22,0.68)"
            stroke="rgba(255,255,255,0.6)"
            strokeWidth="1.4"
          />
          {/* Rear wing */}
          <path
            d="M18 24L13 14H27L29 22"
            stroke="rgba(255,255,255,0.88)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Speed highlight line */}
          <path
            d="M36 30H148"
            stroke="rgba(255,255,255,0.35)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          {/* Rear wheel */}
          <circle
            cx="48"
            cy="41"
            r="11"
            fill="#090d16"
            stroke="rgba(255,255,255,0.9)"
            strokeWidth="2.2"
          />
          <circle cx="48" cy="41" r="5.5" fill="rgba(255,255,255,0.75)" />
          <circle cx="48" cy="41" r="2.2" fill="#090d16" />
          {/* Front wheel */}
          <circle
            cx="136"
            cy="41"
            r="11"
            fill="#090d16"
            stroke="rgba(255,255,255,0.9)"
            strokeWidth="2.2"
          />
          <circle cx="136" cy="41" r="5.5" fill="rgba(255,255,255,0.75)" />
          <circle cx="136" cy="41" r="2.2" fill="#090d16" />
        </svg>
      </div>
    </div>
  );
}
