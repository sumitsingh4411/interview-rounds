import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';
import { getAllCompanySlugs, getAllInterviewIds, getInterviewById } from '@/content/loader';
import { ROUND_ORDER } from '@/lib/constants';

// Written once at build time: the site is static (GitHub Pages).
export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE.url;
  // No lastModified: every page would get the build time, and search engines ignore dates that are all the same.
  // /progress and /search are left out: they are noindex (a visitor's own ticks, and a search box).

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, priority: 1, changeFrequency: 'weekly' },
    { url: `${base}/companies`, priority: 0.9, changeFrequency: 'weekly' },
    { url: `${base}/rounds`, priority: 0.8, changeFrequency: 'weekly' },
    { url: `${base}/questions`, priority: 0.9, changeFrequency: 'weekly' },
    { url: `${base}/about`, priority: 0.5, changeFrequency: 'monthly' },
  ];

  return [
    ...staticRoutes,
    ...ROUND_ORDER.map((r) => ({
      url: `${base}/rounds/${r}`,
      priority: 0.7,
      changeFrequency: 'weekly' as const,
    })),
    ...getAllCompanySlugs().map((slug) => ({
      url: `${base}/companies/${slug}`,
      priority: 0.8,
      changeFrequency: 'weekly' as const,
    })),
    // Curated loops are noindex for Google (see the interview page), so only individually shared interviews are listed.
    ...getAllInterviewIds()
      .filter((id) => getInterviewById(id)?.interview.sourceType !== 'curated')
      .map((id) => ({
        url: `${base}/interviews/${id}`,
        priority: 0.6,
        changeFrequency: 'monthly' as const,
      })),
  ];
}
