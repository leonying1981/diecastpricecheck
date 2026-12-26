import type { MetadataRoute } from 'next';
import { getAllBrands, getAllCars, SITE_URL } from '@/lib/cars';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const cars = getAllCars();
  const brands = getAllBrands();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/scan`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/sth-price-guide`,
      lastModified,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${SITE_URL}/2026-sth-price-guide`,
      lastModified,
      changeFrequency: 'daily',
      priority: 0.96,
    },
    {
      url: `${SITE_URL}/2027-sth-price-guide`,
      lastModified,
      changeFrequency: 'daily',
      priority: 0.96,
    },
    {
      url: `${SITE_URL}/rlc-price-guide`,
      lastModified,
      changeFrequency: 'daily',
      priority: 0.92,
    },
    {
      url: `${SITE_URL}/car-culture-chase-price-guide`,
      lastModified,
      changeFrequency: 'daily',
      priority: 0.94,
    },
    {
      url: `${SITE_URL}/kaido-house-price-guide`,
      lastModified,
      changeFrequency: 'daily',
      priority: 0.94,
    },
    {
      url: `${SITE_URL}/mini-gt-price-guide`,
      lastModified,
      changeFrequency: 'daily',
      priority: 0.94,
    },
    {
      url: `${SITE_URL}/collector-gear`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/my-garage`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terms`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  const brandRoutes: MetadataRoute.Sitemap = brands.map((b) => ({
    url: `${SITE_URL}/brands/${b.slug}`,
    lastModified,
    changeFrequency: 'weekly',
    priority: b.count >= 5 ? 0.85 : 0.75,
  }));

  const carRoutes: MetadataRoute.Sitemap = cars.map((car) => ({
    url: `${SITE_URL}/cars/${car.slug}`,
    lastModified,
    changeFrequency: 'weekly',
    priority: car.rarityTier === 'Grail' ? 0.9 : 0.8,
  }));

  return [...staticRoutes, ...brandRoutes, ...carRoutes];
}
