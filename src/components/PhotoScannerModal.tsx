'use client';

import { useEffect } from 'react';
import { Camera, X } from 'lucide-react';
import type { CarModel } from '@/types/car';
import { PhotoScanner } from './PhotoScanner';

interface PhotoScannerModalProps {
  open: boolean;
  onClose: () => void;
  catalog: CarModel[];
}

export function PhotoScannerModal({
  open,
  onClose,
  catalog,
}: PhotoScannerModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="AI Hot Wheels Photo Price Scanner"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/75 backdrop-blur-sm"
      />

      {/* Panel */}
      <div className="relative z-10 flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 bg-motorsport-950 px-5 py-3.5 text-white">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-400 text-slate-950">
              <Camera className="h-4 w-4" strokeWidth={2.5} />
            </span>
            <div>
              <h2 className="text-sm font-black leading-none sm:text-base">
                AI Photo Price Scanner
              </h2>
              <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-amber-300">
                Powered by Gemini Vision • Beta
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close scanner"
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-4 sm:p-6">
          <PhotoScanner catalog={catalog} compact />
        </div>
      </div>
    </div>
  );
}
