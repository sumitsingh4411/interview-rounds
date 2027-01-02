import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';

// Written once at build time: the site is static (GitHub Pages).
export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
