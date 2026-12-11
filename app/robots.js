export const dynamic = 'force-static';

export default function robots() {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/cart/', '/checkout/', '/my-orders/', '/order-sent/'] }],
    sitemap: 'https://pizzahub.pk/sitemap.xml',
    host: 'https://pizzahub.pk',
  };
}
