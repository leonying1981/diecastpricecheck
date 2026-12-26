import carsData from '@/data/cars.json';
import type { CarModel, CarSeries } from '@/types/car';

export const SITE_URL = 'https://diecastpricecheck.com';
export const SITE_NAME = 'DiecastPriceCheck.com';
export const SUPPORT_EMAIL = 'support@diecastpricecheck.com';

export const COMPLIANCE_DISCLAIMER =
  'DiecastPriceCheck.com is an independent collector price guide and comparison tool. Not affiliated with or endorsed by Mattel, Inc., Hot Wheels, or any diecast manufacturer. As an Amazon Associate and eBay Partner Network affiliate, we earn from qualifying purchases at no extra cost to you.';

const ALL_CARS: CarModel[] = carsData as CarModel[];

export interface BrandSummary {
  brand: string;
  slug: string;
  count: number;
  totalCardedValue: number;
  topCar: CarModel;
}

export function getAllCars(): CarModel[] {
  return ALL_CARS;
}

export function getCarBySlug(slug: string): CarModel | undefined {
  return ALL_CARS.find((car) => car.slug === slug);
}

export function getCarById(id: string): CarModel | undefined {
  return ALL_CARS.find((car) => car.id === id);
}

export function getSthCars(): CarModel[] {
  return ALL_CARS.filter((car) => car.series === 'STH').sort((a, b) => {
    if (b.year !== a.year) return b.year - a.year;
    return b.estimatedCardedPrice - a.estimatedCardedPrice;
  });
}

export function getRlcCars(): CarModel[] {
  return ALL_CARS.filter((car) => car.series === 'RLC').sort((a, b) => {
    if (b.year !== a.year) return b.year - a.year;
    return b.estimatedCardedPrice - a.estimatedCardedPrice;
  });
}

export function getCarCultureCars(): CarModel[] {
  return ALL_CARS.filter((car) => car.series === 'Car Culture').sort((a, b) => {
    if (b.year !== a.year) return b.year - a.year;
    return b.estimatedCardedPrice - a.estimatedCardedPrice;
  });
}

export function getKaidoHouseCars(): CarModel[] {
  return ALL_CARS.filter((car) => car.series === 'Kaido House').sort((a, b) => {
    if (b.estimatedCardedPrice !== a.estimatedCardedPrice) {
      return b.estimatedCardedPrice - a.estimatedCardedPrice;
    }
    return b.year - a.year;
  });
}

export function getMiniGtCars(): CarModel[] {
  return ALL_CARS.filter((car) => car.series === 'Mini GT').sort((a, b) => {
    if (b.estimatedCardedPrice !== a.estimatedCardedPrice) {
      return b.estimatedCardedPrice - a.estimatedCardedPrice;
    }
    return b.year - a.year;
  });
}

export function isBoxedDiecast(series: CarSeries): boolean {
  return series === 'Kaido House' || series === 'Mini GT';
}

export function getCarMaker(series: CarSeries): string {
  switch (series) {
    case 'Kaido House':
      return 'Kaido House x Mini GT';
    case 'Mini GT':
      return 'Mini GT';
    default:
      return 'Hot Wheels';
  }
}

export interface PackagingLabels {
  sealedShort: string;
  sealedLong: string;
  topGrade: string;
  skuLabel: string;
  editionLabel: string;
  editionPrefix: string;
}

export function getPackagingLabels(series: CarSeries): PackagingLabels {
  if (isBoxedDiecast(series)) {
    return {
      sealedShort: 'Sealed Box',
      sealedLong: 'Factory Sealed Box',
      topGrade: 'Mint Box / Graded',
      skuLabel: 'SKU / Item #',
      editionLabel: 'Edition / Chase',
      editionPrefix: '',
    };
  }
  return {
    sealedShort: 'Mint Carded',
    sealedLong: 'Mint Carded Value',
    topGrade: 'Protector Grade',
    skuLabel: 'Toy Number',
    editionLabel: 'Case / Mix Letter',
    editionPrefix: 'Case ',
  };
}

