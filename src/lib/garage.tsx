'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import type { CarModel, GarageCondition, GarageEntry } from '@/types/car';

const STORAGE_KEY = 'diecastpricecheck_garage_v1';

interface GarageContextValue {
  entries: GarageEntry[];
  hydrated: boolean;
  totalCount: number;
  addCar: (carId: string, condition?: GarageCondition) => void;
  removeCar: (carId: string) => void;
  updateCondition: (carId: string, condition: GarageCondition) => void;
  updateQuantity: (carId: string, quantity: number) => void;
  clearGarage: () => void;
  isInGarage: (carId: string) => boolean;
  getEntry: (carId: string) => GarageEntry | undefined;
  exportCsv: (carsById: Map<string, CarModel>) => void;
}

const GarageContext = createContext<GarageContextValue | null>(null);

function escapeCsvCell(value: string | number): string {
  const str = String(value);
  if (/[",\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function GarageProvider({ children }: { children: React.ReactNode }) {
  const [entries, setEntries] = useState<GarageEntry[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          const valid = parsed.filter(
            (item): item is GarageEntry =>
              item &&
              typeof item.carId === 'string' &&
              (item.condition === 'carded' || item.condition === 'loose') &&
              typeof item.quantity === 'number' &&
              item.quantity > 0
          );
          setEntries(valid);
        }
      }
    } catch {
      // Ignore malformed storage or privacy-restricted contexts
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // Ignore quota errors
    }
  }, [entries, hydrated]);

  const addCar = useCallback(
    (carId: string, condition: GarageCondition = 'carded') => {
      setEntries((prev) => {
        const existing = prev.find((e) => e.carId === carId);
        if (existing) {
          return prev.map((e) =>
            e.carId === carId ? { ...e, quantity: e.quantity + 1 } : e
          );
        }
        return [
          ...prev,
          {
            carId,
            condition,
            quantity: 1,
            addedAt: new Date().toISOString(),
          },
        ];
      });
    },
    []
  );

  const removeCar = useCallback((carId: string) => {
    setEntries((prev) => prev.filter((e) => e.carId !== carId));
  }, []);

  const updateCondition = useCallback(
    (carId: string, condition: GarageCondition) => {
      setEntries((prev) =>
        prev.map((e) => (e.carId === carId ? { ...e, condition } : e))
      );
    },
    []
  );

  const updateQuantity = useCallback((carId: string, quantity: number) => {
    if (quantity <= 0) {
      setEntries((prev) => prev.filter((e) => e.carId !== carId));
      return;
    }
    setEntries((prev) =>
      prev.map((e) => (e.carId === carId ? { ...e, quantity } : e))
    );
  }, []);

  const clearGarage = useCallback(() => {
    setEntries([]);
  }, []);

  const isInGarage = useCallback(
    (carId: string) => entries.some((e) => e.carId === carId),
    [entries]
  );

  const getEntry = useCallback(
    (carId: string) => entries.find((e) => e.carId === carId),
    [entries]
  );

  const exportCsv = useCallback(
    (carsById: Map<string, CarModel>) => {
      const headers = [
        'Year',
        'Brand',
        'Series',
        'Sub-Series',
        'Model Name',
        'Toy Number',
        'Case Letter',
        'Condition',
        'Quantity',
        'Unit Value (USD)',
        'Subtotal Value (USD)',
        'Added Date',
      ];

      const rows = entries
        .map((entry) => {
          const car = carsById.get(entry.carId);
          if (!car) return null;
          const unitPrice =
            entry.condition === 'carded'
              ? car.estimatedCardedPrice
              : car.estimatedLoosePrice;
          return [
            car.year,
            car.brand,
            car.series,
            car.subSeries,
            car.modelName,
            car.toyNumber,
            car.caseLetter,
            entry.condition === 'carded' ? 'Mint Carded' : 'Loose',
            entry.quantity,
            unitPrice,
            unitPrice * entry.quantity,
            entry.addedAt.slice(0, 10),
          ]
            .map(escapeCsvCell)
            .join(',');
        })
        .filter((r): r is string => r !== null);

      const csv = [headers.map(escapeCsvCell).join(','), ...rows].join('\r\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      const today = new Date().toISOString().slice(0, 10);
      link.href = url;
      link.download = `diecastpricecheck-garage-${today}.csv`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    },
    [entries]
  );

  const totalCount = useMemo(
    () => entries.reduce((sum, e) => sum + e.quantity, 0),
    [entries]
  );

  const value = useMemo(
    () => ({
      entries,
      hydrated,
      totalCount,
      addCar,
      removeCar,
      updateCondition,
      updateQuantity,
      clearGarage,
      isInGarage,
      getEntry,
      exportCsv,
    }),
    [
      entries,
      hydrated,
      totalCount,
      addCar,
      removeCar,
      updateCondition,
      updateQuantity,
      clearGarage,
      isInGarage,
      getEntry,
      exportCsv,
    ]
  );

  return (
    <GarageContext.Provider value={value}>{children}</GarageContext.Provider>
  );
}

export function useGarage(): GarageContextValue {
  const ctx = useContext(GarageContext);
  if (!ctx) {
    throw new Error('useGarage must be used within a GarageProvider');
  }
  return ctx;
}
