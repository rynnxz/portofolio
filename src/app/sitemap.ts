import type { MetadataRoute } from 'next';
import { getPortfolioDataset } from '@/lib/supabase/cms-service';
import { getSiteUrl } from '@/lib/seo/site-config';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();
  const dataset = await getPortfolioDataset({ includeUnpublished: false });

  const homeLastModified = new Date(
    dataset.profile.updated_at || dataset.siteSettings.updated_at || Date.now()
  );

  const projectEntries: MetadataRoute.Sitemap = dataset.projects.map((project) => ({
    url: `${siteUrl}/projects/${project.slug}`,
    lastModified: new Date(project.updated_at || homeLastModified),
    changeFrequency: 'monthly',
    priority: project.is_featured ? 0.9 : 0.8,
  }));

  return [
    {
      url: siteUrl,
      lastModified: homeLastModified,
      changeFrequency: 'weekly',
      priority: 1,
    },
    ...projectEntries,
  ];
}
