import type { MetadataRoute } from 'next';
import { catalog, componentPath } from '@/lib/marketplace';
import { absoluteUrl, siteConfig } from '@/lib/site-config';
import { getPlugins } from '@/lib/marketplace-plugins';

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const plugins = await getPlugins();
  return [
    {
      url: siteConfig.url,
      changeFrequency: 'weekly',
      priority: 1,
      images: siteConfig.screenshots.map(absoluteUrl),
    },
    {
      url: absoluteUrl('/risks'),
      changeFrequency: 'yearly',
    },
    {
      url: absoluteUrl('/marketplace'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    ...[...catalog, ...plugins].map((item) => ({
      url: absoluteUrl(componentPath(item)),
      changeFrequency: 'monthly' as const,
    })),
  ];
}
