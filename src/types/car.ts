export type CarSeries =
  | 'STH'
  | 'RLC'
  | 'Car Culture'
  | 'Kaido House'
  | 'Mini GT';

export type RarityTier =
  | 'Grail'
  | 'Ultra Rare'
  | 'Chase'
  | 'High Demand'
  | 'Collector Favorite';

export interface CarModel {
  id: string;
  slug: string;
  year: number;
  brand: string;
  series: CarSeries;
  subSeries: string;
  modelName: string;
  toyNumber: string;
  color: string;
  wheelType: string;
  caseLetter: string;
  estimatedLoosePrice: number;
  estimatedCardedPrice: number;
  priceTrend30d: number;
  rarityTier: RarityTier;
  ebaySearchQuery: string;
  amazonSearchQuery: string;
  accentColor: string;
  authenticationNotes: string[];
}

export type GarageCondition = 'carded' | 'loose';

export interface GarageEntry {
  carId: string;
  condition: GarageCondition;
  quantity: number;
  addedAt: string;
}
