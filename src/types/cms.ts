export type ContentStatus = 'draft' | 'preview' | 'published';

export type ProjectDevelopmentStatus =
  | 'completed'
  | 'in_development'
  | 'research_and_development'
  | 'concept_or_prototype'
  | 'brand_or_initiative'
  | 'content_initiative';

export interface NavigationItem {
  label: string;
  href: string;
  code: string;
}

export interface ProfileRecord {
  id: string;
  display_name: string;
  display_name_confirmed: boolean;
  professional_title: string;
  tagline: string;
  short_bio: string;
  extended_bio: string | null;
  location: string | null;
  avatar_url: string | null;
  positioning: string | null;
  personality: string[];
  brand_tone: string[];
  interests: string[];
  proficiency_note: string | null;
  content_status: ContentStatus;
  updated_at: string;
}

export interface SiteSettingsRecord {
  id: string;
  site_name: string;
  site_tagline: string;
  creative_thesis: string;
  hero_headline: string;
  hero_subheadline: string;
  hero_cta_primary_label: string;
  hero_cta_primary_url: string;
  hero_cta_secondary_label: string;
  hero_cta_secondary_url: string;
  enable_power_on_intro: boolean;
  enable_3d_scene: boolean;
  featured_project_slugs: string[];
  meta_title: string;
  meta_description: string;
  og_image_url: string | null;
  favicon_url: string | null;
  canonical_url: string | null;
  navigation_items: NavigationItem[];
  content_status: ContentStatus;
  updated_at: string;
}

export interface ProjectRecord {
  id: string;
  slug: string;
  name: string;
  status: ProjectDevelopmentStatus;
  status_label: string;
  categories: string[];
  description: string;
  case_study_body: string | null;
  role_and_contribution: string | null;
  highlights: string[];
  technologies: string[];
  public_url: string | null;
  repository_url: string | null;
  cover_image: string | null;
  gallery: string[];
  publishing_note: string | null;
  is_featured: boolean;
  display_order: number;
  content_status: ContentStatus;
  updated_at: string;
}

export interface SkillRecord {
  id: string;
  category_id: string;
  name: string;
  description: string | null;
  exposure_context: string | null;
  display_order: number;
  content_status: ContentStatus;
  updated_at: string;
}

export interface SkillCategoryRecord {
  id: string;
  slug: string;
  name: string;
  code: string;
  description: string | null;
  mechanical_metaphor: string | null;
  display_order: number;
  content_status: ContentStatus;
  updated_at: string;
  skills: SkillRecord[];
}

export interface ExperimentRecord {
  id: string;
  slug: string;
  title: string;
  domain: string;
  summary: string;
  technical_notes: string | null;
  technologies: string[];
  status_label: string;
  external_url: string | null;
  repository_url: string | null;
  display_order: number;
  content_status: ContentStatus;
  updated_at: string;
}

export interface ExperienceRecord {
  id: string;
  title: string;
  organization: string;
  entry_type: 'work' | 'organization' | 'milestone' | 'research';
  location: string | null;
  start_date: string | null;
  end_date: string | null;
  is_current: boolean;
  description: string;
  highlights: string[];
  display_order: number;
  content_status: ContentStatus;
  updated_at: string;
}

export interface EducationRecord {
  id: string;
  institution: string;
  program: string;
  degree_or_level: string | null;
  current_semester: number | null;
  status: string;
  location: string | null;
  start_year: string | null;
  end_year: string | null;
  description: string | null;
  publish_approved: boolean;
  display_order: number;
  content_status: ContentStatus;
  updated_at: string;
}

export interface SocialLinkRecord {
  id: string;
  platform: string;
  label: string;
  handle: string | null;
  url: string;
  is_primary: boolean;
  display_order: number;
  content_status: ContentStatus;
  updated_at: string;
}

export interface MediaAssetRecord {
  id: string;
  file_name: string;
  storage_path: string;
  public_url: string;
  mime_type: string;
  size_bytes: number;
  alt_text: string;
  width: number | null;
  height: number | null;
  created_at: string;
}

export interface ContactMessageRecord {
  id: string;
  sender_name: string;
  sender_email: string;
  subject: string;
  message: string;
  status: 'unread' | 'read' | 'archived';
  created_at: string;
}

export interface PortfolioDataset {
  profile: ProfileRecord;
  siteSettings: SiteSettingsRecord;
  projects: ProjectRecord[];
  skillCategories: SkillCategoryRecord[];
  experiments: ExperimentRecord[];
  experiences: ExperienceRecord[];
  education: EducationRecord[];
  socialLinks: SocialLinkRecord[];
  mediaAssets: MediaAssetRecord[];
  contactMessages: ContactMessageRecord[];
  storageMode: 'supabase' | 'local_seed';
  isPreviewMode: boolean;
}
