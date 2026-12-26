import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { CarModel } from '@/types/car';
import { formatUSD, getPackagingLabels } from '@/lib/cars';
import { CarVisualBadge } from './CarVisualBadge';
import { PriceTrendBadge } from './PriceTrendBadge';
import { AddToGarageButton } from './AddToGarageButton';

interface CarCardProps {
  car: CarModel;
}

const RARITY_STYLES: Record<CarModel['rarityTier'], string> = {
  Grail: 'bg-amber-100 text-amber-900 border-amber-300',
  'Ultra Rare': 'bg-purple-100 text-purple-900 border-purple-200',
  Chase: 'bg-slate-900 text-white border-slate-900',
  'High Demand': 'bg-sky-100 text-sky-900 border-sky-200',
  'Collector Favorite': 'bg-slate-100 text-slate-700 border-slate-200',
};

export function CarCard({ car }: CarCardProps) {
  const pkg = getPackagingLabels(car.series);
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md">
      <Link href={`/cars/${car.slug}`} className="block focus:outline-none">
        <CarVisualBadge car={car} />
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <span
            className={`inline-flex rounded border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${RARITY_STYLES[car.rarityTier]}`}
          >
            {car.rarityTier}
          </span>
          <PriceTrendBadge trend={car.priceTrend30d} suffix="30d" />
        </div>

        <Link
          href={`/cars/${car.slug}`}
          className="mt-2.5 block focus:outline-none"
        >
          <h3 className="text-base font-extrabold leading-snug text-slate-900 transition-colors group-hover:text-sky-700">
            {car.modelName}
          </h3>
        </Link>

        <p className="mt-1 line-clamp-1 text-xs text-slate-500">
          {car.subSeries} • {car.wheelType}
        </p>

        {/* Pricing row */}
        <div className="mt-4 grid grid-cols-2 gap-2.5 rounded-lg border border-slate-100 bg-slate-50 p-2.5">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
              Loose Avg
            </p>
            <p className="tabular-nums mt-0.5 text-lg font-extrabold text-slate-700">
              {formatUSD(car.estimatedLoosePrice)}
            </p>
          </div>
          <div className="border-l border-slate-200 pl-2.5">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
              {pkg.sealedShort}
            </p>
            <p className="tabular-nums mt-0.5 text-lg font-black text-slate-950">
              {formatUSD(car.estimatedCardedPrice)}
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-4 flex items-center gap-2 pt-1">
          <AddToGarageButton carId={car.id} className="flex-1" />
          <Link
            href={`/cars/${car.slug}`}
            className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-950"
          >
            <span>Value</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
