'use client';

import { Check, Plus } from 'lucide-react';
import { useGarage } from '@/lib/garage';
import type { GarageCondition } from '@/types/car';

interface AddToGarageButtonProps {
  carId: string;
  condition?: GarageCondition;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function AddToGarageButton({
  carId,
  condition = 'carded',
  size = 'sm',
  className = '',
}: AddToGarageButtonProps) {
  const { addCar, getEntry, hydrated } = useGarage();
  const entry = hydrated ? getEntry(carId) : undefined;

  const sizeClasses =
    size === 'lg'
      ? 'px-5 py-3 text-sm font-bold rounded-xl'
      : size === 'md'
        ? 'px-4 py-2.5 text-sm font-semibold rounded-lg'
        : 'px-3 py-2 text-xs font-bold rounded-lg';

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        addCar(carId, condition);
      }}
      aria-label={entry ? 'Add another copy to My Garage' : 'Add to My Garage'}
      className={`inline-flex items-center justify-center gap-1.5 transition-all active:scale-[0.98] ${sizeClasses} ${
        entry
          ? 'bg-emerald-600 text-white hover:bg-emerald-700'
          : 'bg-slate-900 text-white hover:bg-slate-800'
      } ${className}`}
    >
      {entry ? (
        <>
          <Check className={size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4'} strokeWidth={2.8} />
          <span>In Garage ({entry.quantity})</span>
        </>
      ) : (
        <>
          <Plus className={size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4'} strokeWidth={2.8} />
          <span>Add to My Garage</span>
        </>
      )}
    </button>
  );
}
