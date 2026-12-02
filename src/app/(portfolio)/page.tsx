import React from 'react';
import { getPortfolioDataset } from '@/lib/supabase/cms-service';
import { isCmsPreviewEnabled, verifyAdminSession } from '@/lib/auth/admin-guard';
import { PortfolioExperience } from '@/components/portfolio/portfolio-experience';
import { getSiteUrl } from '@/lib/seo/site-config';
import { buildPortfolioJsonLd } from '@/lib/seo/structured-data';

export const dynamic = 'force-dynamic';

export default async function PortfolioHomePage() {
  const previewCookie = isCmsPreviewEnabled();
  let includeUnpublished = false;

  if (previewCookie) {
    const session = await verifyAdminSession();
    includeUnpublished = session.isAuthorizedAdmin;
  }

  const dataset = await getPortfolioDataset({ includeUnpublished });
  const siteUrl = getSiteUrl();
  const jsonLd = buildPortfolioJsonLd(dataset, siteUrl);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PortfolioExperience dataset={dataset} />
    </>
  );
}
