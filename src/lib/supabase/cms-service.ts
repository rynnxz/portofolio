import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { createInitialSeedDataset } from './seed-data';
import { isSupabaseConfigured } from './client';
import { createSupabaseServerClient, createSupabaseServiceClient } from './server';
import type {
  ContactMessageRecord,
  EducationRecord,
  ExperimentRecord,
  ExperienceRecord,
  MediaAssetRecord,
  PortfolioDataset,
  ProfileRecord,
  ProjectRecord,
  SiteSettingsRecord,
  SkillCategoryRecord,
  SkillRecord,
  SocialLinkRecord,
} from '@/types/cms';

const RUNTIME_STORE_PATH = path.join(process.cwd(), '.cms-runtime-data.json');

type RawStoreData = Omit<PortfolioDataset, 'storageMode' | 'isPreviewMode'>;

function readLocalRuntimeStore(): RawStoreData {
  try {
    if (fs.existsSync(RUNTIME_STORE_PATH)) {
      const raw = fs.readFileSync(RUNTIME_STORE_PATH, 'utf-8');
      return JSON.parse(raw) as RawStoreData;
    }
  } catch {
    // Fallback to initial seed data if file read fails
  }
  const initial = createInitialSeedDataset();
  try {
    fs.writeFileSync(RUNTIME_STORE_PATH, JSON.stringify(initial, null, 2), 'utf-8');
  } catch {
    // Ignore write error on read-only filesystems (e.g. serverless build worker)
  }
  return initial;
}

function writeLocalRuntimeStore(data: RawStoreData): void {
  try {
    fs.writeFileSync(RUNTIME_STORE_PATH, JSON.stringify(data, null, 2), 'utf-8');
  } catch {
    // Ignore on read-only filesystem
  }
}

function filterForPublic(data: RawStoreData, includeUnpublished: boolean): RawStoreData {
  if (includeUnpublished) {
    return {
      ...data,
      projects: [...data.projects].sort((a, b) => a.display_order - b.display_order),
      skillCategories: [...data.skillCategories]
        .sort((a, b) => a.display_order - b.display_order)
        .map((cat) => ({
          ...cat,
          skills: [...cat.skills].sort((a, b) => a.display_order - b.display_order),
        })),
      experiments: [...data.experiments].sort((a, b) => a.display_order - b.display_order),
      experiences: [...data.experiences].sort((a, b) => a.display_order - b.display_order),
      education: [...data.education].sort((a, b) => a.display_order - b.display_order),
      socialLinks: [...data.socialLinks].sort((a, b) => a.display_order - b.display_order),
    };
  }

  return {
    ...data,
    projects: data.projects
      .filter((p) => p.content_status === 'published')
      .sort((a, b) => a.display_order - b.display_order),
    skillCategories: data.skillCategories
      .filter((c) => c.content_status === 'published')
      .sort((a, b) => a.display_order - b.display_order)
      .map((cat) => ({
        ...cat,
        skills: cat.skills
          .filter((s) => s.content_status === 'published')
          .sort((a, b) => a.display_order - b.display_order),
      })),
    experiments: data.experiments
      .filter((e) => e.content_status === 'published')
      .sort((a, b) => a.display_order - b.display_order),
    experiences: data.experiences
      .filter((e) => e.content_status === 'published')
      .sort((a, b) => a.display_order - b.display_order),
    education: data.education
      .filter((e) => e.content_status === 'published' && e.publish_approved)
      .sort((a, b) => a.display_order - b.display_order),
    socialLinks: data.socialLinks
      .filter((s) => s.content_status === 'published')
      .sort((a, b) => a.display_order - b.display_order),
  };
}