export function brandToSlug(brand: string): string {
  return brand
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function getAllBrands(): BrandSummary[] {
  const map = new Map<string, CarModel[]>();
  for (const car of ALL_CARS) {
    const existing = map.get(car.brand) ?? [];
    existing.push(car);
    map.set(car.brand, existing);
  }

  return Array.from(map.entries())
    .map(([brand, cars]) => {
      const sorted = [...cars].sort(
        (a, b) => b.estimatedCardedPrice - a.estimatedCardedPrice
      );
      return {
        brand,
        slug: brandToSlug(brand),
        count: cars.length,
        totalCardedValue: cars.reduce(
          (sum, c) => sum + c.estimatedCardedPrice,
          0
        ),
        topCar: sorted[0],
      };
    })
    .sort(
      (a, b) =>
        b.count - a.count || b.totalCardedValue - a.totalCardedValue
    );
}

export function getCarsByBrandSlug(slug: string): {
  brand: string;
  cars: CarModel[];
} | null {
  const match = getAllBrands().find((b) => b.slug === slug);
  if (!match) return null;
  const cars = ALL_CARS.filter((c) => c.brand === match.brand).sort(
    (a, b) => b.estimatedCardedPrice - a.estimatedCardedPrice
  );
  return { brand: match.brand, cars };
}

export function getRelatedCars(car: CarModel, limit = 6): CarModel[] {
  const targetIsBoxed = isBoxedDiecast(car.series);
  const scored = ALL_CARS.filter((c) => c.id !== car.id).map((candidate) => {
    let score = 0;
    // Keep internal link silos tightly focused: Hot Wheels -> Hot Wheels, Kaido/Mini GT -> Kaido/Mini GT
    if (isBoxedDiecast(candidate.series) === targetIsBoxed) score += 6;
    if (candidate.series === car.series) score += 4;
    if (candidate.brand === car.brand) score += 4;
    if (candidate.year === car.year) score += 1;
    if (Math.abs(candidate.estimatedCardedPrice - car.estimatedCardedPrice) <= 45) {
      score += 1;
    }
    return { candidate, score };
  });

  return scored
    .sort(
      (a, b) =>
        b.score - a.score ||
        b.candidate.estimatedCardedPrice - a.candidate.estimatedCardedPrice
    )
    .slice(0, limit)
    .map((item) => item.candidate);
}

export function getProtectorGradePrice(car: CarModel): number {
  return Math.round(car.estimatedCardedPrice * 1.15);
}

export function formatUSD(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatTrend(trend: number): string {
  const sign = trend > 0 ? '+' : '';
  return `${sign}${trend.toFixed(1)}%`;
}

export function getSeriesFullName(series: CarSeries): string {
  switch (series) {
    case 'STH':
      return 'Super Treasure Hunt';
    case 'RLC':
      return 'Red Line Club Exclusive';
    case 'Car Culture':
      return 'Car Culture / Premium';
    case 'Kaido House':
      return 'Kaido House x Mini GT';
    case 'Mini GT':
      return 'Mini GT 1:64 Collector Series';
  }
}

export function getSeriesBadgeShort(series: CarSeries): string {
  switch (series) {
    case 'STH':
      return 'STH Super';
    case 'RLC':
      return 'RLC';
    case 'Car Culture':
      return 'Premium';
    case 'Kaido House':
      return 'Kaido House';
    case 'Mini GT':
      return 'Mini GT';
  }
}

export function getCarSeoTitle(car: CarModel): string {
  if (car.series === 'Kaido House') {
    return `Kaido House x Mini GT ${car.modelName} (${car.toyNumber}) Price Guide & Value | DiecastPriceCheck`;
  }
  if (car.series === 'Mini GT') {
    return `Mini GT ${car.modelName} (${car.toyNumber}) 1:64 Price Guide & Value | DiecastPriceCheck`;
  }
  const seriesLabel =
    car.series === 'STH'
      ? 'Super Treasure Hunt'
      : car.series === 'RLC'
        ? 'RLC Exclusive'
        : car.subSeries;
  return `${car.year} Hot Wheels ${seriesLabel} ${car.modelName} Price Guide & Value | DiecastPriceCheck`;
}

export function getCarSeoDescription(car: CarModel): string {
  const protectorPrice = getProtectorGradePrice(car);
  if (isBoxedDiecast(car.series)) {
    const maker = getCarMaker(car.series);
    return `Check live 2026 market values for the ${car.year} ${maker} ${car.modelName} (${car.toyNumber}, ${car.caseLetter}). Loose: ${formatUSD(car.estimatedLoosePrice)}, Sealed Box: ${formatUSD(car.estimatedCardedPrice)}, Mint Box: ${formatUSD(protectorPrice)}. Compare live eBay sold listings & chase authentication tips.`;
  }
  const seriesLabel = getSeriesFullName(car.series);
  return `Check live 2026 market values for the ${car.year} Hot Wheels ${seriesLabel} ${car.modelName} (${car.toyNumber}, Case ${car.caseLetter}). Loose: ${formatUSD(car.estimatedLoosePrice)}, Carded: ${formatUSD(car.estimatedCardedPrice)}, Protector Grade: ${formatUSD(protectorPrice)}. Compare active eBay listings & authentication tips.`;
}
