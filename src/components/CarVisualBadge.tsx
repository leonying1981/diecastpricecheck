import { Award, Crown, Flame, Gauge, Sparkles } from 'lucide-react';
import type { CarModel } from '@/types/car';
import { isBoxedDiecast } from '@/lib/cars';
import { resolvePaintSwatch } from '@/lib/paintSwatch';

interface CarVisualBadgeProps {
  car: CarModel;
  size?: 'compact' | 'hero';
}

export function CarVisualBadge({ car, size = 'compact' }: CarVisualBadgeProps) {
  const isHero = size === 'hero';
  const swatch = resolvePaintSwatch(car);
  const patternId = `carbon-${car.id.replace(/[^a-zA-Z0-9]/g, '')}-${size}`;
  const isChase =
    car.caseLetter.toLowerCase().includes('chase') ||
    car.subSeries.toLowerCase().includes('chase') ||
    car.modelName.toLowerCase().includes('chase');
  const boxed = isBoxedDiecast(car.series);

  const seriesMeta =
    car.series === 'STH'
      ? {
          badgeBg: 'bg-amber-400 text-slate-950 ring-1 ring-amber-200/80',
          label: 'STH SUPER',
          accentRule: 'from-amber-300 via-yellow-500 to-orange-500',
          icon: Flame,
          subLabel: 'Spectraflame • Real Riders',
        }
      : car.series === 'RLC'
        ? {
            badgeBg: 'bg-rose-600 text-white ring-1 ring-rose-300/60',
            label: 'RLC EXCLUSIVE',
            accentRule: 'from-rose-400 via-red-600 to-rose-900',
            icon: Crown,
            subLabel: 'Limited Red Line Club Edition',
          }
        : car.series === 'Kaido House'
          ? isChase
            ? {
                badgeBg:
                  'bg-slate-950 text-emerald-300 ring-1 ring-emerald-400/70',
                label: 'KAIDO RAW CHASE',
                accentRule: 'from-emerald-400 via-slate-200 to-amber-400',
                icon: Award,
                subLabel: 'Kaido House x Mini GT • Raw ZAMAC',
              }
            : {
                badgeBg:
                  'bg-emerald-600 text-white ring-1 ring-emerald-300/60',
                label: 'KAIDO HOUSE',
                accentRule: 'from-emerald-400 via-teal-400 to-amber-400',
                icon: Award,
                subLabel: car.subSeries,
              }
          : car.series === 'Mini GT'
            ? isChase
              ? {
                  badgeBg:
                    'bg-slate-950 text-indigo-300 ring-1 ring-indigo-400/70',
                  label: 'MIJO RAW CHASE',
                  accentRule: 'from-indigo-400 via-slate-200 to-sky-400',
                  icon: Gauge,
                  subLabel: 'Mini GT Mijo Exclusive • Raw Chase',
                }
              : {
                  badgeBg:
                    'bg-indigo-600 text-white ring-1 ring-indigo-300/60',
                  label: 'MINI GT 1:64',
                  accentRule: 'from-indigo-400 via-sky-400 to-purple-500',
                  icon: Gauge,
                  subLabel: car.subSeries,
                }
            : isChase
              ? {
                  badgeBg:
                    'bg-slate-950 text-amber-300 ring-1 ring-amber-400/70',
                  label: '0/5 CHASE',
                  accentRule: 'from-amber-400 via-slate-300 to-slate-700',
                  icon: Sparkles,
                  subLabel: car.subSeries,
                }
              : {
                  badgeBg:
                    'bg-slate-950/85 text-white ring-1 ring-white/30',
                  label: car.subSeries.toLowerCase().includes('boulevard')
                    ? 'BOULEVARD'
                    : 'CAR CULTURE',
                  accentRule: 'from-sky-400 via-white/70 to-slate-500',
                  icon: Sparkles,
                  subLabel: car.subSeries,
                };

  const Icon = seriesMeta.icon;

  return (
    <div
      className={`relative overflow-hidden ${
        isHero ? 'rounded-2xl p-6 sm:p-8' : 'rounded-t-xl px-4 py-3.5'
      } text-white`}
      style={{ background: swatch.gradient }}
    >
      {/* Inline zero-copyright SVG texture: Carbon weave or metallic sheen */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        preserveAspectRatio="none"
      >
        {swatch.pattern === 'carbon' ? (
          <>
            <defs>
              <pattern
                id={patternId}
                width="10"
                height="10"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(45)"
              >
                <rect width="10" height="10" fill="rgba(255,255,255,0.02)" />
                <rect width="5" height="5" fill="rgba(255,255,255,0.11)" />
                <rect
                  x="5"
                  y="5"
                  width="5"
                  height="5"
                  fill="rgba(0,0,0,0.38)"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#${patternId})`} />
          </>
        ) : (
          <>
            <defs>
              <linearGradient
                id={patternId}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="rgba(255,255,255,0.28)" />
                <stop offset="32%" stopColor="rgba(255,255,255,0.04)" />
                <stop offset="50%" stopColor="rgba(255,255,255,0.22)" />
                <stop offset="68%" stopColor="rgba(0,0,0,0.12)" />
                <stop offset="100%" stopColor="rgba(0,0,0,0.45)" />
              </linearGradient>
            </defs>
            <rect width="100%" height="100%" fill={`url(#${patternId})`} />
          </>
        )}
      </svg>

      {/* Motorsport diagonal livery stripe (Gulf / Martini / Spoon / Renown / etc.) */}
      {swatch.stripe ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-6 right-16 flex h-[180%] rotate-[22deg] opacity-90 shadow-md"
        >
          <span
            className="block h-full w-4 sm:w-5"
            style={{ backgroundColor: swatch.stripe.primary }}
          />
          {swatch.stripe.secondary ? (
            <span
              className="block h-full w-1.5 sm:w-2"
              style={{ backgroundColor: swatch.stripe.secondary }}
            />
          ) : null}
        </div>
      ) : null}

      {/* Specular glossy blister edge highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 14% 12%, rgba(255,255,255,0.34) 0%, transparent 48%)',
        }}
      />

      {/* Top Row: Series badge + TH emblem + Year / Toy # */}
      <div className="relative flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider shadow-sm ${seriesMeta.badgeBg}`}
          >
            <Icon className="h-3 w-3" strokeWidth={2.6} />
            {seriesMeta.label}
          </span>
          {car.series === 'STH' ? (
            <span
              aria-label="Treasure Hunt flame stamp"
              className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-amber-200/80 bg-amber-500/30 text-[8px] font-black text-amber-100 backdrop-blur-sm"
            >
              TH
            </span>
          ) : null}
        </div>

        <span className="rounded bg-black/35 px-1.5 py-0.5 font-mono text-[11px] font-bold tracking-wide text-white/95 backdrop-blur-sm">
          {car.year} • #{car.toyNumber}
        </span>
      </div>

      {/* Bottom Row: Paint Swatch Info + Minimalist Wheel Emblem */}
      <div
        className={`relative flex items-end justify-between gap-3 ${
          isHero ? 'mt-7' : 'mt-3.5'
        }`}
      >
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 shrink-0 rounded-full ring-1 ring-white/80 shadow-sm"
              style={{ backgroundColor: swatch.swatchDot }}
            />
            <p className="truncate text-[10px] font-bold uppercase tracking-[0.14em] text-white/85">
              {car.brand} • {boxed ? car.caseLetter : `Case ${car.caseLetter}`}
            </p>
          </div>
          <p
            className={`mt-1 font-extrabold text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)] ${
              isHero ? 'text-base sm:text-lg' : 'line-clamp-1 text-xs'
            }`}
          >
            {car.color}
          </p>
          {isHero ? (
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-white/25 bg-black/35 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-white/95">
                {swatch.finishTag}
              </span>
              <span className="text-xs font-semibold text-white/85">
                {seriesMeta.subLabel}
              </span>
            </div>
          ) : null}
        </div>

        {/* Minimalist Zero-Copyright Real Riders Wheel SVG */}
        <svg
          aria-hidden="true"
          viewBox="0 0 64 64"
          className={`${
            isHero ? 'h-20 w-20 sm:h-24 sm:w-24' : 'h-12 w-12'
          } shrink-0 drop-shadow-[0_5px_10px_rgba(0,0,0,0.5)]`}
          fill="none"
        >
          {/* Rubber tire outer */}
          <circle
            cx="32"
            cy="32"
            r="28"
            fill="#0b101b"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="2"
          />
          {/* Subtle tire tread ticks */}
          <circle
            cx="32"
            cy="32"
            r="24.5"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />
          {/* Signature RLC redline ring */}
          {swatch.isRedline ? (
            <circle
              cx="32"
              cy="32"
              r="21.5"
              stroke="#e11d48"
              strokeWidth="2.4"
            />
          ) : null}
          {/* Deep-dish rim lip */}
          <circle
            cx="32"
            cy="32"
            r="18.5"
            fill="#090d16"
            stroke={swatch.rimColor}
            strokeWidth="3.2"
          />
          {/* 5-spoke star alloy */}
          <g stroke={swatch.rimColor} strokeWidth="3.2" strokeLinecap="round">
            <line x1="32" y1="15" x2="32" y2="32" />
            <line x1="48" y1="26.5" x2="32" y2="32" />
            <line x1="42" y1="45.5" x2="32" y2="32" />
            <line x1="22" y1="45.5" x2="32" y2="32" />
            <line x1="16" y1="26.5" x2="32" y2="32" />
          </g>
          {/* Center hub cap */}
          <circle
            cx="32"
            cy="32"
            r="5.2"
            fill="#090d16"
            stroke={swatch.rimColor}
            strokeWidth="2.2"
          />
          <circle cx="32" cy="32" r="2" fill={swatch.rimColor} />
        </svg>
      </div>

      {/* Bottom metallic series rule */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r ${seriesMeta.accentRule}`}
      />
    </div>
  );
}
