import { TrendingDown, TrendingUp, Minus } from 'lucide-react';
import { formatTrend } from '@/lib/cars';

interface PriceTrendBadgeProps {
  trend: number;
  suffix?: string;
}

export function PriceTrendBadge({ trend, suffix }: PriceTrendBadgeProps) {
  const isUp = trend > 0.5;
  const isDown = trend < -0.5;

  const classes = isUp
    ? 'bg-emerald-50 text-emerald-700 ring-emerald-600/20'
    : isDown
      ? 'bg-rose-50 text-rose-700 ring-rose-600/20'
      : 'bg-slate-100 text-slate-600 ring-slate-500/20';

  const Icon = isUp ? TrendingUp : isDown ? TrendingDown : Minus;

  return (
    <span
      className={`tabular-nums inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold ring-1 ring-inset ${classes}`}
    >
      <Icon className="h-3 w-3" strokeWidth={2.5} />
      {formatTrend(trend)}
      {suffix ? <span className="font-medium opacity-80">{suffix}</span> : null}
    </span>
  );
}
