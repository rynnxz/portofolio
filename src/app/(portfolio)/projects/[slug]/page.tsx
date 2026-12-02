import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getPortfolioDataset } from '@/lib/supabase/cms-service';
import { isCmsPreviewEnabled, verifyAdminSession } from '@/lib/auth/admin-guard';
import { ProjectCaseStudyClient } from '@/components/portfolio/project-case-study-client';
import { getSiteUrl } from '@/lib/seo/site-config';
import { buildProjectJsonLd } from '@/lib/seo/structured-data';

interface CaseStudyPageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const dataset = await getPortfolioDataset({ includeUnpublished: false });
  const project = dataset.projects.find((p) => p.slug === params.slug);
  const siteUrl = getSiteUrl();

  if (!project) {
    return {
      title: 'Proyek Tidak Ditemukan',
      robots: { index: false, follow: false },
    };
  }

  const projectUrl = `${siteUrl}/projects/${project.slug}`;
  const title = `${project.name} (${project.status_label})`;
  const description = project.description;

  return {
    title,
    description,
    keywords: [
      project.name,
      dataset.profile.display_name,
      'rynnxz',
      ...project.categories,
      ...project.technologies,
    ],
    alternates: {
      canonical: projectUrl,
    },
    openGraph: {
      title: `${project.name} | ${dataset.profile.display_name}`,
      description,
      url: projectUrl,
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.name} | ${dataset.profile.display_name}`,
      description,
    },
  };
}

export default async function ProjectCaseStudyPage({ params }: CaseStudyPageProps) {
  const previewCookie = isCmsPreviewEnabled();
  let includeUnpublished = false;
  if (previewCookie) {
    const session = await verifyAdminSession();
    includeUnpublished = session.isAuthorizedAdmin;
  }

  const dataset = await getPortfolioDataset({ includeUnpublished });
  const project = dataset.projects.find((p) => p.slug === params.slug);

  if (!project) {
    notFound();
  }

  const siteUrl = getSiteUrl();
  const jsonLd = buildProjectJsonLd(project, dataset.profile, siteUrl);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProjectCaseStudyClient
        project={project}
        authorName={dataset.profile.display_name}
      />
    </>
  );
}
