import type { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/seo/site-config';

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();
  const disallow = ['/admin', '/admin/', '/api/', '/auth/'];

  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/projects/', '/llms.txt', '/llms-full.txt'],
        disallow,
      },
      {
        userAgent: [
          'Googlebot',
          'Bingbot',
          'DuckDuckBot',
          'Applebot',
          'OAI-SearchBot',
          'ChatGPT-User',
          'GPTBot',
          'PerplexityBot',
          'ClaudeBot',
          'Claude-SearchBot',
          'Google-Extended',
        ],
        allow: ['/', '/projects/', '/llms.txt', '/llms-full.txt'],
        disallow,
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
