import type { PortfolioDataset, ProfileRecord, ProjectRecord } from '@/types/cms';
import { SITE_IDENTITY } from './site-config';

export function buildPortfolioJsonLd(dataset: PortfolioDataset, siteUrl: string) {
  const { profile, siteSettings, projects, skillCategories, education, socialLinks } = dataset;

  const sameAs = socialLinks
    .map((s) => s.url)
    .filter((url) => url.startsWith('http://') || url.startsWith('https://'));

  const emailLink = socialLinks.find((s) => s.platform === 'email' || s.url.startsWith('mailto:'));
  const emailAddress = emailLink
    ? emailLink.url.replace(/^mailto:/i, '')
    : undefined;

  const skillNames = skillCategories.flatMap((cat) => cat.skills.map((s) => s.name));
  const knowsAbout = Array.from(new Set([...skillNames, ...profile.interests]));

  const primaryEdu = education[0];

  const personId = `${siteUrl}/#person`;
  const websiteId = `${siteUrl}/#website`;
  const profilePageId = `${siteUrl}/#profilepage`;

  const projectEntities = projects.map((project, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    item: {
      '@type': project.categories.some((c) => /flutter|point of sale|web|app/i.test(c))
        ? 'SoftwareApplication'
        : 'CreativeWork',
      name: project.name,
      url: `${siteUrl}/projects/${project.slug}`,
      description: project.description,
      applicationCategory: project.categories.join(', '),
      keywords: [...project.categories, ...project.technologies].join(', '),
      author: { '@id': personId },
      ...(project.public_url ? { sameAs: project.public_url } : {}),
    },
  }));

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': personId,
        name: profile.display_name,
        alternateName: [...SITE_IDENTITY.alternateNames],
        url: siteUrl,
        jobTitle: profile.professional_title,
        description: profile.extended_bio || profile.short_bio,
        ...(emailAddress ? { email: `mailto:${emailAddress}` } : {}),
        address: {
          '@type': 'PostalAddress',
          addressCountry: 'ID',
          addressLocality: profile.location || 'Indonesia',
        },
        ...(primaryEdu
          ? {
              affiliation: {
                '@type': 'CollegeOrUniversity',
                name: primaryEdu.institution,
                department: primaryEdu.program,
              },
            }
          : {}),
        knowsAbout,
        sameAs,
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: siteUrl,
        name: `${profile.display_name} | ${siteSettings.site_name}`,
        alternateName: SITE_IDENTITY.brandName,
        description: siteSettings.meta_description || profile.short_bio,
        inLanguage: ['id-ID', 'en-US'],
        publisher: { '@id': personId },
        author: { '@id': personId },
      },
      {
        '@type': 'ProfilePage',
        '@id': profilePageId,
        url: siteUrl,
        name: siteSettings.meta_title || `${profile.display_name} | Portofolio`,
        description: siteSettings.meta_description || profile.short_bio,
        isPartOf: { '@id': websiteId },
        mainEntity: { '@id': personId },
        dateModified: profile.updated_at,
      },
      {
        '@type': 'ItemList',
        '@id': `${siteUrl}/#projects`,
        name: `Proyek ${profile.display_name}`,
        numberOfItems: projectEntities.length,
        itemListElement: projectEntities,
      },
    ],
  };
}

export function buildProjectJsonLd(
  project: ProjectRecord,
  profile: ProfileRecord,
  siteUrl: string
) {
  const projectUrl = `${siteUrl}/projects/${project.slug}`;
  const personId = `${siteUrl}/#person`;

  const isSoftware = project.categories.some((c) =>
    /flutter|point of sale|web|app|ai|computer vision/i.test(c)
  );

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': isSoftware ? 'SoftwareApplication' : 'CreativeWork',
        '@id': `${projectUrl}#work`,
        name: project.name,
        url: projectUrl,
        description: project.case_study_body || project.description,
        keywords: [...project.categories, ...project.technologies].join(', '),
        ...(isSoftware
          ? {
              applicationCategory: project.categories[0] || 'DeveloperApplication',
              operatingSystem: project.technologies.includes('Flutter') ? 'Android, Web' : 'Web',
            }
          : {}),
        author: {
          '@type': 'Person',
          '@id': personId,
          name: profile.display_name,
          url: siteUrl,
        },
        dateModified: project.updated_at,
        ...(project.public_url ? { sameAs: project.public_url } : {}),
        ...(project.repository_url ? { codeRepository: project.repository_url } : {}),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Beranda',
            item: siteUrl,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Proyek',
            item: `${siteUrl}/#inventions`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: project.name,
            item: projectUrl,
          },
        ],
      },
    ],
  };
}
