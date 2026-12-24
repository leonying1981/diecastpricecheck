import fs from 'node:fs';
import path from 'node:path';

const CARS_PATH = path.resolve(process.cwd(), 'src/data/cars.json');

const clientId = (process.env.EBAY_CLIENT_ID || '').trim();
const clientSecret = (process.env.EBAY_CLIENT_SECRET || '').trim();

if (!clientId || !clientSecret) {
  console.log(
    '[sync-ebay-prices] EBAY_CLIENT_ID / EBAY_CLIENT_SECRET not configured. Skipping price sync cleanly.'
  );
  console.log(
    '[sync-ebay-prices] To activate weekly live pricing, add EBAY_CLIENT_ID and EBAY_CLIENT_SECRET to GitHub Repository Secrets.'
  );
  process.exit(0);
}

function trimmedMedian(values) {
  if (values.length === 0) return null;
  const sorted = [...values].sort((a, b) => a - b);
  if (sorted.length >= 4) {
    const q1 = sorted[Math.floor(sorted.length * 0.25)];
    const q3 = sorted[Math.floor(sorted.length * 0.75)];
    const iqr = q3 - q1;
    const low = q1 - 1.5 * iqr;
    const high = q3 + 1.5 * iqr;
    const filtered = sorted.filter((v) => v >= low && v <= high);
    if (filtered.length > 0) {
      const mid = Math.floor(filtered.length / 2);
      return filtered.length % 2 === 0
        ? (filtered[mid - 1] + filtered[mid]) / 2
        : filtered[mid];
    }
  }
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0
    ? (sorted[mid - 1] + sorted[mid]) / 2
    : sorted[mid];
}

async function getAccessToken() {
  const credentials = Buffer.from(`${clientId}:${clientSecret}`).toString(
    'base64'
  );
  const res = await fetch('https://api.ebay.com/identity/v1/oauth2/token', {
    method: 'POST',
    headers: {
      Authorization: `Basic ${credentials}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      grant_type: 'client_credentials',
      scope: 'https://api.ebay.com/oauth/api_scope',
    }),
  });
  if (!res.ok) {
    throw new Error(`eBay OAuth failed with HTTP ${res.status}`);
  }
  const data = await res.json();
  return data.access_token;
}

async function fetchActivePrices(token, query) {
  const url = new URL('https://api.ebay.com/buy/browse/v1/item_summary/search');
  url.searchParams.set('q', query);
  url.searchParams.set('category_ids', '222');
  url.searchParams.set('limit', '20');
  url.searchParams.set('filter', 'buyingOptions:{FIXED_PRICE},itemLocationCountry:US');

  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
      'X-EBAY-C-MARKETPLACE-ID': 'EBAY_US',
    },
  });
  if (!res.ok) return [];
  const data = await res.json();
  return (data.itemSummaries || [])
    .map((item) => Number.parseFloat(item?.price?.value || '0'))
    .filter((p) => Number.isFinite(p) && p >= 5 && p <= 2500);
}

async function main() {
  const token = await getAccessToken();
  const cars = JSON.parse(fs.readFileSync(CARS_PATH, 'utf8'));
  let updatedCount = 0;

  for (const car of cars) {
    try {
      const prices = await fetchActivePrices(token, car.ebaySearchQuery);
      if (prices.length >= 4) {
        // Active listings typically trend ~10% above completed sold comps
        const medianActive = trimmedMedian(prices);
        if (medianActive) {
          const nextCarded = Math.max(10, Math.round(medianActive * 0.9));
          const oldCarded = car.estimatedCardedPrice;
          const pctDelta = ((nextCarded - oldCarded) / Math.max(oldCarded, 1)) * 100;
          if (Math.abs(pctDelta) <= 45 && nextCarded !== oldCarded) {
            car.priceTrend30d = Number(pctDelta.toFixed(1));
            car.estimatedCardedPrice = nextCarded;
            car.estimatedLoosePrice = Math.max(
              5,
              Math.round(nextCarded * 0.58)
            );
            updatedCount += 1;
          }
        }
      }
    } catch (err) {
      console.warn(`[sync-ebay-prices] Skipped ${car.id}:`, err.message);
    }
    await new Promise((r) => setTimeout(r, 150));
  }

  if (updatedCount > 0) {
    fs.writeFileSync(CARS_PATH, JSON.stringify(cars, null, 2) + '\n', 'utf8');
  }
  console.log(`[sync-ebay-prices] Done. Updated ${updatedCount}/${cars.length} models.`);
}

main().catch((err) => {
  console.error('[sync-ebay-prices] Fatal error:', err.message);
  process.exit(1);
});