export async function getPortfolioDataset(options?: {
  includeUnpublished?: boolean;
}): Promise<PortfolioDataset> {
  const includeUnpublished = Boolean(options?.includeUnpublished);

  if (isSupabaseConfigured()) {
    const client = includeUnpublished
      ? createSupabaseServiceClient() ?? createSupabaseServerClient()
      : createSupabaseServerClient();

    if (client) {
      try {
        const [
          profileRes,
          settingsRes,
          projectsRes,
          categoriesRes,
          skillsRes,
          experimentsRes,
          experiencesRes,
          educationRes,
          socialRes,
          mediaRes,
          messagesRes,
        ] = await Promise.all([
          client.from('profiles').select('*').order('created_at', { ascending: true }).limit(1).maybeSingle(),
          client.from('site_settings').select('*').order('created_at', { ascending: true }).limit(1).maybeSingle(),
          client.from('projects').select('*').order('display_order', { ascending: true }),
          client.from('skill_categories').select('*').order('display_order', { ascending: true }),
          client.from('skills').select('*').order('display_order', { ascending: true }),
          client.from('experiments').select('*').order('display_order', { ascending: true }),
          client.from('experiences').select('*').order('display_order', { ascending: true }),
          client.from('education').select('*').order('display_order', { ascending: true }),
          client.from('social_links').select('*').order('display_order', { ascending: true }),
          client.from('media_assets').select('*').order('created_at', { ascending: false }),
          includeUnpublished
            ? client.from('contact_messages').select('*').order('created_at', { ascending: false })
            : Promise.resolve({ data: [] }),
        ]);

        const fallback = readLocalRuntimeStore();
        if (!profileRes.error && !projectsRes.error && (profileRes.data || projectsRes.data?.length)) {
          const allSkills = (skillsRes.data ?? []) as SkillRecord[];
          const categoriesWithSkills: SkillCategoryRecord[] = (
            categoriesRes.data?.length ? categoriesRes.data : fallback.skillCategories
          ).map((cat: any) => ({
            ...cat,
            skills: allSkills.length
              ? allSkills.filter((s) => s.category_id === cat.id)
              : (cat.skills ?? []),
          }));

          const raw: RawStoreData = {
            profile: (profileRes.data as ProfileRecord) ?? fallback.profile,
            siteSettings: (settingsRes.data as SiteSettingsRecord) ?? fallback.siteSettings,
            projects: (projectsRes.data?.length ? projectsRes.data : fallback.projects) as ProjectRecord[],
            skillCategories: categoriesWithSkills,
            experiments: (experimentsRes.data?.length
              ? experimentsRes.data
              : fallback.experiments) as ExperimentRecord[],
            experiences: (experiencesRes.data ?? fallback.experiences) as ExperienceRecord[],
            education: (educationRes.data?.length ? educationRes.data : fallback.education) as EducationRecord[],
            socialLinks: (socialRes.data?.length ? socialRes.data : fallback.socialLinks) as SocialLinkRecord[],
            mediaAssets: (mediaRes.data?.length ? mediaRes.data : fallback.mediaAssets) as MediaAssetRecord[],
            contactMessages: (messagesRes.data ?? fallback.contactMessages) as ContactMessageRecord[],
          };

          const filtered = filterForPublic(raw, includeUnpublished);
          return {
            ...filtered,
            storageMode: 'supabase',
            isPreviewMode: includeUnpublished,
          };
        }
      } catch {
        // Fallback to local store if database tables are not yet migrated
      }
    }
  }

  const localData = readLocalRuntimeStore();
  const filtered = filterForPublic(localData, includeUnpublished);

  return {
    ...filtered,
    storageMode: 'local_seed',
    isPreviewMode: includeUnpublished,
  };
}

export async function upsertProfileRecord(input: Partial<ProfileRecord>): Promise<ProfileRecord> {
  const now = new Date().toISOString();

  if (isSupabaseConfigured()) {
    const client = createSupabaseServiceClient() ?? createSupabaseServerClient();
    if (client) {
      const existing = await client.from('profiles').select('id').limit(1).maybeSingle();
      const payload = { ...input, updated_at: now };
      if (existing.data?.id) {
        const { data, error } = await client
          .from('profiles')
          .update(payload)
          .eq('id', existing.data.id)
          .select('*')
          .single();
        if (!error && data) return data as ProfileRecord;
      } else {
        const { data, error } = await client.from('profiles').insert(payload).select('*').single();
        if (!error && data) return data as ProfileRecord;
      }
    }
  }

  const store = readLocalRuntimeStore();
  store.profile = {
    ...store.profile,
    ...input,
    updated_at: now,
  };
  writeLocalRuntimeStore(store);
  return store.profile;
}

