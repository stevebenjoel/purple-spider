import type { MetadataRoute } from 'next';
export const dynamic = 'force-dynamic';
import { pages } from '@/lib/content';
export default function sitemap(): MetadataRoute.Sitemap {
  const url = process.env.SITE_URL;
  return url && process.env.INDEXING_ENABLED === 'true'
    ? pages.map((p) => ({ url: new URL(p.path, url).href }))
    : [];
}
