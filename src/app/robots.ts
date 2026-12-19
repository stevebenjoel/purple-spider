import type { MetadataRoute } from 'next';
export const dynamic = 'force-dynamic';
export default function robots(): MetadataRoute.Robots {
  const url = process.env.SITE_URL;
  const live = process.env.INDEXING_ENABLED === 'true' && !!url;
  return {
    rules: {
      userAgent: '*',
      ...(live ? { allow: '/', disallow: '/api/' } : { disallow: '/' }),
    },
    ...(live ? { sitemap: `${url}/sitemap.xml` } : {}),
  };
}