export async function upsertSiteSettingsRecord(
  input: Partial<SiteSettingsRecord>
): Promise<SiteSettingsRecord> {
  const now = new Date().toISOString();

  if (isSupabaseConfigured()) {
    const client = createSupabaseServiceClient() ?? createSupabaseServerClient();
    if (client) {
      const existing = await client.from('site_settings').select('id').limit(1).maybeSingle();
      const payload = { ...input, updated_at: now };
      if (existing.data?.id) {
        const { data, error } = await client
          .from('site_settings')
          .update(payload)
          .eq('id', existing.data.id)
          .select('*')
          .single();
        if (!error && data) return data as SiteSettingsRecord;
      } else {
        const { data, error } = await client
          .from('site_settings')
          .insert(payload)
          .select('*')
          .single();
        if (!error && data) return data as SiteSettingsRecord;
      }
    }
  }

  const store = readLocalRuntimeStore();
  store.siteSettings = {
    ...store.siteSettings,
    ...input,
    updated_at: now,
  };
  writeLocalRuntimeStore(store);
  return store.siteSettings;
}

export async function saveProjectRecord(
  input: Omit<ProjectRecord, 'id' | 'updated_at'> & { id?: string }
): Promise<ProjectRecord> {
  const now = new Date().toISOString();

  if (isSupabaseConfigured()) {
    const client = createSupabaseServiceClient() ?? createSupabaseServerClient();
    if (client) {
      if (input.id) {
        const { data, error } = await client
          .from('projects')
          .update({ ...input, updated_at: now })
          .eq('id', input.id)
          .select('*')
          .single();
        if (!error && data) return data as ProjectRecord;
      } else {
        const { data, error } = await client
          .from('projects')
          .insert({ ...input, updated_at: now })
          .select('*')
          .single();
        if (!error && data) return data as ProjectRecord;
      }
    }
  }

  const store = readLocalRuntimeStore();
  if (input.id) {
    const idx = store.projects.findIndex((p) => p.id === input.id);
    if (idx !== -1) {
      store.projects[idx] = { ...store.projects[idx], ...input, id: input.id, updated_at: now };
      writeLocalRuntimeStore(store);
      return store.projects[idx];
    }
  }

  const created: ProjectRecord = {
    ...input,
    id: input.id || crypto.randomUUID(),
    updated_at: now,
  };
  store.projects.push(created);
  writeLocalRuntimeStore(store);
  return created;
}

export async function deleteProjectRecord(id: string): Promise<void> {
  if (isSupabaseConfigured()) {
    const client = createSupabaseServiceClient() ?? createSupabaseServerClient();
    if (client) {
      await client.from('projects').delete().eq('id', id);
    }
  }
  const store = readLocalRuntimeStore();
  store.projects = store.projects.filter((p) => p.id !== id);
  writeLocalRuntimeStore(store);
}

