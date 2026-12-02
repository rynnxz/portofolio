-- Migration: 20261102000001_initial_schema.sql
-- Purpose: Core schema for The Mechanical Mind portfolio and CMS

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Content workflow status enum check helper: 'draft', 'preview', 'published'

-- 1. Administrator Allowlist Table
CREATE TABLE IF NOT EXISTS public.admin_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL UNIQUE,
  role TEXT NOT NULL DEFAULT 'admin' CHECK (role IN ('admin', 'super_admin')),
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Helper function to check if the current authenticated user is an authorized administrator
CREATE OR REPLACE FUNCTION public.is_authorized_admin()
RETURNS BOOLEAN
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
STABLE
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.admin_users a
    WHERE a.is_active = true
      AND (
        a.user_id = auth.uid()
        OR lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', ''))
      )
  )
  OR coalesce((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin', false);
$$;

-- 2. Profiles Table
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  display_name TEXT NOT NULL,
  display_name_confirmed BOOLEAN NOT NULL DEFAULT false,
  professional_title TEXT NOT NULL,
  tagline TEXT NOT NULL,
  short_bio TEXT NOT NULL,
  extended_bio TEXT,
  location TEXT,
  avatar_url TEXT,
  positioning TEXT,
  personality TEXT[] NOT NULL DEFAULT '{}',
  brand_tone TEXT[] NOT NULL DEFAULT '{}',
  interests TEXT[] NOT NULL DEFAULT '{}',
  proficiency_note TEXT,
  content_status TEXT NOT NULL DEFAULT 'published' CHECK (content_status IN ('draft', 'preview', 'published')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 3. Site Settings (Homepage + SEO + Navigation + Visual Guardrails)
CREATE TABLE IF NOT EXISTS public.site_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  site_name TEXT NOT NULL DEFAULT 'The Mechanical Mind',
  site_tagline TEXT NOT NULL DEFAULT 'Everything has a mechanism.',
  creative_thesis TEXT NOT NULL DEFAULT 'A premium mechanical instrument transformed into a personal developer portfolio.',
  hero_headline TEXT NOT NULL,
  hero_subheadline TEXT NOT NULL,
  hero_cta_primary_label TEXT NOT NULL DEFAULT 'Inspect Inventions',
  hero_cta_primary_url TEXT NOT NULL DEFAULT '#inventions',
  hero_cta_secondary_label TEXT NOT NULL DEFAULT 'Examine Mechanism',
  hero_cta_secondary_url TEXT NOT NULL DEFAULT '#mechanism',
  enable_power_on_intro BOOLEAN NOT NULL DEFAULT true,
  enable_3d_scene BOOLEAN NOT NULL DEFAULT true,
  featured_project_slugs TEXT[] NOT NULL DEFAULT '{}',
  meta_title TEXT NOT NULL DEFAULT 'Akbar Riansyah | The Mechanical Mind',
  meta_description TEXT NOT NULL DEFAULT 'Developer & Creative Technology Explorer. Building, exploring, and experimenting with software, AI, IoT, and creative technology.',
  og_image_url TEXT,
  favicon_url TEXT,
  canonical_url TEXT,
  navigation_items JSONB NOT NULL DEFAULT '[]'::jsonb,
  content_status TEXT NOT NULL DEFAULT 'published' CHECK (content_status IN ('draft', 'preview', 'published')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 4. Projects Table
CREATE TABLE IF NOT EXISTS public.projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('completed', 'in_development', 'research_and_development', 'concept_or_prototype', 'brand_or_initiative', 'content_initiative')),
  status_label TEXT NOT NULL,
  categories TEXT[] NOT NULL DEFAULT '{}',
  description TEXT NOT NULL,
  case_study_body TEXT,
  role_and_contribution TEXT,
  highlights TEXT[] NOT NULL DEFAULT '{}',
  technologies TEXT[] NOT NULL DEFAULT '{}',
  public_url TEXT,
  repository_url TEXT,
  cover_image TEXT,
  gallery TEXT[] NOT NULL DEFAULT '{}',
  publishing_note TEXT,
  is_featured BOOLEAN NOT NULL DEFAULT false,
  display_order INTEGER NOT NULL DEFAULT 0,
  content_status TEXT NOT NULL DEFAULT 'published' CHECK (content_status IN ('draft', 'preview', 'published')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_projects_slug ON public.projects(slug);
CREATE INDEX IF NOT EXISTS idx_projects_status_order ON public.projects(content_status, display_order ASC);

-- 5. Skill Categories Table
CREATE TABLE IF NOT EXISTS public.skill_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  code TEXT NOT NULL,
  description TEXT,
  mechanical_metaphor TEXT,
  display_order INTEGER NOT NULL DEFAULT 0,
  content_status TEXT NOT NULL DEFAULT 'published' CHECK (content_status IN ('draft', 'preview', 'published')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_skill_categories_order ON public.skill_categories(content_status, display_order ASC);

-- 6. Skills Table (No invented proficiency percentages per profile.json)
CREATE TABLE IF NOT EXISTS public.skills (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id UUID NOT NULL REFERENCES public.skill_categories(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  exposure_context TEXT,
  display_order INTEGER NOT NULL DEFAULT 0,
  content_status TEXT NOT NULL DEFAULT 'published' CHECK (content_status IN ('draft', 'preview', 'published')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(category_id, name)
);

CREATE INDEX IF NOT EXISTS idx_skills_category_order ON public.skills(category_id, display_order ASC);

-- 7. Experiments Table (The Workshop)
CREATE TABLE IF NOT EXISTS public.experiments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  domain TEXT NOT NULL,
  summary TEXT NOT NULL,
  technical_notes TEXT,
  technologies TEXT[] NOT NULL DEFAULT '{}',
  status_label TEXT NOT NULL DEFAULT 'Active Exploration',
  external_url TEXT,
  repository_url TEXT,
  display_order INTEGER NOT NULL DEFAULT 0,
  content_status TEXT NOT NULL DEFAULT 'published' CHECK (content_status IN ('draft', 'preview', 'published')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_experiments_order ON public.experiments(content_status, display_order ASC);

-- 8. Experiences Table (Work, Organizations, Milestones)
CREATE TABLE IF NOT EXISTS public.experiences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  organization TEXT NOT NULL,
  entry_type TEXT NOT NULL DEFAULT 'milestone' CHECK (entry_type IN ('work', 'organization', 'milestone', 'research')),
  location TEXT,
  start_date TEXT,
  end_date TEXT,
  is_current BOOLEAN NOT NULL DEFAULT false,
  description TEXT NOT NULL,
  highlights TEXT[] NOT NULL DEFAULT '{}',
  display_order INTEGER NOT NULL DEFAULT 0,
  content_status TEXT NOT NULL DEFAULT 'draft' CHECK (content_status IN ('draft', 'preview', 'published')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_experiences_order ON public.experiences(content_status, display_order ASC);

-- 9. Education Table
CREATE TABLE IF NOT EXISTS public.education (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  institution TEXT NOT NULL,
  program TEXT NOT NULL,
  degree_or_level TEXT,
  current_semester INTEGER,
  status TEXT NOT NULL DEFAULT 'Student',
  location TEXT,
  start_year TEXT,
  end_year TEXT,
  description TEXT,
  publish_approved BOOLEAN NOT NULL DEFAULT true,
  display_order INTEGER NOT NULL DEFAULT 0,
  content_status TEXT NOT NULL DEFAULT 'published' CHECK (content_status IN ('draft', 'preview', 'published')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_education_order ON public.education(content_status, display_order ASC);

-- 10. Social Links Table
CREATE TABLE IF NOT EXISTS public.social_links (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  platform TEXT NOT NULL,
  label TEXT NOT NULL,
  handle TEXT,
  url TEXT NOT NULL,
  is_primary BOOLEAN NOT NULL DEFAULT false,
  display_order INTEGER NOT NULL DEFAULT 0,
  content_status TEXT NOT NULL DEFAULT 'published' CHECK (content_status IN ('draft', 'preview', 'published')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_social_links_order ON public.social_links(content_status, display_order ASC);

-- 11. Media Assets Table (Media Library metadata)
CREATE TABLE IF NOT EXISTS public.media_assets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  file_name TEXT NOT NULL,
  storage_path TEXT NOT NULL UNIQUE,
  public_url TEXT NOT NULL,
  mime_type TEXT NOT NULL,
  size_bytes INTEGER NOT NULL,
  alt_text TEXT NOT NULL DEFAULT '',
  width INTEGER,
  height INTEGER,
  uploaded_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 12. Contact Transmissions Table (For secure contact form delivery)
CREATE TABLE IF NOT EXISTS public.contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_name TEXT NOT NULL,
  sender_email TEXT NOT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'unread' CHECK (status IN ('unread', 'read', 'archived')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Automatic updated_at trigger
CREATE OR REPLACE FUNCTION public.touch_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

DO $$
DECLARE
  tbl TEXT;
BEGIN
  FOREACH tbl IN ARRAY ARRAY[
    'admin_users',
    'profiles',
    'site_settings',
    'projects',
    'skill_categories',
    'skills',
    'experiments',
    'experiences',
    'education',
    'social_links'
  ]
  LOOP
    EXECUTE format('DROP TRIGGER IF EXISTS trg_%I_updated_at ON public.%I;', tbl, tbl);
    EXECUTE format(
      'CREATE TRIGGER trg_%I_updated_at BEFORE UPDATE ON public.%I FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();',
      tbl,
      tbl
    );
  END LOOP;
END;
$$;
