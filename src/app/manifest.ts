import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Akbar Riansyah | Portofolio Developer',
    short_name: 'Akbar Riansyah',
    description:
      'Portofolio resmi Akbar Riansyah (rynnxz), pengembang web, Flutter, AI/Computer Vision, dan IoT.',
    start_url: '/',
    display: 'standalone',
    background_color: '#171716',
    theme_color: '#171716',
    icons: [
      {
        src: '/favicon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
      {
        src: '/apple-icon',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  };
}