export async function saveSkillCategoryRecord(
  input: Omit<SkillCategoryRecord, 'id' | 'updated_at' | 'skills'> & { id?: string }
): Promise<SkillCategoryRecord> {
  const now = new Date().toISOString();

  if (isSupabaseConfigured()) {
    const client = createSupabaseServiceClient() ?? createSupabaseServerClient();
    if (client) {
      if (input.id) {
        const { data, error } = await client
          .from('skill_categories')
          .update({ ...input, updated_at: now })
          .eq('id', input.id)
          .select('*')
          .single();
        if (!error && data) return { ...(data as any), skills: [] };
      } else {
        const { data, error } = await client
          .from('skill_categories')
          .insert({ ...input, updated_at: now })
          .select('*')
          .single();
        if (!error && data) return { ...(data as any), skills: [] };
      }
    }
  }

  const store = readLocalRuntimeStore();
  if (input.id) {
    const idx = store.skillCategories.findIndex((c) => c.id === input.id);
    if (idx !== -1) {
      store.skillCategories[idx] = {
        ...store.skillCategories[idx],
        ...input,
        id: input.id,
        updated_at: now,
      };
      writeLocalRuntimeStore(store);
      return store.skillCategories[idx];
    }
  }

  const created: SkillCategoryRecord = {
    ...input,
    id: input.id || crypto.randomUUID(),
    updated_at: now,
    skills: [],
  };
  store.skillCategories.push(created);
  writeLocalRuntimeStore(store);
  return created;
}

export async function deleteSkillCategoryRecord(id: string): Promise<void> {
  if (isSupabaseConfigured()) {
    const client = createSupabaseServiceClient() ?? createSupabaseServerClient();
    if (client) {
      await client.from('skill_categories').delete().eq('id', id);
    }
  }
  const store = readLocalRuntimeStore();
  store.skillCategories = store.skillCategories.filter((c) => c.id !== id);
  writeLocalRuntimeStore(store);
}

export async function saveSkillRecord(
  input: Omit<SkillRecord, 'id' | 'updated_at'> & { id?: string }
): Promise<SkillRecord> {
  const now = new Date().toISOString();

  if (isSupabaseConfigured()) {
    const client = createSupabaseServiceClient() ?? createSupabaseServerClient();
    if (client) {
      if (input.id) {
        const { data, error } = await client
          .from('skills')
          .update({ ...input, updated_at: now })
          .eq('id', input.id)
          .select('*')
          .single();
        if (!error && data) return data as SkillRecord;
      } else {
        const { data, error } = await client
          .from('skills')
          .insert({ ...input, updated_at: now })
          .select('*')
          .single();
        if (!error && data) return data as SkillRecord;
      }
    }
  }

  const store = readLocalRuntimeStore();
  const targetCategory = store.skillCategories.find((c) => c.id === input.category_id);
  const created: SkillRecord = {
    ...input,
    id: input.id || crypto.randomUUID(),
    updated_at: now,
  };

  if (targetCategory) {
    const existingIndex = targetCategory.skills.findIndex((s) => s.id === created.id);
    if (existingIndex !== -1) {
      targetCategory.skills[existingIndex] = created;
    } else {
      targetCategory.skills.push(created);
    }
    writeLocalRuntimeStore(store);
  }
  return created;
}

export async function deleteSkillRecord(id: string): Promise<void> {
  if (isSupabaseConfigured()) {
    const client = createSupabaseServiceClient() ?? createSupabaseServerClient();
    if (client) {
      await client.from('skills').delete().eq('id', id);
    }
  }
  const store = readLocalRuntimeStore();
  store.skillCategories = store.skillCategories.map((cat) => ({
    ...cat,
    skills: cat.skills.filter((s) => s.id !== id),
  }));
  writeLocalRuntimeStore(store);
}

export async function saveExperimentRecord(
  input: Omit<ExperimentRecord, 'id' | 'updated_at'> & { id?: string }
): Promise<ExperimentRecord> {
  const now = new Date().toISOString();

  if (isSupabaseConfigured()) {
    const client = createSupabaseServiceClient() ?? createSupabaseServerClient();
    if (client) {
      if (input.id) {
        const { data, error } = await client
          .from('experiments')
          .update({ ...input, updated_at: now })
          .eq('id', input.id)
          .select('*')
          .single();
        if (!error && data) return data as ExperimentRecord;
      } else {
        const { data, error } = await client
          .from('experiments')
          .insert({ ...input, updated_at: now })
          .select('*')
          .single();
        if (!error && data) return data as ExperimentRecord;
      }
    }
  }

  const store = readLocalRuntimeStore();
  const record: ExperimentRecord = {
    ...input,
    id: input.id || crypto.randomUUID(),
    updated_at: now,
  };

  const idx = store.experiments.findIndex((e) => e.id === record.id);
  if (idx !== -1) {
    store.experiments[idx] = record;
  } else {
    store.experiments.push(record);
  }
  writeLocalRuntimeStore(store);
  return record;
}

