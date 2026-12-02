import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { verifyAdminSession } from '@/lib/auth/admin-guard';
import { notifyIndexNow } from '@/lib/seo/indexnow';
import {
  deleteEducationRecord,
  deleteExperimentRecord,
  deleteExperienceRecord,
  deleteProjectRecord,
  deleteSkillCategoryRecord,
  deleteSkillRecord,
  deleteSocialLinkRecord,
  getPortfolioDataset,
  saveEducationRecord,
  saveExperimentRecord,
  saveExperienceRecord,
  saveProjectRecord,
  saveSkillCategoryRecord,
  saveSkillRecord,
  saveSocialLinkRecord,
  upsertProfileRecord,
  upsertSiteSettingsRecord,
} from '@/lib/supabase/cms-service';
import {
  educationSchema,
  experimentSchema,
  experienceSchema,
  profileSchema,
  projectSchema,
  siteSettingsSchema,
  skillCategorySchema,
  skillSchema,
  socialLinkSchema,
} from '@/lib/validations/cms';

function revalidateAllPortfolioRoutes(projectSlug?: string) {
  revalidatePath('/');
  revalidatePath('/admin');
  revalidatePath('/sitemap.xml');
  revalidatePath('/llms.txt');
  revalidatePath('/llms-full.txt');
  const updatedPaths = ['/', '/llms.txt'];
  if (projectSlug) {
    revalidatePath(`/projects/${projectSlug}`);
    updatedPaths.push(`/projects/${projectSlug}`);
  }
  void notifyIndexNow(updatedPaths);
}

export async function GET() {
  const session = await verifyAdminSession();
  if (!session.isAuthorizedAdmin) {
    return NextResponse.json({ error: 'Unauthorized administrator access.' }, { status: 403 });
  }

  const dataset = await getPortfolioDataset({ includeUnpublished: true });
  return NextResponse.json(dataset);
}

export async function POST(request: NextRequest) {
  const session = await verifyAdminSession();
  if (!session.isAuthorizedAdmin) {
    return NextResponse.json({ error: 'Unauthorized administrator access.' }, { status: 403 });
  }

  try {
    const body = await request.json();
    const { entity, operation = 'save', payload } = body;

    if (operation === 'delete') {
      const id = String(payload?.id || '');
      if (!id) {
        return NextResponse.json({ error: 'Missing record ID for deletion.' }, { status: 400 });
      }

      switch (entity) {
        case 'project':
          await deleteProjectRecord(id);
          break;
        case 'skill_category':
          await deleteSkillCategoryRecord(id);
          break;
        case 'skill':
          await deleteSkillRecord(id);
          break;
        case 'experiment':
          await deleteExperimentRecord(id);
          break;
        case 'experience':
          await deleteExperienceRecord(id);
          break;
        case 'education':
          await deleteEducationRecord(id);
          break;
        case 'social_link':
          await deleteSocialLinkRecord(id);
          break;
        default:
          return NextResponse.json({ error: `Unsupported delete entity: ${entity}` }, { status: 400 });
      }

      revalidateAllPortfolioRoutes();
      const dataset = await getPortfolioDataset({ includeUnpublished: true });
      return NextResponse.json({ ok: true, dataset });
    }

    switch (entity) {
      case 'profile': {
        const parsed = profileSchema.parse(payload);
        await upsertProfileRecord({
          ...parsed,
          extended_bio: parsed.extended_bio ?? null,
          location: parsed.location ?? null,
          avatar_url: parsed.avatar_url ?? null,
          positioning: parsed.positioning ?? null,
          proficiency_note: parsed.proficiency_note ?? null,
        });
        revalidateAllPortfolioRoutes();
        break;
      }

      case 'site_settings': {
        const parsed = siteSettingsSchema.parse(payload);
        await upsertSiteSettingsRecord({
          ...parsed,
          og_image_url: parsed.og_image_url ?? null,
          favicon_url: parsed.favicon_url ?? null,
          canonical_url: parsed.canonical_url ?? null,
        });
        revalidateAllPortfolioRoutes();
        break;
      }

      case 'project': {
        const parsed = projectSchema.parse(payload);
        const saved = await saveProjectRecord({
          ...parsed,
          case_study_body: parsed.case_study_body || null,
          role_and_contribution: parsed.role_and_contribution || null,
          public_url: parsed.public_url || null,
          repository_url: parsed.repository_url || null,
          cover_image: parsed.cover_image || null,
          publishing_note: parsed.publishing_note || null,
        });
        revalidateAllPortfolioRoutes(saved.slug);
        break;
      }

      case 'skill_category': {
        const parsed = skillCategorySchema.parse(payload);
        await saveSkillCategoryRecord({
          ...parsed,
          description: parsed.description || null,
          mechanical_metaphor: parsed.mechanical_metaphor || null,
        });
        revalidateAllPortfolioRoutes();
        break;
      }

      case 'skill': {
        const parsed = skillSchema.parse(payload);
        await saveSkillRecord({
          ...parsed,
          description: parsed.description || null,
          exposure_context: parsed.exposure_context || null,
        });
        revalidateAllPortfolioRoutes();
        break;
      }

      case 'experiment': {
        const parsed = experimentSchema.parse(payload);
        await saveExperimentRecord({
          ...parsed,
          technical_notes: parsed.technical_notes || null,
          external_url: parsed.external_url || null,
          repository_url: parsed.repository_url || null,
        });
        revalidateAllPortfolioRoutes();
        break;
      }

      case 'experience': {
        const parsed = experienceSchema.parse(payload);
        await saveExperienceRecord({
          ...parsed,
          location: parsed.location || null,
          start_date: parsed.start_date || null,
          end_date: parsed.end_date || null,
        });
        revalidateAllPortfolioRoutes();
        break;
      }

      case 'education': {
        const parsed = educationSchema.parse(payload);
        await saveEducationRecord({
          ...parsed,
          degree_or_level: parsed.degree_or_level || null,
          current_semester: parsed.current_semester ?? null,
          location: parsed.location || null,
          start_year: parsed.start_year || null,
          end_year: parsed.end_year || null,
          description: parsed.description || null,
        });
        revalidateAllPortfolioRoutes();
        break;
      }

      case 'social_link': {
        const parsed = socialLinkSchema.parse(payload);
        await saveSocialLinkRecord({
          ...parsed,
          handle: parsed.handle || null,
        });
        revalidateAllPortfolioRoutes();
        break;
      }

      default:
        return NextResponse.json({ error: `Unknown CMS entity: ${entity}` }, { status: 400 });
    }

    const dataset = await getPortfolioDataset({ includeUnpublished: true });
    return NextResponse.json({ ok: true, dataset });
  } catch (err: any) {
    if (err?.name === 'ZodError') {
      return NextResponse.json(
        {
          error: 'Validation failed.',
          issues: err.issues,
        },
        { status: 422 }
      );
    }
    return NextResponse.json(
      { error: err?.message || 'Failed to execute CMS mutation.' },
      { status: 500 }
    );
  }
}
