import { Poppins } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/lib/cart';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FooterGate from '@/components/FooterGate';
import StatusBar from '@/components/StatusBar';
import CartBar from '@/components/CartBar';
import WhatsAppButton from '@/components/WhatsAppButton';
import OrderTypeModal from '@/components/OrderTypeModal';
import { JsonLd, restaurantJsonLd, websiteJsonLd } from '@/lib/seo';

const poppins = Poppins({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-poppins', display: 'swap' });

export const metadata = {
  metadataBase: new URL('https://pizzahub.pk'),
  title: { default: 'Pizza Hub Lahore — Pizza Delivery Open Till 3 AM', template: '%s · Pizza Hub Lahore' },
  description: 'Hand-stretched pizzas and pasta in Lahore, near Shanghai Bridge on Kacha Jail Road. Open every day 2 PM – 3 AM. Delivery and pickup, order on WhatsApp.',
  keywords: ['pizza Lahore', 'pizza delivery Lahore', 'late night pizza Lahore', 'pizza near me', 'Pizza Hub Lahore', 'Kacha Jail Road pizza', 'Shanghai Bridge pizza', 'Kebab Stuffer pizza', 'Malai Boti pizza', 'Peri Peri pizza', 'pasta Lahore'],
  applicationName: 'Pizza Hub',
  alternates: { canonical: '/' },
  icons: {
    icon: [{ url: '/favicon.ico', sizes: 'any' }, { url: '/images/icon-32.png', sizes: '32x32', type: 'image/png' }, { url: '/images/icon-192.png', sizes: '192x192', type: 'image/png' }],
    apple: '/images/apple-touch-icon.png',
  },
  openGraph: {
    type: 'website',
    locale: 'en_PK',
    url: '/',
    siteName: 'Pizza Hub Lahore',
    title: 'Pizza Hub Lahore — Pizza Delivery Open Till 3 AM',
    description: 'Hand-stretched pizzas and pasta, baked fresh from 2 PM till 3 AM. Order on WhatsApp.',
    images: [{ url: '/images/og.jpg', width: 1200, height: 630, alt: 'Pizza Hub Lahore — pizzas open till 3 AM' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pizza Hub Lahore — Pizza Delivery Open Till 3 AM',
    description: 'Hand-stretched pizzas and pasta, baked fresh from 2 PM till 3 AM. Order on WhatsApp.',
    images: ['/images/og.jpg'],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  formatDetection: { telephone: false },
  category: 'restaurant',
};

export const viewport = { themeColor: '#007545' };

export default function RootLayout({ children }) {
  return (
    <html lang="en-PK" className={poppins.variable}>
      <body className="font-sans">
        <JsonLd data={restaurantJsonLd()} />
        <JsonLd data={websiteJsonLd()} />
        <CartProvider>
          <StatusBar />
          <Header />
          <main>{children}</main>
          <FooterGate><Footer /></FooterGate>
          <CartBar />
          <WhatsAppButton />
          <OrderTypeModal />
        </CartProvider>
      </body>
    </html>
  );
}
