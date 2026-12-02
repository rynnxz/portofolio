import { z } from 'zod';

export const contentStatusSchema = z.enum(['draft', 'preview', 'published']);

export const projectDevelopmentStatusSchema = z.enum([
  'completed',
  'in_development',
  'research_and_development',
  'concept_or_prototype',
  'brand_or_initiative',
  'content_initiative',
]);

export const profileSchema = z.object({
  id: z.string().optional(),
  display_name: z.string().min(2, 'Display name must be at least 2 characters').max(100),
  display_name_confirmed: z.boolean().default(true),
  professional_title: z.string().min(2, 'Professional title is required').max(140),
  tagline: z.string().min(4, 'Tagline is required').max(220),
  short_bio: z.string().min(10, 'Short biography is required').max(600),
  extended_bio: z.string().max(3000).nullable().optional(),
  location: z.string().max(120).nullable().optional(),
  avatar_url: z.string().max(500).nullable().optional(),
  positioning: z.string().max(500).nullable().optional(),
  personality: z.array(z.string().min(1)).default([]),
  brand_tone: z.array(z.string().min(1)).default([]),
  interests: z.array(z.string().min(1)).default([]),
  proficiency_note: z.string().max(400).nullable().optional(),
  content_status: contentStatusSchema.default('published'),
});

export const navigationItemSchema = z.object({
  label: z.string().min(1).max(40),
  href: z.string().min(1).max(200),
  code: z.string().min(1).max(20),
});

export const siteSettingsSchema = z.object({
  id: z.string().optional(),
  site_name: z.string().min(2).max(100),
  site_tagline: z.string().min(2).max(180),
  creative_thesis: z.string().min(5).max(400),
  hero_headline: z.string().min(2).max(120),
  hero_subheadline: z.string().min(5).max(400),
  hero_cta_primary_label: z.string().min(2).max(50),
  hero_cta_primary_url: z.string().min(1).max(200),
  hero_cta_secondary_label: z.string().min(2).max(50),
  hero_cta_secondary_url: z.string().min(1).max(200),
  enable_power_on_intro: z.boolean().default(true),
  enable_3d_scene: z.boolean().default(true),
  featured_project_slugs: z.array(z.string()).default([]),
  meta_title: z.string().min(2).max(120),
  meta_description: z.string().min(10).max(320),
  og_image_url: z.string().max(500).nullable().optional(),
  favicon_url: z.string().max(500).nullable().optional(),
  canonical_url: z.string().max(500).nullable().optional(),
  navigation_items: z.array(navigationItemSchema).default([]),
  content_status: contentStatusSchema.default('published'),
});

export const projectSchema = z.object({
  id: z.string().optional(),
  slug: z
    .string()
    .min(2, 'Slug is required')
    .max(100)
    .regex(/^[a-z0-9-]+$/, 'Slug must contain only lowercase letters, numbers, and hyphens'),
  name: z.string().min(2, 'Project name is required').max(120),
  status: projectDevelopmentStatusSchema,
  status_label: z.string().min(2, 'Status label is required').max(80),
  categories: z.array(z.string().min(1)).default([]),
  description: z.string().min(10, 'Description must be at least 10 characters').max(1000),
  case_study_body: z.string().max(8000).nullable().optional(),
  role_and_contribution: z.string().max(240).nullable().optional(),
  highlights: z.array(z.string().min(1)).default([]),
  technologies: z.array(z.string().min(1)).default([]),
  public_url: z.string().url('Must be a valid URL').nullable().optional().or(z.literal('')),
  repository_url: z.string().url('Must be a valid URL').nullable().optional().or(z.literal('')),
  cover_image: z.string().max(500).nullable().optional(),
  gallery: z.array(z.string()).default([]),
  publishing_note: z.string().max(500).nullable().optional(),
  is_featured: z.boolean().default(false),
  display_order: z.coerce.number().int().min(0).default(0),
  content_status: contentStatusSchema.default('published'),
});

