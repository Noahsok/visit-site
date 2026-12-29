import type { MetadataRoute } from 'next';
import { exhibitions } from '@/lib/content';
export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    '',
    '/exhibitions',
    '/bar',
    '/music',
    '/membership',
    '/visit',
    ...exhibitions.map((e) => `/exhibitions/${e.slug}`),
  ].map((p) => ({ url: `https://www.the-visit.com${p}/` }));
}
