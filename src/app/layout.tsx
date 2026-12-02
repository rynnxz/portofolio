import type { Metadata } from 'next';
import {
  Cormorant_Garamond,
  IBM_Plex_Mono,
  Plus_Jakarta_Sans,
} from 'next/font/google';
import './globals.css';
import { getPortfolioDataset } from '@/lib/supabase/cms-service';
import { LanguageProvider } from '@/lib/i18n/language-context';
import { getSiteUrl, SITE_IDENTITY } from '@/lib/seo/site-config';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-plex-mono',
  display: 'swap',
});

export async function generateMetadata(): Promise<Metadata> {
  const { siteSettings, profile } = await getPortfolioDataset({ includeUnpublished: false });
  const siteUrl = getSiteUrl();
  const canonicalUrl = siteSettings.canonical_url || siteUrl;
  const defaultTitle =
    siteSettings.meta_title || `${profile.display_name} (rynnxz) | Software Developer Portfolio`;
  const description =
    siteSettings.meta_description ||
    'Portofolio resmi Akbar Riansyah (rynnxz), mahasiswa Teknologi Rekayasa Perangkat Lunak (TRPL) dan pengembang web, Flutter, AI/Computer Vision, serta IoT di Indonesia.';

  const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();
  const bingVerification = process.env.NEXT_PUBLIC_BING_VERIFICATION?.trim();

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: defaultTitle,
      template: `%s | ${profile.display_name}`,
    },
    description,
    keywords: [...SITE_IDENTITY.keywords],
    authors: [{ name: profile.display_name, url: siteUrl }],
    creator: profile.display_name,
    publisher: profile.display_name,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
    icons: {
      icon: [
        { url: '/favicon.svg', type: 'image/svg+xml' },
        { url: '/icon.svg', type: 'image/svg+xml' },
      ],
      apple: [{ url: '/apple-icon', sizes: '180x180', type: 'image/png' }],
    },
    openGraph: {
      title: defaultTitle,
      description,
      url: canonicalUrl,
      siteName: `${profile.display_name} | ${siteSettings.site_name}`,
      locale: SITE_IDENTITY.defaultLocale,
      alternateLocale: [...SITE_IDENTITY.alternateLocales],
      type: 'website',
      ...(siteSettings.og_image_url && !siteSettings.og_image_url.endsWith('.svg')
        ? { images: [{ url: siteSettings.og_image_url, width: 1200, height: 630, alt: defaultTitle }] }
        : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: defaultTitle,
      description,
      creator: '@rynndev_',
    },
    ...(googleVerification || bingVerification
      ? {
          verification: {
            ...(googleVerification ? { google: googleVerification } : {}),
            ...(bingVerification ? { other: { 'msvalidate.01': bingVerification } } : {}),
          },
        }
      : {}),
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`dark ${cormorant.variable} ${plusJakarta.variable} ${ibmPlexMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link
          rel="alternate"
          type="text/plain"
          href="/llms.txt"
          title="LLM Profile Summary"
        />
      </head>
      <body className="bg-background text-foreground antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
