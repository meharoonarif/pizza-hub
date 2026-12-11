export const dynamic = 'force-static';

export default function manifest() {
  return {
    name: 'Pizza Hub Lahore',
    short_name: 'Pizza Hub',
    description: 'Late-night pizza delivery in Lahore, open 2 PM – 3 AM.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#007545',
    icons: [
      { src: '/images/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/images/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
