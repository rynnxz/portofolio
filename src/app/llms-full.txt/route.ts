import { NextResponse } from 'next/server';
import { getPortfolioDataset } from '@/lib/supabase/cms-service';
import { getSiteUrl } from '@/lib/seo/site-config';

export const dynamic = 'force-dynamic';

export async function GET() {
  const siteUrl = getSiteUrl();
  const dataset = await getPortfolioDataset({ includeUnpublished: false });
  const { profile, projects, skillCategories, experiments, education, experiences, socialLinks } =
    dataset;

  const lines: string[] = [
    `# ${profile.display_name} (rynnxz) | Full Portfolio Reference`,
    '',
    `Canonical URL: ${siteUrl}`,
    `Last Updated: ${profile.updated_at}`,
    '',
    '## Summary',
    profile.extended_bio || profile.short_bio,
    '',
    ...(profile.positioning ? ['## Positioning', profile.positioning, ''] : []),
    '## Areas of Interest',
    ...profile.interests.map((item) => `- ${item}`),
    '',
    '## Education',
    ...education.map(
      (edu) =>
        `- ${edu.institution}: ${edu.program} (${edu.status}${
          edu.current_semester ? `, Semester ${edu.current_semester}` : ''
        })${edu.description ? ` - ${edu.description}` : ''}`
    ),
    '',
    ...(experiences.length > 0
      ? [
          '## Experience & Milestones',
          ...experiences.map(
            (exp) => `- ${exp.title} at ${exp.organization}: ${exp.description}`
          ),
          '',
        ]
      : []),
    '## Technical Exposure',
    ...(profile.proficiency_note ? [`Note: ${profile.proficiency_note}`, ''] : []),
    ...skillCategories.flatMap((cat) => [
      `### ${cat.name}`,
      ...(cat.description ? [cat.description] : []),
      ...cat.skills.map(
        (s) =>
          `- ${s.name}${s.description ? `: ${s.description}` : ''}${
            s.exposure_context ? ` (${s.exposure_context})` : ''
          }`
      ),
      '',
    ]),
    '## Projects & Initiatives',
    ...projects.flatMap((p) => [
      `### ${p.name} (${p.status_label})`,
      `URL: ${siteUrl}/projects/${p.slug}`,
      ...(p.role_and_contribution ? [`Role: ${p.role_and_contribution}`] : []),
      `Categories: ${p.categories.join(', ')}`,
      `Technologies: ${p.technologies.join(', ')}`,
      '',
      p.case_study_body || p.description,
      '',
      ...(p.highlights.length > 0
        ? ['Highlights:', ...p.highlights.map((h) => `- ${h}`), '']
        : []),
      ...(p.publishing_note ? [`Status Note: ${p.publishing_note}`, ''] : []),
    ]),
    '## Experiments & Active Studies',
    ...experiments.flatMap((exp) => [
      `### ${exp.title} (${exp.status_label})`,
      `Domain: ${exp.domain}`,
      `Technologies: ${exp.technologies.join(', ')}`,
      exp.summary,
      ...(exp.technical_notes ? [`Notes: ${exp.technical_notes}`] : []),
      '',
    ]),
    '## Official Contact & Social Channels',
    ...socialLinks.map((s) => `- ${s.label} (${s.handle || s.platform}): ${s.url}`),
    '',
  ];

  return new NextResponse(lines.join('\n'), {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