export async function deleteExperimentRecord(id: string): Promise<void> {
  if (isSupabaseConfigured()) {
    const client = createSupabaseServiceClient() ?? createSupabaseServerClient();
    if (client) {
      await client.from('experiments').delete().eq('id', id);
    }
  }
  const store = readLocalRuntimeStore();
  store.experiments = store.experiments.filter((e) => e.id !== id);
  writeLocalRuntimeStore(store);
}

export async function saveExperienceRecord(
  input: Omit<ExperienceRecord, 'id' | 'updated_at'> & { id?: string }
): Promise<ExperienceRecord> {
  const now = new Date().toISOString();

  if (isSupabaseConfigured()) {
    const client = createSupabaseServiceClient() ?? createSupabaseServerClient();
    if (client) {
      if (input.id) {
        const { data, error } = await client
          .from('experiences')
          .update({ ...input, updated_at: now })
          .eq('id', input.id)
          .select('*')
          .single();
        if (!error && data) return data as ExperienceRecord;
      } else {
        const { data, error } = await client
          .from('experiences')
          .insert({ ...input, updated_at: now })
          .select('*')
          .single();
        if (!error && data) return data as ExperienceRecord;
      }
    }
  }

  const store = readLocalRuntimeStore();
  const record: ExperienceRecord = {
    ...input,
    id: input.id || crypto.randomUUID(),
    updated_at: now,
  };

  const idx = store.experiences.findIndex((e) => e.id === record.id);
  if (idx !== -1) {
    store.experiences[idx] = record;
  } else {
    store.experiences.push(record);
  }
  writeLocalRuntimeStore(store);
  return record;
}

export async function deleteExperienceRecord(id: string): Promise<void> {
  if (isSupabaseConfigured()) {
    const client = createSupabaseServiceClient() ?? createSupabaseServerClient();
    if (client) {
      await client.from('experiences').delete().eq('id', id);
    }
  }
  const store = readLocalRuntimeStore();
  store.experiences = store.experiences.filter((e) => e.id !== id);
  writeLocalRuntimeStore(store);
}

export async function saveEducationRecord(
  input: Omit<EducationRecord, 'id' | 'updated_at'> & { id?: string }
): Promise<EducationRecord> {
  const now = new Date().toISOString();

  if (isSupabaseConfigured()) {
    const client = createSupabaseServiceClient() ?? createSupabaseServerClient();
    if (client) {
      if (input.id) {
        const { data, error } = await client
          .from('education')
          .update({ ...input, updated_at: now })
          .eq('id', input.id)
          .select('*')
          .single();
        if (!error && data) return data as EducationRecord;
      } else {
        const { data, error } = await client
          .from('education')
          .insert({ ...input, updated_at: now })
          .select('*')
          .single();
        if (!error && data) return data as EducationRecord;
      }
    }
  }

  const store = readLocalRuntimeStore();
  const record: EducationRecord = {
    ...input,
    id: input.id || crypto.randomUUID(),
    updated_at: now,
  };

  const idx = store.education.findIndex((e) => e.id === record.id);
  if (idx !== -1) {
    store.education[idx] = record;
  } else {
    store.education.push(record);
  }
  writeLocalRuntimeStore(store);
  return record;
}

export async function deleteEducationRecord(id: string): Promise<void> {
  if (isSupabaseConfigured()) {
    const client = createSupabaseServiceClient() ?? createSupabaseServerClient();
    if (client) {
      await client.from('education').delete().eq('id', id);
    }
  }
  const store = readLocalRuntimeStore();
  store.education = store.education.filter((e) => e.id !== id);
  writeLocalRuntimeStore(store);
}

