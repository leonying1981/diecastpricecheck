import type { CarModel } from '@/types/car';
import type { IdentifyResult } from '@/types/identify';

export interface CatalogMatchResult {
  exactMatch: CarModel | null;
  relatedMatches: CarModel[];
  matchScore: number;
}

const STOP_WORDS = new Set([
  'the',
  'hot',
  'wheels',
  'car',
  'diecast',
  'super',
  'treasure',
  'hunt',
  'sth',
  'rlc',
  'culture',
  'chase',
  'edition',
  'series',
  'boulevard',
  'exclusive',
  'spectraflame',
  'model',
  'kaido',
  'house',
  'mini',
  'gt',
  'tsm',
  'mijo',
]);

function normalizeCode(value: string | null | undefined): string {
  return (value || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
}

function stripChaseSuffix(code: string): string {
  return code.replace(/CHASE$/, '');
}

function tokenize(value: string): string[] {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .split(/\s+/)
    .filter((tok) => tok.length >= 2 && !STOP_WORDS.has(tok));
}

export function matchIdentifiedCar(
  result: IdentifyResult,
  catalog: CarModel[]
): CatalogMatchResult {
  const aiToy = normalizeCode(result.toyNumber);
  const aiToyBase = stripChaseSuffix(aiToy);
  const aiBrand = result.brand.trim().toLowerCase();
  const aiTokens = tokenize(`${result.brand} ${result.modelName} ${result.subSeries}`);

  const scored = catalog.map((car) => {
    let score = 0;

    // 1. Exact toy number / KHMG / MGT SKU match is strongest signal
    const carToy = normalizeCode(car.toyNumber);
    const carToyBase = stripChaseSuffix(carToy);
    const carIsChase = car.caseLetter.toLowerCase().includes('chase');
    if (aiToy && aiToy.length >= 4 && carToy === aiToy) {
      score += 100;
    } else if (
      aiToyBase &&
      aiToyBase.length >= 5 &&
      carToyBase === aiToyBase &&
      (result.isPossibleChase === carIsChase || !carIsChase)
    ) {
      score += result.isPossibleChase === carIsChase ? 95 : 65;
    }

    // 2. Year match
    if (result.year && car.year === result.year) {
      score += 18;
    }

    // 3. Brand match
    const carBrand = car.brand.toLowerCase();
    if (aiBrand && (carBrand.includes(aiBrand) || aiBrand.includes(carBrand))) {
      score += 16;
    }

    // 4. Series match
    if (
      (result.series === car.series ||
        (result.isPossibleSTH && car.series === 'STH') ||
        (result.isPossibleChase && carIsChase)) &&
      result.series !== 'Mainline'
    ) {
      score += 14;
    }

    // 5. Model token overlap
    const carTokenSet = new Set(tokenize(`${car.brand} ${car.modelName} ${car.subSeries}`));
    let overlap = 0;
    for (const token of aiTokens) {
      if (carTokenSet.has(token)) {
        overlap += 1;
      }
    }
    if (aiTokens.length > 0 && overlap > 0) {
      score += Math.min(45, Math.round((overlap / Math.max(2, aiTokens.length)) * 45));
    }

    return { car, score };
  });

  scored.sort(
    (a, b) =>
      b.score - a.score ||
      b.car.estimatedCardedPrice - a.car.estimatedCardedPrice
  );

  const top = scored[0];
  const exactMatch = top && top.score >= 55 ? top.car : null;
  const relatedMatches = scored
    .filter((item) => item.car.id !== exactMatch?.id && item.score >= 16)
    .slice(0, 3)
    .map((item) => item.car);

  return {
    exactMatch,
    relatedMatches,
    matchScore: top ? top.score : 0,
  };
}
