-- Migration: 20261102000002_rls_and_storage.sql
-- Purpose: Row Level Security (RLS) policies and Supabase Storage bucket policies

-- Enable RLS on all tables
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.skill_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.experiments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.experiences ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.education ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.social_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media_assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

-- Admin Users Policies: Only authorized admins can view or manage the allowlist
CREATE POLICY "Admins can view admin_users"
  ON public.admin_users FOR SELECT
  USING (public.is_authorized_admin());

CREATE POLICY "Admins can manage admin_users"
  ON public.admin_users FOR ALL
  USING (public.is_authorized_admin())
  WITH CHECK (public.is_authorized_admin());

-- Public Read Policies (Anonymous users can ONLY read rows where content_status = 'published')
CREATE POLICY "Public can read published profiles"
  ON public.profiles FOR SELECT
  USING (content_status = 'published' OR public.is_authorized_admin());

CREATE POLICY "Public can read published site_settings"
  ON public.site_settings FOR SELECT
  USING (content_status = 'published' OR public.is_authorized_admin());

CREATE POLICY "Public can read published projects"
  ON public.projects FOR SELECT
  USING (content_status = 'published' OR public.is_authorized_admin());

CREATE POLICY "Public can read published skill_categories"
  ON public.skill_categories FOR SELECT
  USING (content_status = 'published' OR public.is_authorized_admin());

CREATE POLICY "Public can read published skills"
  ON public.skills FOR SELECT
  USING (content_status = 'published' OR public.is_authorized_admin());

CREATE POLICY "Public can read published experiments"
  ON public.experiments FOR SELECT
  USING (content_status = 'published' OR public.is_authorized_admin());

CREATE POLICY "Public can read published experiences"
  ON public.experiences FOR SELECT
  USING (content_status = 'published' OR public.is_authorized_admin());

CREATE POLICY "Public can read approved and published education"
  ON public.education FOR SELECT
  USING ((content_status = 'published' AND publish_approved = true) OR public.is_authorized_admin());

CREATE POLICY "Public can read published social_links"
  ON public.social_links FOR SELECT
  USING (content_status = 'published' OR public.is_authorized_admin());

CREATE POLICY "Public can read media_assets"
  ON public.media_assets FOR SELECT
  USING (true);

-- Administrator Write Policies (Only authorized administrators can insert, update, delete)
CREATE POLICY "Admins can mutate profiles"
  ON public.profiles FOR ALL
  USING (public.is_authorized_admin())
  WITH CHECK (public.is_authorized_admin());

CREATE POLICY "Admins can mutate site_settings"
  ON public.site_settings FOR ALL
  USING (public.is_authorized_admin())
  WITH CHECK (public.is_authorized_admin());

CREATE POLICY "Admins can mutate projects"
  ON public.projects FOR ALL
  USING (public.is_authorized_admin())
  WITH CHECK (public.is_authorized_admin());

CREATE POLICY "Admins can mutate skill_categories"
  ON public.skill_categories FOR ALL
  USING (public.is_authorized_admin())
  WITH CHECK (public.is_authorized_admin());

CREATE POLICY "Admins can mutate skills"
  ON public.skills FOR ALL
  USING (public.is_authorized_admin())
  WITH CHECK (public.is_authorized_admin());

CREATE POLICY "Admins can mutate experiments"
  ON public.experiments FOR ALL
  USING (public.is_authorized_admin())
  WITH CHECK (public.is_authorized_admin());

CREATE POLICY "Admins can mutate experiences"
  ON public.experiences FOR ALL
  USING (public.is_authorized_admin())
  WITH CHECK (public.is_authorized_admin());

CREATE POLICY "Admins can mutate education"
  ON public.education FOR ALL
  USING (public.is_authorized_admin())
  WITH CHECK (public.is_authorized_admin());

CREATE POLICY "Admins can mutate social_links"
  ON public.social_links FOR ALL
  USING (public.is_authorized_admin())
  WITH CHECK (public.is_authorized_admin());

CREATE POLICY "Admins can mutate media_assets"
  ON public.media_assets FOR ALL
  USING (public.is_authorized_admin())
  WITH CHECK (public.is_authorized_admin());

-- Contact Messages Policies: Public can insert validated messages; only admins can read/update/delete
CREATE POLICY "Public can submit contact_messages"
  ON public.contact_messages FOR INSERT
  WITH CHECK (char_length(sender_name) >= 2 AND char_length(message) >= 10);

CREATE POLICY "Admins can manage contact_messages"
  ON public.contact_messages FOR ALL
  USING (public.is_authorized_admin())
  WITH CHECK (public.is_authorized_admin());

-- Supabase Storage Bucket & Policies for 'portfolio-media'
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'portfolio-media',
  'portfolio-media',
  true,
  5242880, -- 5MB limit
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/svg+xml']
)
ON CONFLICT (id) DO UPDATE
SET public = EXCLUDED.public,
    file_size_limit = EXCLUDED.file_size_limit,
    allowed_mime_types = EXCLUDED.allowed_mime_types;

CREATE POLICY "Public can view portfolio-media objects"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'portfolio-media');

CREATE POLICY "Admins can upload portfolio-media objects"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'portfolio-media' AND public.is_authorized_admin());

CREATE POLICY "Admins can update portfolio-media objects"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'portfolio-media' AND public.is_authorized_admin())
  WITH CHECK (bucket_id = 'portfolio-media' AND public.is_authorized_admin());

CREATE POLICY "Admins can delete portfolio-media objects"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'portfolio-media' AND public.is_authorized_admin());