export async function saveSocialLinkRecord(
  input: Omit<SocialLinkRecord, 'id' | 'updated_at'> & { id?: string }
): Promise<SocialLinkRecord> {
  const now = new Date().toISOString();

  if (isSupabaseConfigured()) {
    const client = createSupabaseServiceClient() ?? createSupabaseServerClient();
    if (client) {
      if (input.id) {
        const { data, error } = await client
          .from('social_links')
          .update({ ...input, updated_at: now })
          .eq('id', input.id)
          .select('*')
          .single();
        if (!error && data) return data as SocialLinkRecord;
      } else {
        const { data, error } = await client
          .from('social_links')
          .insert({ ...input, updated_at: now })
          .select('*')
          .single();
        if (!error && data) return data as SocialLinkRecord;
      }
    }
  }

  const store = readLocalRuntimeStore();
  const record: SocialLinkRecord = {
    ...input,
    id: input.id || crypto.randomUUID(),
    updated_at: now,
  };

  const idx = store.socialLinks.findIndex((s) => s.id === record.id);
  if (idx !== -1) {
    store.socialLinks[idx] = record;
  } else {
    store.socialLinks.push(record);
  }
  writeLocalRuntimeStore(store);
  return record;
}

export async function deleteSocialLinkRecord(id: string): Promise<void> {
  if (isSupabaseConfigured()) {
    const client = createSupabaseServiceClient() ?? createSupabaseServerClient();
    if (client) {
      await client.from('social_links').delete().eq('id', id);
    }
  }
  const store = readLocalRuntimeStore();
  store.socialLinks = store.socialLinks.filter((s) => s.id !== id);
  writeLocalRuntimeStore(store);
}

export async function saveMediaAssetRecord(
  input: Omit<MediaAssetRecord, 'id' | 'created_at'>
): Promise<MediaAssetRecord> {
  const now = new Date().toISOString();

  if (isSupabaseConfigured()) {
    const client = createSupabaseServiceClient() ?? createSupabaseServerClient();
    if (client) {
      const { data, error } = await client
        .from('media_assets')
        .insert({ ...input, created_at: now })
        .select('*')
        .single();
      if (!error && data) return data as MediaAssetRecord;
    }
  }

  const store = readLocalRuntimeStore();
  const record: MediaAssetRecord = {
    ...input,
    id: crypto.randomUUID(),
    created_at: now,
  };
  store.mediaAssets.unshift(record);
  writeLocalRuntimeStore(store);
  return record;
}

export async function deleteMediaAssetRecord(id: string): Promise<void> {
  const store = readLocalRuntimeStore();
  const target = store.mediaAssets.find((m) => m.id === id);

  if (isSupabaseConfigured()) {
    const client = createSupabaseServiceClient() ?? createSupabaseServerClient();
    if (client) {
      if (target?.storage_path) {
        await client.storage.from('portfolio-media').remove([target.storage_path]);
      }
      await client.from('media_assets').delete().eq('id', id);
    }
  }

  store.mediaAssets = store.mediaAssets.filter((m) => m.id !== id);
  writeLocalRuntimeStore(store);
}

export async function submitContactMessageRecord(input: {
  sender_name: string;
  sender_email: string;
  subject: string;
  message: string;
}): Promise<ContactMessageRecord> {
  const now = new Date().toISOString();

  if (isSupabaseConfigured()) {
    const client = createSupabaseServiceClient() ?? createSupabaseServerClient();
    if (client) {
      const { data, error } = await client
        .from('contact_messages')
        .insert({
          ...input,
          status: 'unread',
          created_at: now,
        })
        .select('*')
        .single();
      if (!error && data) return data as ContactMessageRecord;
    }
  }

  const store = readLocalRuntimeStore();
  const record: ContactMessageRecord = {
    id: crypto.randomUUID(),
    ...input,
    status: 'unread',
    created_at: now,
  };
  store.contactMessages.unshift(record);
  writeLocalRuntimeStore(store);
  return record;
}