export const skillCategorySchema = z.object({
  id: z.string().optional(),
  slug: z
    .string()
    .min(2)
    .max(80)
    .regex(/^[a-z0-9-]+$/, 'Slug must be lowercase alphanumeric with hyphens'),
  name: z.string().min(2).max(100),
  code: z.string().min(2).max(24),
  description: z.string().max(400).nullable().optional(),
  mechanical_metaphor: z.string().max(200).nullable().optional(),
  display_order: z.coerce.number().int().min(0).default(0),
  content_status: contentStatusSchema.default('published'),
});

export const skillSchema = z.object({
  id: z.string().optional(),
  category_id: z.string().min(1, 'Category is required'),
  name: z.string().min(1, 'Technology name is required').max(100),
  description: z.string().max(400).nullable().optional(),
  exposure_context: z.string().max(300).nullable().optional(),
  display_order: z.coerce.number().int().min(0).default(0),
  content_status: contentStatusSchema.default('published'),
});

export const experimentSchema = z.object({
  id: z.string().optional(),
  slug: z
    .string()
    .min(2)
    .max(100)
    .regex(/^[a-z0-9-]+$/, 'Slug must be lowercase alphanumeric with hyphens'),
  title: z.string().min(2).max(140),
  domain: z.string().min(2).max(100),
  summary: z.string().min(10).max(800),
  technical_notes: z.string().max(2000).nullable().optional(),
  technologies: z.array(z.string().min(1)).default([]),
  status_label: z.string().min(2).max(80).default('Active Exploration'),
  external_url: z.string().url().nullable().optional().or(z.literal('')),
  repository_url: z.string().url().nullable().optional().or(z.literal('')),
  display_order: z.coerce.number().int().min(0).default(0),
  content_status: contentStatusSchema.default('published'),
});

export const experienceSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(2).max(140),
  organization: z.string().min(2).max(140),
  entry_type: z.enum(['work', 'organization', 'milestone', 'research']).default('milestone'),
  location: z.string().max(120).nullable().optional(),
  start_date: z.string().max(50).nullable().optional(),
  end_date: z.string().max(50).nullable().optional(),
  is_current: z.boolean().default(false),
  description: z.string().min(5).max(1200),
  highlights: z.array(z.string().min(1)).default([]),
  display_order: z.coerce.number().int().min(0).default(0),
  content_status: contentStatusSchema.default('draft'),
});

export const educationSchema = z.object({
  id: z.string().optional(),
  institution: z.string().min(2).max(160),
  program: z.string().min(2).max(160),
  degree_or_level: z.string().max(120).nullable().optional(),
  current_semester: z.coerce.number().int().min(1).max(16).nullable().optional(),
  status: z.string().min(2).max(80).default('Student'),
  location: z.string().max(120).nullable().optional(),
  start_year: z.string().max(20).nullable().optional(),
  end_year: z.string().max(20).nullable().optional(),
  description: z.string().max(1000).nullable().optional(),
  publish_approved: z.boolean().default(true),
  display_order: z.coerce.number().int().min(0).default(0),
  content_status: contentStatusSchema.default('published'),
});

export const socialLinkSchema = z.object({
  id: z.string().optional(),
  platform: z.string().min(2).max(50),
  label: z.string().min(2).max(80),
  handle: z.string().max(100).nullable().optional(),
  url: z.string().min(4, 'Valid URL or mailto link is required').max(400),
  is_primary: z.boolean().default(false),
  display_order: z.coerce.number().int().min(0).default(0),
  content_status: contentStatusSchema.default('published'),
});

export const contactMessageSchema = z.object({
  sender_name: z.string().min(2, 'Please enter your name (at least 2 characters)').max(100),
  sender_email: z.string().email('Please enter a valid email address').max(160),
  subject: z.string().min(3, 'Subject must be at least 3 characters').max(160),
  message: z.string().min(10, 'Message must be at least 10 characters').max(3000),
});

export const mediaUploadMetadataSchema = z.object({
  alt_text: z.string().min(2, 'Alt text is required for accessibility').max(220),
});
