import type { MetadataRoute } from 'next';

import { projects } from '@/content/projects';
import { siteConfig } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: siteConfig.url,
      lastModified,
      changeFrequency: 'monthly',
      priority: 1,
    },
    ...['/projects', '/experience', '/research'].map((route) => ({
      url: `${siteConfig.url}${route}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...projects.map((project) => ({
      url: `${siteConfig.url}/projects/${project.id}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    {
      url: `${siteConfig.url}/book`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
  ];
}
