import { MENU, SHOW_BRANCHES, SHOW_DEALS } from '@/lib/data';

export const dynamic = 'force-static';

const URL = 'https://pizzahub.pk';

export default function sitemap() {
  const now = new Date();
  const pages = [
    ['/', 1.0, 'daily'],
    ['/menu/', 0.9, 'weekly'],
    ['/about/', 0.5, 'monthly'],
    ['/contact/', 0.6, 'monthly'],
    ['/faq/', 0.5, 'monthly'],
    ['/branches/', SHOW_BRANCHES ? 0.6 : 0.4, 'monthly'],
    ...(SHOW_DEALS ? [['/deals/', 0.8, 'weekly']] : []),
  ];
  return [
    ...pages.map(([p, priority, changeFrequency]) => ({ url: URL + p, lastModified: now, changeFrequency, priority })),
    ...MENU.map((m) => ({ url: `${URL}/menu/${m.slug}/`, lastModified: now, changeFrequency: 'weekly', priority: 0.7})),
  ];
}
