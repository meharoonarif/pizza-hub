import { Suspense } from 'react';
import MenuBrowser from './MenuBrowser';

export const metadata = {
  title: 'Pizza Menu & Prices in Lahore',
  description: 'Pizza Hub menu with prices: Chicken Tikka, Kebab Stuffer, Crown Crust, Malai Boti, Peri Peri and more from Rs. 250. Delivery in Lahore till 3 AM.',
  alternates: { canonical: '/menu/' },
  openGraph: { title: 'Pizza Hub Menu & Prices — Lahore', url: '/menu/' },
};

export default function MenuPage() {
  return (
    <Suspense fallback={<div className="min-h-[60vh]" />}>
      <MenuBrowser />
    </Suspense>
  );
}
