import type { CarSeries } from '@/types/car';

const EBAY_CAMPAIGN_ID = (process.env.NEXT_PUBLIC_EBAY_CAMPAIGN_ID || '').trim();
const AMAZON_TAG = (process.env.NEXT_PUBLIC_AMAZON_TAG || '').trim();

function sanitizeCustomId(input: string): string {
  return input.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 48) || 'diecast';
}

export function buildEbayActiveUrl(query: string, customId = 'dpc'): string {
  const params = new URLSearchParams({
    _nkw: query,
    _sacat: '222', // Diecast & Toy Vehicles category on eBay US
  });

  if (EBAY_CAMPAIGN_ID) {
    params.set('mkcid', '1');
    params.set('mkrid', '711-53200-19255-0');
    params.set('siteid', '0');
    params.set('campid', EBAY_CAMPAIGN_ID);
    params.set('customid', sanitizeCustomId(customId));
    params.set('toolid', '10001');
    params.set('mkevt', '1');
  }

  return `https://www.ebay.com/sch/i.html?${params.toString()}`;
}

export function buildEbaySoldUrl(query: string, customId = 'dpc_sold'): string {
  const params = new URLSearchParams({
    _nkw: query,
    _sacat: '222',
    LH_Sold: '1',
    LH_Complete: '1',
  });

  if (EBAY_CAMPAIGN_ID) {
    params.set('mkcid', '1');
    params.set('mkrid', '711-53200-19255-0');
    params.set('siteid', '0');
    params.set('campid', EBAY_CAMPAIGN_ID);
    params.set('customid', sanitizeCustomId(customId));
    params.set('toolid', '10001');
    params.set('mkevt', '1');
  }

  return `https://www.ebay.com/sch/i.html?${params.toString()}`;
}

export function buildAmazonSearchUrl(query: string): string {
  const params = new URLSearchParams({
    k: query,
  });

  if (AMAZON_TAG) {
    params.set('tag', AMAZON_TAG);
  }

  return `https://www.amazon.com/s?${params.toString()}`;
}

export function buildProtectorAmazonUrl(series: CarSeries): string {
  const query =
    series === 'STH'
      ? 'Hot Wheels mainline protector pack UV clamshell 10 pack'
      : series === 'Kaido House' || series === 'Mini GT'
        ? 'Mini GT Kaido House 1/64 clear plastic box protector case 10 pack'
        : 'Hot Wheels Car Culture Premium clamshell protector 10 pack';
  return buildAmazonSearchUrl(query);
}

export function hasEbayAffiliateTag(): boolean {
  return Boolean(EBAY_CAMPAIGN_ID);
}

export function hasAmazonAffiliateTag(): boolean {
  return Boolean(AMAZON_TAG);
}
