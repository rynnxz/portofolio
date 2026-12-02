import { NextResponse } from 'next/server';
import { getPortfolioDataset } from '@/lib/supabase/cms-service';
import { getSiteUrl } from '@/lib/seo/site-config';

export const dynamic = 'force-dynamic';

export async function GET() {
  const siteUrl = getSiteUrl();
  const dataset = await getPortfolioDataset({ includeUnpublished: false });
  const { profile, projects, skillCategories, education, socialLinks } = dataset;

  const primaryEdu = education[0];
  const allSkills = skillCategories.flatMap((c) => c.skills.map((s) => s.name));

  const lines: string[] = [
    `# ${profile.display_name} (rynnxz)`,
    '',
    `> ${profile.professional_title}. ${profile.short_bio}`,
    '',
    '## Identitas & Profil Singkat',
    `- Nama: ${profile.display_name}`,
    `- Handle: rynnxz, @rynndev_`,
    `- Lokasi: ${profile.location || 'Indonesia'}`,
    ...(primaryEdu
      ? [
          `- Pendidikan: ${primaryEdu.program} (${primaryEdu.status}${
            primaryEdu.current_semester ? `, Semester ${primaryEdu.current_semester}` : ''
          }) di ${primaryEdu.institution}`,
        ]
      : []),
    `- Situs Utama: ${siteUrl}`,
    `- Versi Lengkap untuk LLM: ${siteUrl}/llms-full.txt`,
    '',
    '## Proyek Pilihan',
    ...projects.map(
      (p) =>
        `- [${p.name}](${siteUrl}/projects/${p.slug}) (${p.status_label}): ${p.description}`
    ),
    '',
    '## Teknologi yang Digunakan & Dipelajari',
    `- ${allSkills.join(', ')}`,
    '',
    '## Tautan Resmi',
    ...socialLinks.map((s) => `- ${s.label}: ${s.url}`),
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
