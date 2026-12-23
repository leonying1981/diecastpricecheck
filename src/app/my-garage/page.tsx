import type { Metadata } from 'next';
import { getAllCars, SITE_URL } from '@/lib/cars';
import { MyGarageClient } from '@/components/MyGarageClient';

export const metadata: Metadata = {
  title: 'My Garage — Diecast Portfolio Value Calculator | DiecastPriceCheck',
  description:
    'Free zero-login Hot Wheels collection tracker and portfolio value calculator. Save Loose or Carded cars privately in localStorage and export a CSV backup.',
  alternates: {
    canonical: '/my-garage',
  },
  openGraph: {
    url: `${SITE_URL}/my-garage`,
    title: 'My Garage — Free 1:64 Diecast Portfolio Calculator',
    description:
      'Track your Hot Wheels STH, RLC & Car Culture collection with live USD valuation totals and CSV export.',
  },
};

export default function MyGaragePage() {
  const allCars = getAllCars();
  return <MyGarageClient allCars={allCars} />;
}
