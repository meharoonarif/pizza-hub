import { notFound } from 'next/navigation';
import { MENU, getItem, formatPrice, fromPrice } from '@/lib/data';
import { JsonLd, menuItemJsonLd, breadcrumbJsonLd } from '@/lib/seo';
import ProductDetail from './ProductDetail';

export function generateStaticParams() {
  return MENU.map((m) => ({ slug: m.slug }));
}

const fullName = (item) => (item.category === 'pasta' ? item.name : `${item.name} Pizza`);

export function generateMetadata({ params }) {
  const item = getItem(params.slug);
  if (!item) return {};
  const sizes = item.sizes.map((s) => `${s.name} ${formatPrice(s.price)}`).join(', ');
  const title = `${fullName(item)} — Order Online in Lahore`;
  const description = `${item.description} ${sizes}. Delivery across Lahore till 3 AM.`;
  const url = `/menu/${item.slug}/`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title: `${fullName(item)} · Pizza Hub Lahore`, description, url, images: [{ url: item.image, width: 720, height: 720, alt: fullName(item) }] },
    twitter: { card: 'summary_large_image', title: `${fullName(item)} · Pizza Hub Lahore`, description, images: [item.image] },
  };
}

export default function ProductPage({ params }) {
  const item = getItem(params.slug);
  if (!item) notFound();
  return (
    <>
      <JsonLd data={menuItemJsonLd(item)} />
      <JsonLd data={breadcrumbJsonLd([['Home', '/'], ['Menu', '/menu/'], [item.name, `/menu/${item.slug}/`]])} />
      <ProductDetail slug={item.slug} />
    </>
  );
}
