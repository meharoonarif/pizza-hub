// =====================================================================
//  SEO helpers — structured data (JSON-LD) that tells Google this is a
//  pizza restaurant in Lahore, its hours, menu and prices.
//  Everything is built from lib/data.js, so menu changes update it too.
// =====================================================================
import { SITE, MENU, CATEGORIES, FAQ } from './data';

export const SITE_URL = 'https://pizzahub.pk';
export const abs = (path) => SITE_URL + path;

const socialLinks = () => Object.values(SITE.socials || {}).filter((u) => u && u.startsWith('http'));

const itemOffers = (item) => item.sizes.map((s) => ({
  '@type': 'Offer',
  name: s.name,
  price: s.price,
  priceCurrency: 'PKR',
  availability: 'https://schema.org/InStock',
}));

export function restaurantJsonLd() {
  const sameAs = [SITE.mapsUrl, ...socialLinks()];
  return {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    '@id': abs('/#restaurant'),
    name: 'Pizza Hub',
    alternateName: 'Pizza Hub Lahore',
    description: SITE.tagline,
    url: SITE_URL,
    logo: abs('/images/icon-512.png'),
    image: [abs('/images/og.jpg'), abs('/images/banners/banner-1.webp')],
    telephone: SITE.phones[0],
    email: SITE.email,
    priceRange: 'Rs. 250 – Rs. 1,280',
    currenciesAccepted: 'PKR',
    paymentAccepted: 'Cash, JazzCash, EasyPaisa',
    servesCuisine: ['Pizza', 'Pasta', 'Fast Food'],
    acceptsReservations: false,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Kacha Jail Rd, near Shanghai Bridge, Amar Sidhu Chungi',
      addressLocality: 'Lahore',
      addressRegion: 'Punjab',
      postalCode: '54600',
      addressCountry: 'PK',
    },
    geo: { '@type': 'GeoCoordinates', latitude: SITE.location.lat, longitude: SITE.location.lng },
    hasMap: SITE.mapsUrl,
    areaServed: { '@type': 'City', name: 'Lahore' },
    // Open 2 PM – 3 AM every day: Google wants this as two parts per day.
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '14:00', closes: '23:59' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '00:00', closes: '03:00' },
    ],
    potentialAction: {
      '@type': 'OrderAction',
      target: { '@type': 'EntryPoint', urlTemplate: abs('/menu/'), actionPlatform: ['https://schema.org/DesktopWebPlatform', 'https://schema.org/MobileWebPlatform'] },
      deliveryMethod: ['http://purl.org/goodrelations/v1#DeliveryModeOwnFleet', 'http://purl.org/goodrelations/v1#DeliveryModePickUp'],
    },
    menu: abs('/menu/'),
    hasMenu: {
      '@type': 'Menu',
      name: 'Pizza Hub Menu',
      url: abs('/menu/'),
      hasMenuSection: CATEGORIES.map((c) => ({
        '@type': 'MenuSection',
        name: c.name,
        hasMenuItem: MENU.filter((m) => m.category === c.id).map((m) => ({
          '@type': 'MenuItem',
          name: m.name,
          description: m.description,
          url: abs(`/menu/${m.slug}/`),
          image: abs(m.image),
          offers: itemOffers(m),
        })),
      })),
    },
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': abs('/#website'),
    name: 'Pizza Hub',
    url: SITE_URL,
    inLanguage: 'en-PK',
    publisher: { '@id': abs('/#restaurant') },
  };
}

export function faqJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  };
}

export function breadcrumbJsonLd(crumbs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(path) })),
  };
}

export function menuItemJsonLd(item) {
  const prices = item.sizes.map((s) => s.price);
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${item.name} ${item.category === 'pasta' ? '' : 'Pizza'}`.trim(),
    description: item.description,
    image: abs(item.image),
    url: abs(`/menu/${item.slug}/`),
    brand: { '@type': 'Brand', name: 'Pizza Hub' },
    category: CATEGORIES.find((c) => c.id === item.category)?.name,
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'PKR',
      lowPrice: Math.min(...prices),
      highPrice: Math.max(...prices),
      offerCount: prices.length,
      availability: 'https://schema.org/InStock',
      seller: { '@id': abs('/#restaurant') },
    },
  };
}

// <JsonLd data={...} /> — drops the structured data into the page.
export function JsonLd({ data }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}
