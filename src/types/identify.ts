export type IdentifiedSeries =
  | 'STH'
  | 'RLC'
  | 'Car Culture'
  | 'Kaido House'
  | 'Mini GT'
  | 'Mainline'
  | 'Other';

export interface IdentifyResult {
  isDiecast: boolean;
  brand: string;
  modelName: string;
  year: number | null;
  toyNumber: string | null;
  series: IdentifiedSeries;
  subSeries: string;
  color: string;
  conditionGuess: 'carded' | 'loose' | 'unknown';
  isPossibleSTH: boolean;
  isPossibleChase: boolean;
  confidence: 'high' | 'medium' | 'low';
  estimatedLooseUsd: number | null;
  estimatedCardedUsd: number | null;
  summary: string;
  visualCues: string[];
  verificationChecklist: string[];
  ebaySearchQuery: string;
  amazonSearchQuery: string;
  remainingDailyScans?: number;
}

export interface IdentifyApiResponse {
  result?: IdentifyResult;
  error?: string;
  remainingDailyScans?: number;
}
