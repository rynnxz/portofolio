export const DEFAULT_SITE_URL = 'https://rynnxz.my.id';

export function getSiteUrl(): string {
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!envUrl) {
    return DEFAULT_SITE_URL;
  }
  return envUrl.replace(/\/+$/, '');
}

export const SITE_IDENTITY = {
  authorName: 'Akbar Riansyah',
  alternateNames: ['rynnxz', 'rynndev_'],
  brandName: 'The Mechanical Mind',
  defaultLocale: 'id_ID',
  alternateLocales: ['en_US'],
  keywords: [
    'Akbar Riansyah',
    'rynnxz',
    'rynndev_',
    'Software Developer Indonesia',
    'Mahasiswa TRPL',
    'Politeknik Wilmar Bisnis Indonesia',
    'Flutter Developer Indonesia',
    'Next.js Developer Indonesia',
    'AKURA POS',
    'TANI SIAGA',
    'SoilSense IoT',
    'Arrienty Digital Kreatif',
    'Arrienty Academy',
    'Computer Vision YOLO',
    'Portofolio Developer',
  ],
} as const;
