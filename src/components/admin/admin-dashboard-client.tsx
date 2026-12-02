'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { MechanicalPlate } from '@/components/ui/mechanical-plate';
import { formatBytes, parseCommaList, slugify } from '@/lib/utils';
import type {
  ContentStatus,
  ExperimentRecord,
  ExperienceRecord,
  PortfolioDataset,
  ProjectDevelopmentStatus,
  ProjectRecord,
  SkillCategoryRecord,
  SkillRecord,
  SocialLinkRecord,
} from '@/types/cms';

type AdminModuleId =
  | 'overview'
  | 'profile'
  | 'homepage'
  | 'projects'
  | 'skills'
  | 'experiments'
  | 'journey'
  | 'media'
  | 'social'
  | 'seo';

interface AdminDashboardClientProps {
  initialDataset: PortfolioDataset;
  adminEmail: string;
  authMode: 'supabase' | 'local_calibration';
  initialPreviewMode: boolean;
}

const MODULES: Array<{ id: AdminModuleId; code: string; label: string }> = [
  { id: 'overview', code: 'MOD-01', label: 'Overview & Telemetry' },
  { id: 'profile', code: 'MOD-02', label: 'Profile Management' },
  { id: 'homepage', code: 'MOD-03', label: 'Homepage Management' },
  { id: 'projects', code: 'MOD-04', label: 'Project Management' },
  { id: 'skills', code: 'MOD-05', label: 'Skills Management' },
  { id: 'experiments', code: 'MOD-06', label: 'Experiments (Workshop)' },
  { id: 'journey', code: 'MOD-07', label: 'Experience & Education' },
  { id: 'media', code: 'MOD-08', label: 'Media Library' },
  { id: 'social', code: 'MOD-09', label: 'Social Links' },
  { id: 'seo', code: 'MOD-10', label: 'SEO Settings' },
];

export function AdminDashboardClient({
  initialDataset,
  adminEmail,
  authMode,
  initialPreviewMode,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [dataset, setDataset] = useState<PortfolioDataset>(initialDataset);
  const [activeModule, setActiveModule] = useState<AdminModuleId>('overview');
  const [previewMode, setPreviewMode] = useState(initialPreviewMode);
  const [busy, setBusy] = useState(false);
  const [statusBanner, setStatusBanner] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  // Profile form state
  const [profileForm, setProfileForm] = useState({
    display_name: dataset.profile.display_name,
    professional_title: dataset.profile.professional_title,
    tagline: dataset.profile.tagline,
    short_bio: dataset.profile.short_bio,
    extended_bio: dataset.profile.extended_bio || '',
    location: dataset.profile.location || '',
    avatar_url: dataset.profile.avatar_url || '',
    positioning: dataset.profile.positioning || '',
    interests: dataset.profile.interests.join(', '),
    personality: dataset.profile.personality.join(', '),
    proficiency_note: dataset.profile.proficiency_note || '',
    content_status: dataset.profile.content_status,
  });

  // Homepage & SEO form state
  const [settingsForm, setSettingsForm] = useState({
    site_name: dataset.siteSettings.site_name,
    site_tagline: dataset.siteSettings.site_tagline,
    creative_thesis: dataset.siteSettings.creative_thesis,
    hero_headline: dataset.siteSettings.hero_headline,
    hero_subheadline: dataset.siteSettings.hero_subheadline,
    hero_cta_primary_label: dataset.siteSettings.hero_cta_primary_label,
    hero_cta_primary_url: dataset.siteSettings.hero_cta_primary_url,
    hero_cta_secondary_label: dataset.siteSettings.hero_cta_secondary_label,
    hero_cta_secondary_url: dataset.siteSettings.hero_cta_secondary_url,
    enable_power_on_intro: dataset.siteSettings.enable_power_on_intro,
    enable_3d_scene: dataset.siteSettings.enable_3d_scene,
    featured_project_slugs: dataset.siteSettings.featured_project_slugs.join(', '),
    meta_title: dataset.siteSettings.meta_title,
    meta_description: dataset.siteSettings.meta_description,
    og_image_url: dataset.siteSettings.og_image_url || '',
    favicon_url: dataset.siteSettings.favicon_url || '/favicon.svg',
    canonical_url: dataset.siteSettings.canonical_url || '',
    content_status: dataset.siteSettings.content_status,
  });

  // Project editor state
  const emptyProjectForm = {
    id: '',
    name: '',
    slug: '',
    status: 'in_development' as ProjectDevelopmentStatus,
    status_label: 'In Development',
    categories: '',
    description: '',
    case_study_body: '',
    role_and_contribution: '',
    highlights: '',
    technologies: '',
    public_url: '',
    repository_url: '',
    cover_image: '/images/projects/akura-schematic.svg',
    gallery: '',
    publishing_note: '',
    is_featured: false,
    display_order: dataset.projects.length + 1,
    content_status: 'draft' as ContentStatus,
  };
  const [projectForm, setProjectForm] = useState(emptyProjectForm);

  // Skill Category & Skill editor state
  const [categoryForm, setCategoryForm] = useState({
    id: '',
    name: '',
    slug: '',
    code: `SYS-0${dataset.skillCategories.length + 1}`,
    description: '',
    mechanical_metaphor: '',
    display_order: dataset.skillCategories.length + 1,
    content_status: 'published' as ContentStatus,
  });

  const [skillForm, setSkillForm] = useState({
    id: '',
    category_id: dataset.skillCategories[0]?.id || '',
    name: '',
    description: '',
    exposure_context: '',
    display_order: 1,
    content_status: 'published' as ContentStatus,
  });

  // Experiment editor state
  const [experimentForm, setExperimentForm] = useState({
    id: '',
    title: '',
    slug: '',
    domain: 'Creative Technology',
    summary: '',
    technical_notes: '',
    technologies: '',
    status_label: 'Active Exploration',
    external_url: '',
    repository_url: '',
    display_order: dataset.experiments.length + 1,
    content_status: 'draft' as ContentStatus,
  });

  // Education & Experience editor state
  const [educationForm, setEducationForm] = useState({
    id: dataset.education[0]?.id || '',
    institution: dataset.education[0]?.institution || 'Politeknik Wilmar Bisnis Indonesia',
    program:
      dataset.education[0]?.program || 'Teknologi Rekayasa Perangkat Lunak (TRPL)',
    degree_or_level:
      dataset.education[0]?.degree_or_level ||
      'Applied Bachelor / Vocational Software Engineering',
    current_semester: dataset.education[0]?.current_semester || 3,
    status: dataset.education[0]?.status || 'Student',
    location: dataset.education[0]?.location || 'Indonesia',
    description: dataset.education[0]?.description || '',
    publish_approved: dataset.education[0]?.publish_approved ?? true,
    display_order: 1,
    content_status: (dataset.education[0]?.content_status || 'published') as ContentStatus,
  });

  const [experienceForm, setExperienceForm] = useState({
    id: '',
    title: '',
    organization: '',
    entry_type: 'milestone' as 'work' | 'organization' | 'milestone' | 'research',
    location: 'Indonesia',
    start_date: '',
    end_date: '',
    is_current: false,
    description: '',
    highlights: '',
    display_order: dataset.experiences.length + 1,
    content_status: 'draft' as ContentStatus,
  });

  // Social Link editor state
  const [socialForm, setSocialForm] = useState({
    id: '',
    platform: 'github',
    label: '',
    handle: '',
    url: '',
    is_primary: true,
    display_order: dataset.socialLinks.length + 1,
    content_status: 'published' as ContentStatus,
  });

  // Media upload state
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [uploadAltText, setUploadAltText] = useState('');

  const notify = (type: 'success' | 'error', text: string) => {
    setStatusBanner({ type, text });
  };

  async function mutateCms(
    entity: string,
    payload: Record<string, any>,
    operation: 'save' | 'delete' = 'save',
    successMessage = 'Record saved and public cache revalidated.'
  ) {
    setBusy(true);
    setStatusBanner(null);
    try {
      const res = await fetch('/api/cms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ entity, operation, payload }),
      });
      const data = await res.json();
      if (!res.ok) {
        const detail =
          data.issues?.[0]?.message || data.error || 'CMS operation rejected.';
        notify('error', detail);
        return false;
      }
      if (data.dataset) {
        setDataset(data.dataset);
      }
      notify('success', successMessage);
      router.refresh();
      return true;
    } catch {
      notify('error', 'Network error while communicating with /api/cms.');
      return false;
    } finally {
      setBusy(false);
    }
  }

  const handleTogglePreview = async () => {
    const next = !previewMode;
    setBusy(true);
    try {
      const res = await fetch('/api/auth/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'toggle_preview', enabled: next }),
      });
      if (res.ok) {
        setPreviewMode(next);
        notify(
          'success',
          next
            ? 'Public Preview Mode enabled: Unpublished Draft and Preview items are now visible to you on public pages.'
            : 'Public Preview Mode disabled: Public pages now show strictly Published content.'
        );
      }
    } finally {
      setBusy(false);
    }
  };

  const handleSignOut = async () => {
    await fetch('/api/auth/session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'logout' }),
    });
    router.push('/admin/login');
    router.refresh();
  };

  const loadProjectIntoEditor = (project: ProjectRecord) => {
    setProjectForm({
      id: project.id,
      name: project.name,
      slug: project.slug,
      status: project.status,
      status_label: project.status_label,
      categories: project.categories.join(', '),
      description: project.description,
      case_study_body: project.case_study_body || '',
      role_and_contribution: project.role_and_contribution || '',
      highlights: project.highlights.join(', '),
      technologies: project.technologies.join(', '),
      public_url: project.public_url || '',
      repository_url: project.repository_url || '',
      cover_image: project.cover_image || '',
      gallery: project.gallery.join(', '),
      publishing_note: project.publishing_note || '',
      is_featured: project.is_featured,
      display_order: project.display_order,
      content_status: project.content_status,
    });
    setActiveModule('projects');
  };

  const handleQuickProjectStatus = async (
    project: ProjectRecord,
    nextStatus: ContentStatus
  ) => {
    await mutateCms(
      'project',
      {
        ...project,
        content_status: nextStatus,
      },
      'save',
      `Project "${project.name}" moved to ${nextStatus.toUpperCase()} state.`
    );
  };

  const handleReorderProject = async (project: ProjectRecord, direction: -1 | 1) => {
    const nextOrder = Math.max(1, project.display_order + direction);
    await mutateCms(
      'project',
      {
        ...project,
        display_order: nextOrder,
      },
      'save',
      `Updated display order for "${project.name}" to #${nextOrder}.`
    );
  };

  const handleMediaUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadFile) {
      notify('error', 'Select an image file before uploading.');
      return;
    }
    setBusy(true);
    setStatusBanner(null);

    try {
      const formData = new FormData();
      formData.append('file', uploadFile);
      formData.append('alt_text', uploadAltText);

      const res = await fetch('/api/cms/media', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        notify('error', data.error || 'Media upload failed.');
      } else {
        setDataset(data.dataset);
        setUploadFile(null);
        setUploadAltText('');
        notify('success', `Uploaded "${data.asset.file_name}" to Media Library.`);
      }
    } catch {
      notify('error', 'Failed to upload image file.');
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteMedia = async (id: string) => {
    setBusy(true);
    try {
      const res = await fetch(`/api/cms/media?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (!res.ok) {
        notify('error', data.error || 'Could not delete media asset.');
      } else {
        setDataset(data.dataset);
        notify('success', 'Media asset removed from library.');
      }
    } finally {
      setBusy(false);
    }
  };

  // Computed real counts for Overview
  const publishedProjectsCount = dataset.projects.filter(
    (p) => p.content_status === 'published'
  ).length;
  const draftOrPreviewProjectsCount = dataset.projects.filter(
    (p) => p.content_status !== 'published'
  ).length;
  const draftOrPreviewExperimentsCount = dataset.experiments.filter(
    (e) => e.content_status !== 'published'
  ).length;
  const totalSkillsCount = dataset.skillCategories.reduce(
    (acc, cat) => acc + cat.skills.length,
    0
  );

  return (
    <div className="min-h-dvh bg-background text-foreground">
      {/* Top CMS Console Header */}
      <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-surface/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-machined border border-gold bg-gold font-mono text-xs font-bold text-obsidian">
              CMS
            </span>
            <div>
              <h1 className="font-serif text-lg font-bold text-foreground sm:text-xl">
                The Mechanical Mind // Admin Console
              </h1>
              <p className="font-mono text-[11px] text-muted">
                Operator: <span className="text-gold">{adminEmail}</span> | Engine:{' '}
                {authMode === 'supabase' ? 'Supabase Live' : 'Local Calibration Store'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleTogglePreview}
              aria-pressed={previewMode}
              className={`min-h-[44px] rounded-machined border px-3.5 py-2 font-mono text-xs transition ${
                previewMode
                  ? 'border-gold bg-gold font-semibold text-obsidian'
                  : 'border-[var(--border-subtle)] bg-background text-foreground hover:border-gold'
              }`}
            >
              Preview Mode: {previewMode ? 'ON (Showing Drafts)' : 'OFF (Published Only)'}
            </button>

            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center rounded-machined border border-[var(--border-machined)] bg-background px-3.5 py-2 font-mono text-xs text-foreground transition hover:border-gold hover:text-gold"
            >
              View Public Site
            </Link>

            <button
              type="button"
              onClick={handleSignOut}
              className="min-h-[44px] rounded-machined border border-copper bg-copper px-3.5 py-2 font-mono text-xs font-semibold text-ivory transition hover:opacity-90"
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-12">
        {/* Left Module Selector Rail */}
        <aside className="lg:col-span-3">
          <MechanicalPlate
            serialCode="CMS-MODULES // 10"
            label="NAVIGATION"
            variant="elevated"
          >
            <nav aria-label="CMS Dashboard Modules" className="p-2">
              <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2 lg:grid-cols-1">
                {MODULES.map((mod) => {
                  const isActive = activeModule === mod.id;
                  return (
                    <li key={mod.id}>
                      <button
                        type="button"
                        onClick={() => setActiveModule(mod.id)}
                        aria-current={isActive ? 'page' : undefined}
                        className={`flex min-h-[44px] w-full items-center justify-between rounded-machined border px-3 py-2 text-left font-mono text-xs transition ${
                          isActive
                            ? 'border-gold bg-gold font-semibold text-obsidian'
                            : 'border-transparent bg-transparent text-foreground hover:border-[var(--border-subtle)] hover:bg-background'
                        }`}
                      >
                        <span>{mod.label}</span>
                        <span
                          className={
                            isActive ? 'text-obsidian/80' : 'text-[10px] text-gold'
                          }
                        >
                          {mod.code}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </MechanicalPlate>
        </aside>

        {/* Main Active Module Workspace */}
        <main className="space-y-6 lg:col-span-9">
          {statusBanner && (
            <div
              role="status"
              aria-live="polite"
              className={`flex items-center justify-between rounded-machined border px-4 py-3 font-mono text-xs ${
                statusBanner.type === 'success'
                  ? 'border-gold bg-surface text-foreground'
                  : 'border-copper bg-copper text-ivory'
              }`}
            >
              <span>
                <strong className="text-gold">
                  {statusBanner.type === 'success' ? 'CALIBRATION OK: ' : 'FAULT: '}
                </strong>
                {statusBanner.text}
              </span>
              <button
                type="button"
                onClick={() => setStatusBanner(null)}
                className="ml-4 underline"
              >
                Dismiss
              </button>
            </div>
          )}

          {/* MODULE 01: OVERVIEW */}
          {activeModule === 'overview' && (
            <div className="space-y-6">
              <MechanicalPlate
                serialCode="MOD-01 // SYSTEM TELEMETRY"
                label="LIVE COUNTS"
                variant="brass"
              >
                <div className="p-6">
                  <h2 className="font-serif text-3xl font-bold text-foreground">
                    CMS Overview &amp; Publication Status
                  </h2>
                  <p className="mt-1 text-sm text-muted">
                    Real-time state of published inventions, staged drafts, technical subsystems,
                    and incoming dispatches.
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="rounded-machined border border-[var(--border-subtle)] bg-background p-4">
                      <div className="font-mono text-xs text-muted">Published Projects</div>
                      <div className="mt-1 font-serif text-3xl font-bold text-gold">
                        {publishedProjectsCount}
                      </div>
                      <div className="mt-1 font-mono text-[11px] text-muted">
                        Live on public portfolio
                      </div>
                    </div>

                    <div className="rounded-machined border border-[var(--border-subtle)] bg-background p-4">
                      <div className="font-mono text-xs text-muted">
                        Draft / Preview Items
                      </div>
                      <div className="mt-1 font-serif text-3xl font-bold text-foreground">
                        {draftOrPreviewProjectsCount + draftOrPreviewExperimentsCount}
                      </div>
                      <div className="mt-1 font-mono text-[11px] text-muted">
                        Hidden from anonymous visitors
                      </div>
                    </div>

                    <div className="rounded-machined border border-[var(--border-subtle)] bg-background p-4">
                      <div className="font-mono text-xs text-muted">
                        Skills &amp; Subsystems
                      </div>
                      <div className="mt-1 font-serif text-3xl font-bold text-foreground">
                        {totalSkillsCount} / {dataset.skillCategories.length}
                      </div>
                      <div className="mt-1 font-mono text-[11px] text-muted">
                        Technologies across categories
                      </div>
                    </div>

                    <div className="rounded-machined border border-[var(--border-subtle)] bg-background p-4">
                      <div className="font-mono text-xs text-muted">
                        Contact Dispatches
                      </div>
                      <div className="mt-1 font-serif text-3xl font-bold text-gold">
                        {dataset.contactMessages.length}
                      </div>
                      <div className="mt-1 font-mono text-[11px] text-muted">
                        Logged via /api/contact
                      </div>
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="mt-6 flex flex-wrap gap-3 border-t border-[var(--border-subtle)] pt-5">
                    <button
                      type="button"
                      onClick={() => {
                        setProjectForm(emptyProjectForm);
                        setActiveModule('projects');
                      }}
                      className="min-h-[44px] rounded-machined border border-gold bg-gold px-4 py-2 font-mono text-xs font-semibold text-obsidian"
                    >
                      + Create New Project
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveModule('profile')}
                      className="min-h-[44px] rounded-machined border border-[var(--border-subtle)] bg-background px-4 py-2 font-mono text-xs text-foreground hover:border-gold"
                    >
                      Edit Profile &amp; Bio
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveModule('media')}
                      className="min-h-[44px] rounded-machined border border-[var(--border-subtle)] bg-background px-4 py-2 font-mono text-xs text-foreground hover:border-gold"
                    >
                      Open Media Library ({dataset.mediaAssets.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveModule('seo')}
                      className="min-h-[44px] rounded-machined border border-[var(--border-subtle)] bg-background px-4 py-2 font-mono text-xs text-foreground hover:border-gold"
                    >
                      Configure SEO Metadata
                    </button>
                  </div>
                </div>
              </MechanicalPlate>

              {/* Recent Project Records & Quick Workflow Controls */}
              <MechanicalPlate
                serialCode="RECENT-INVENTIONS // WORKFLOW"
                label="DRAFT / PREVIEW / PUBLISHED"
                variant="elevated"
              >
                <div className="p-6">
                  <h3 className="font-serif text-2xl font-bold text-foreground">
                    Invention Publication Matrix
                  </h3>
                  <div className="mt-4 divide-y divide-[var(--border-subtle)]">
                    {dataset.projects.map((proj) => (
                      <div
                        key={proj.id}
                        className="flex flex-col justify-between gap-3 py-3.5 sm:flex-row sm:items-center"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-serif text-lg font-bold text-foreground">
                              {proj.name}
                            </span>
                            <span className="rounded-machined border border-[var(--border-subtle)] bg-background px-2 py-0.5 font-mono text-[10px] uppercase text-gold">
                              {proj.content_status}
                            </span>
                            <span className="font-mono text-xs text-muted">
                              ({proj.status_label})
                            </span>
                          </div>
                          <p className="font-mono text-[11px] text-muted">
                            Updated: {new Date(proj.updated_at).toLocaleString()}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => loadProjectIntoEditor(proj)}
                            className="min-h-[38px] rounded-machined border border-[var(--border-subtle)] bg-background px-3 py-1.5 font-mono text-xs text-foreground hover:border-gold"
                          >
                            Edit
                          </button>
                          {proj.content_status !== 'published' ? (
                            <button
                              type="button"
                              onClick={() => handleQuickProjectStatus(proj, 'published')}
                              className="min-h-[38px] rounded-machined border border-gold bg-gold px-3 py-1.5 font-mono text-xs font-semibold text-obsidian"
                            >
                              Publish
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handleQuickProjectStatus(proj, 'draft')}
                              className="min-h-[38px] rounded-machined border border-copper bg-copper px-3 py-1.5 font-mono text-xs text-ivory"
                            >
                              Unpublish to Draft
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </MechanicalPlate>

              {/* Incoming Contact Transmissions */}
              <MechanicalPlate
                serialCode="DISPATCH-INBOX // CONTACT"
                label={`${dataset.contactMessages.length} MESSAGES`}
              >
                <div className="p-6">
                  <h3 className="font-serif text-2xl font-bold text-foreground">
                    Received Contact Dispatches
                  </h3>
                  {dataset.contactMessages.length === 0 ? (
                    <p className="mt-2 text-sm text-muted">
                      No contact form transmissions have been submitted yet. Submit a test message
                      from the public Contact section to inspect it here.
                    </p>
                  ) : (
                    <div className="mt-4 space-y-3">
                      {dataset.contactMessages.map((msg) => (
                        <div
                          key={msg.id}
                          className="rounded-machined border border-[var(--border-subtle)] bg-background p-4"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                            <span className="font-semibold text-gold">
                              {msg.subject}
                            </span>
                            <span className="text-muted">
                              {new Date(msg.created_at).toLocaleString()}
                            </span>
                          </div>
                          <div className="mt-1 font-mono text-xs text-foreground">
                            From: {msg.sender_name} &lt;{msg.sender_email}&gt;
                          </div>
                          <p className="mt-2 text-sm text-muted">{msg.message}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </MechanicalPlate>
            </div>
          )}

          {/* MODULE 02: PROFILE MANAGEMENT */}
          {activeModule === 'profile' && (
            <MechanicalPlate
              serialCode="MOD-02 // PROFILE SPECIFICATION"
              label="IDENTITY & BIO"
              variant="elevated"
            >
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  await mutateCms('profile', {
                    ...profileForm,
                    interests: parseCommaList(profileForm.interests),
                    personality: parseCommaList(profileForm.personality),
                  });
                }}
                className="space-y-5 p-6"
              >
                <h2 className="font-serif text-3xl font-bold text-foreground">
                  Profile Management
                </h2>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="prof-name"
                      className="block font-mono text-xs uppercase text-foreground"
                    >
                      Display Name *
                    </label>
                    <input
                      id="prof-name"
                      type="text"
                      required
                      value={profileForm.display_name}
                      onChange={(e) =>
                        setProfileForm({ ...profileForm, display_name: e.target.value })
                      }
                      className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3.5 py-2 text-sm text-foreground"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="prof-title"
                      className="block font-mono text-xs uppercase text-foreground"
                    >
                      Professional Title *
                    </label>
                    <input
                      id="prof-title"
                      type="text"
                      required
                      value={profileForm.professional_title}
                      onChange={(e) =>
                        setProfileForm({
                          ...profileForm,
                          professional_title: e.target.value,
                        })
                      }
                      className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3.5 py-2 text-sm text-foreground"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="prof-tagline"
                      className="block font-mono text-xs uppercase text-foreground"
                    >
                      Personal Tagline *
                    </label>
                    <input
                      id="prof-tagline"
                      type="text"
                      required
                      value={profileForm.tagline}
                      onChange={(e) =>
                        setProfileForm({ ...profileForm, tagline: e.target.value })
                      }
                      className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3.5 py-2 text-sm text-foreground"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="prof-location"
                      className="block font-mono text-xs uppercase text-foreground"
                    >
                      Location
                    </label>
                    <input
                      id="prof-location"
                      type="text"
                      value={profileForm.location}
                      onChange={(e) =>
                        setProfileForm({ ...profileForm, location: e.target.value })
                      }
                      className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3.5 py-2 text-sm text-foreground"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="prof-short-bio"
                    className="block font-mono text-xs uppercase text-foreground"
                  >
                    Short Biography *
                  </label>
                  <textarea
                    id="prof-short-bio"
                    rows={3}
                    required
                    value={profileForm.short_bio}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, short_bio: e.target.value })
                    }
                    className="mt-1 w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3.5 py-2 text-sm text-foreground"
                  />
                </div>

                <div>
                  <label
                    htmlFor="prof-ext-bio"
                    className="block font-mono text-xs uppercase text-foreground"
                  >
                    Extended Biography
                  </label>
                  <textarea
                    id="prof-ext-bio"
                    rows={4}
                    value={profileForm.extended_bio}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, extended_bio: e.target.value })
                    }
                    className="mt-1 w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3.5 py-2 text-sm text-foreground"
                  />
                </div>

                <div>
                  <label
                    htmlFor="prof-interests"
                    className="block font-mono text-xs uppercase text-foreground"
                  >
                    Interests (Comma-separated)
                  </label>
                  <input
                    id="prof-interests"
                    type="text"
                    value={profileForm.interests}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, interests: e.target.value })
                    }
                    className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3.5 py-2 text-sm text-foreground"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="prof-avatar"
                      className="block font-mono text-xs uppercase text-foreground"
                    >
                      Profile Image URL
                    </label>
                    <input
                      id="prof-avatar"
                      type="text"
                      value={profileForm.avatar_url}
                      onChange={(e) =>
                        setProfileForm({ ...profileForm, avatar_url: e.target.value })
                      }
                      placeholder="/images/uploads/avatar.webp"
                      className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3.5 py-2 text-sm text-foreground"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="prof-status"
                      className="block font-mono text-xs uppercase text-foreground"
                    >
                      Content State
                    </label>
                    <select
                      id="prof-status"
                      value={profileForm.content_status}
                      onChange={(e) =>
                        setProfileForm({
                          ...profileForm,
                          content_status: e.target.value as ContentStatus,
                        })
                      }
                      className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3.5 py-2 text-sm text-foreground"
                    >
                      <option value="published">Published (Live)</option>
                      <option value="preview">Preview</option>
                      <option value="draft">Draft</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={busy}
                    className="min-h-[44px] rounded-machined border border-gold bg-gold px-6 py-2 font-mono text-xs font-semibold uppercase text-obsidian"
                  >
                    {busy ? 'Saving Profile...' : 'Save & Revalidate Profile'}
                  </button>
                </div>
              </form>
            </MechanicalPlate>
          )}

          {/* MODULE 03: HOMEPAGE MANAGEMENT */}
          {activeModule === 'homepage' && (
            <MechanicalPlate
              serialCode="MOD-03 // HOMEPAGE CALIBRATION"
              label="HERO & CTAS"
              variant="elevated"
            >
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  await mutateCms('site_settings', {
                    ...dataset.siteSettings,
                    ...settingsForm,
                    featured_project_slugs: parseCommaList(
                      settingsForm.featured_project_slugs
                    ),
                  });
                }}
                className="space-y-5 p-6"
              >
                <h2 className="font-serif text-3xl font-bold text-foreground">
                  Homepage &amp; Hero Management
                </h2>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="hp-site-name"
                      className="block font-mono text-xs uppercase text-foreground"
                    >
                      Concept Title *
                    </label>
                    <input
                      id="hp-site-name"
                      type="text"
                      required
                      value={settingsForm.site_name}
                      onChange={(e) =>
                        setSettingsForm({ ...settingsForm, site_name: e.target.value })
                      }
                      className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3.5 py-2 text-sm text-foreground"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="hp-tagline"
                      className="block font-mono text-xs uppercase text-foreground"
                    >
                      Concept Tagline *
                    </label>
                    <input
                      id="hp-tagline"
                      type="text"
                      required
                      value={settingsForm.site_tagline}
                      onChange={(e) =>
                        setSettingsForm({
                          ...settingsForm,
                          site_tagline: e.target.value,
                        })
                      }
                      className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3.5 py-2 text-sm text-foreground"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="hp-headline"
                    className="block font-mono text-xs uppercase text-foreground"
                  >
                    Hero Headline *
                  </label>
                  <input
                    id="hp-headline"
                    type="text"
                    required
                    value={settingsForm.hero_headline}
                    onChange={(e) =>
                      setSettingsForm({
                        ...settingsForm,
                        hero_headline: e.target.value,
                      })
                    }
                    className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3.5 py-2 text-sm text-foreground"
                  />
                </div>

                <div>
                  <label
                    htmlFor="hp-subheadline"
                    className="block font-mono text-xs uppercase text-foreground"
                  >
                    Hero Description *
                  </label>
                  <textarea
                    id="hp-subheadline"
                    rows={3}
                    required
                    value={settingsForm.hero_subheadline}
                    onChange={(e) =>
                      setSettingsForm({
                        ...settingsForm,
                        hero_subheadline: e.target.value,
                      })
                    }
                    className="mt-1 w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3.5 py-2 text-sm text-foreground"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="hp-cta1-label"
                      className="block font-mono text-xs uppercase text-foreground"
                    >
                      Primary CTA Label
                    </label>
                    <input
                      id="hp-cta1-label"
                      type="text"
                      value={settingsForm.hero_cta_primary_label}
                      onChange={(e) =>
                        setSettingsForm({
                          ...settingsForm,
                          hero_cta_primary_label: e.target.value,
                        })
                      }
                      className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3.5 py-2 text-sm text-foreground"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="hp-cta1-url"
                      className="block font-mono text-xs uppercase text-foreground"
                    >
                      Primary CTA Target URL
                    </label>
                    <input
                      id="hp-cta1-url"
                      type="text"
                      value={settingsForm.hero_cta_primary_url}
                      onChange={(e) =>
                        setSettingsForm({
                          ...settingsForm,
                          hero_cta_primary_url: e.target.value,
                        })
                      }
                      className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3.5 py-2 text-sm text-foreground"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="hp-cta2-label"
                      className="block font-mono text-xs uppercase text-foreground"
                    >
                      Secondary CTA Label
                    </label>
                    <input
                      id="hp-cta2-label"
                      type="text"
                      value={settingsForm.hero_cta_secondary_label}
                      onChange={(e) =>
                        setSettingsForm({
                          ...settingsForm,
                          hero_cta_secondary_label: e.target.value,
                        })
                      }
                      className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3.5 py-2 text-sm text-foreground"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="hp-cta2-url"
                      className="block font-mono text-xs uppercase text-foreground"
                    >
                      Secondary CTA Target URL
                    </label>
                    <input
                      id="hp-cta2-url"
                      type="text"
                      value={settingsForm.hero_cta_secondary_url}
                      onChange={(e) =>
                        setSettingsForm({
                          ...settingsForm,
                          hero_cta_secondary_url: e.target.value,
                        })
                      }
                      className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3.5 py-2 text-sm text-foreground"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="hp-featured"
                    className="block font-mono text-xs uppercase text-foreground"
                  >
                    Featured Project Slugs (Comma-separated)
                  </label>
                  <input
                    id="hp-featured"
                    type="text"
                    value={settingsForm.featured_project_slugs}
                    onChange={(e) =>
                      setSettingsForm({
                        ...settingsForm,
                        featured_project_slugs: e.target.value,
                      })
                    }
                    className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3.5 py-2 text-sm text-foreground"
                  />
                </div>

                <div className="flex flex-wrap gap-6 pt-2">
                  <label className="flex items-center gap-2 font-mono text-xs text-foreground">
                    <input
                      type="checkbox"
                      checked={settingsForm.enable_3d_scene}
                      onChange={(e) =>
                        setSettingsForm({
                          ...settingsForm,
                          enable_3d_scene: e.target.checked,
                        })
                      }
                    />
                    <span>Enable 3D Mechanical Assembly Scene</span>
                  </label>

                  <label className="flex items-center gap-2 font-mono text-xs text-foreground">
                    <input
                      type="checkbox"
                      checked={settingsForm.enable_power_on_intro}
                      onChange={(e) =>
                        setSettingsForm({
                          ...settingsForm,
                          enable_power_on_intro: e.target.checked,
                        })
                      }
                    />
                    <span>Display Power-On Calibration Banner</span>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={busy}
                  className="min-h-[44px] rounded-machined border border-gold bg-gold px-6 py-2 font-mono text-xs font-semibold uppercase text-obsidian"
                >
                  {busy ? 'Saving Homepage...' : 'Save Homepage Configuration'}
                </button>
              </form>
            </MechanicalPlate>
          )}

          {/* MODULE 04: PROJECT MANAGEMENT */}
          {activeModule === 'projects' && (
            <div className="space-y-6">
              <MechanicalPlate
                serialCode="MOD-04 // INVENTION EDITOR"
                label={projectForm.id ? 'EDITING EXISTING' : 'CREATING NEW'}
                variant="brass"
              >
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const ok = await mutateCms('project', {
                      id: projectForm.id || undefined,
                      name: projectForm.name,
                      slug: projectForm.slug || slugify(projectForm.name),
                      status: projectForm.status,
                      status_label: projectForm.status_label,
                      categories: parseCommaList(projectForm.categories),
                      description: projectForm.description,
                      case_study_body: projectForm.case_study_body,
                      role_and_contribution: projectForm.role_and_contribution,
                      highlights: parseCommaList(projectForm.highlights),
                      technologies: parseCommaList(projectForm.technologies),
                      public_url: projectForm.public_url,
                      repository_url: projectForm.repository_url,
                      cover_image: projectForm.cover_image,
                      gallery: parseCommaList(projectForm.gallery),
                      publishing_note: projectForm.publishing_note,
                      is_featured: projectForm.is_featured,
                      display_order: Number(projectForm.display_order) || 1,
                      content_status: projectForm.content_status,
                    });
                    if (ok && !projectForm.id) {
                      setProjectForm(emptyProjectForm);
                    }
                  }}
                  className="space-y-4 p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="font-serif text-3xl font-bold text-foreground">
                      {projectForm.id
                        ? `Editing Project: ${projectForm.name}`
                        : 'Create New Invention / Project'}
                    </h2>
                    {projectForm.id && (
                      <button
                        type="button"
                        onClick={() => setProjectForm(emptyProjectForm)}
                        className="min-h-[38px] rounded-machined border border-[var(--border-subtle)] bg-background px-3 py-1 font-mono text-xs text-foreground"
                      >
                        Clear Form / New Project
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="prj-name"
                        className="block font-mono text-xs uppercase text-foreground"
                      >
                        Project Name *
                      </label>
                      <input
                        id="prj-name"
                        type="text"
                        required
                        value={projectForm.name}
                        onChange={(e) =>
                          setProjectForm({
                            ...projectForm,
                            name: e.target.value,
                            slug: projectForm.id
                              ? projectForm.slug
                              : slugify(e.target.value),
                          })
                        }
                        placeholder="AKURA"
                        className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3 py-2 text-sm text-foreground"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="prj-slug"
                        className="block font-mono text-xs uppercase text-foreground"
                      >
                        URL Slug *
                      </label>
                      <input
                        id="prj-slug"
                        type="text"
                        required
                        value={projectForm.slug}
                        onChange={(e) =>
                          setProjectForm({ ...projectForm, slug: e.target.value })
                        }
                        placeholder="akura"
                        className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3 py-2 text-sm text-foreground"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="prj-order"
                        className="block font-mono text-xs uppercase text-foreground"
                      >
                        Display Order
                      </label>
                      <input
                        id="prj-order"
                        type="number"
                        min={1}
                        value={projectForm.display_order}
                        onChange={(e) =>
                          setProjectForm({
                            ...projectForm,
                            display_order: Number(e.target.value),
                          })
                        }
                        className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3 py-2 text-sm text-foreground"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="prj-dev-status"
                        className="block font-mono text-xs uppercase text-foreground"
                      >
                        Development Phase *
                      </label>
                      <select
                        id="prj-dev-status"
                        value={projectForm.status}
                        onChange={(e) => {
                          const val = e.target.value as ProjectDevelopmentStatus;
                          const labelMap: Record<ProjectDevelopmentStatus, string> = {
                            completed: 'Completed',
                            in_development: 'In Development',
                            research_and_development: 'Research & Development',
                            concept_or_prototype: 'Concept / Prototype',
                            brand_or_initiative: 'Brand / Initiative',
                            content_initiative: 'Content Initiative',
                          };
                          setProjectForm({
                            ...projectForm,
                            status: val,
                            status_label: labelMap[val],
                          });
                        }}
                        className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3 py-2 text-sm text-foreground"
                      >
                        <option value="completed">Completed</option>
                        <option value="in_development">In Development</option>
                        <option value="research_and_development">
                          Research &amp; Development
                        </option>
                        <option value="concept_or_prototype">Concept / Prototype</option>
                        <option value="brand_or_initiative">Brand / Initiative</option>
                        <option value="content_initiative">Content Initiative</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="prj-status-label"
                        className="block font-mono text-xs uppercase text-foreground"
                      >
                        Public Status Label *
                      </label>
                      <input
                        id="prj-status-label"
                        type="text"
                        required
                        value={projectForm.status_label}
                        onChange={(e) =>
                          setProjectForm({
                            ...projectForm,
                            status_label: e.target.value,
                          })
                        }
                        className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3 py-2 text-sm text-foreground"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="prj-cms-state"
                        className="block font-mono text-xs uppercase text-foreground"
                      >
                        CMS Workflow State *
                      </label>
                      <select
                        id="prj-cms-state"
                        value={projectForm.content_status}
                        onChange={(e) =>
                          setProjectForm({
                            ...projectForm,
                            content_status: e.target.value as ContentStatus,
                          })
                        }
                        className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3 py-2 text-sm text-foreground"
                      >
                        <option value="draft">Draft (Hidden from public)</option>
                        <option value="preview">Preview (Staged for inspection)</option>
                        <option value="published">Published (Live on portfolio)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="prj-desc"
                      className="block font-mono text-xs uppercase text-foreground"
                    >
                      Summary Description *
                    </label>
                    <textarea
                      id="prj-desc"
                      rows={2}
                      required
                      value={projectForm.description}
                      onChange={(e) =>
                        setProjectForm({ ...projectForm, description: e.target.value })
                      }
                      className="mt-1 w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3 py-2 text-sm text-foreground"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="prj-case"
                      className="block font-mono text-xs uppercase text-foreground"
                    >
                      Detailed Case Study Narrative
                    </label>
                    <textarea
                      id="prj-case"
                      rows={3}
                      value={projectForm.case_study_body}
                      onChange={(e) =>
                        setProjectForm({
                          ...projectForm,
                          case_study_body: e.target.value,
                        })
                      }
                      className="mt-1 w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3 py-2 text-sm text-foreground"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="prj-cats"
                        className="block font-mono text-xs uppercase text-foreground"
                      >
                        Categories (Comma-separated)
                      </label>
                      <input
                        id="prj-cats"
                        type="text"
                        value={projectForm.categories}
                        onChange={(e) =>
                          setProjectForm({ ...projectForm, categories: e.target.value })
                        }
                        placeholder="Flutter, Point of Sale"
                        className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3 py-2 text-sm text-foreground"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="prj-tech"
                        className="block font-mono text-xs uppercase text-foreground"
                      >
                        Technologies (Comma-separated)
                      </label>
                      <input
                        id="prj-tech"
                        type="text"
                        value={projectForm.technologies}
                        onChange={(e) =>
                          setProjectForm({
                            ...projectForm,
                            technologies: e.target.value,
                          })
                        }
                        placeholder="Flutter, Dart, Firebase"
                        className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3 py-2 text-sm text-foreground"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="prj-role"
                        className="block font-mono text-xs uppercase text-foreground"
                      >
                        Role &amp; Contribution
                      </label>
                      <input
                        id="prj-role"
                        type="text"
                        value={projectForm.role_and_contribution}
                        onChange={(e) =>
                          setProjectForm({
                            ...projectForm,
                            role_and_contribution: e.target.value,
                          })
                        }
                        placeholder="Product Concept & Developer"
                        className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3 py-2 text-sm text-foreground"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="prj-highlights"
                      className="block font-mono text-xs uppercase text-foreground"
                    >
                      Key Highlights (Comma-separated)
                    </label>
                    <input
                      id="prj-highlights"
                      type="text"
                      value={projectForm.highlights}
                      onChange={(e) =>
                        setProjectForm({ ...projectForm, highlights: e.target.value })
                      }
                      className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3 py-2 text-sm text-foreground"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="prj-cover"
                        className="block font-mono text-xs uppercase text-foreground"
                      >
                        Cover Image URL
                      </label>
                      <input
                        id="prj-cover"
                        type="text"
                        value={projectForm.cover_image}
                        onChange={(e) =>
                          setProjectForm({ ...projectForm, cover_image: e.target.value })
                        }
                        className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3 py-2 text-sm text-foreground"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="prj-live"
                        className="block font-mono text-xs uppercase text-foreground"
                      >
                        Live Demo URL (Optional)
                      </label>
                      <input
                        id="prj-live"
                        type="url"
                        value={projectForm.public_url}
                        onChange={(e) =>
                          setProjectForm({ ...projectForm, public_url: e.target.value })
                        }
                        placeholder="https://example.com"
                        className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3 py-2 text-sm text-foreground"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="prj-repo"
                        className="block font-mono text-xs uppercase text-foreground"
                      >
                        Repository URL (Optional)
                      </label>
                      <input
                        id="prj-repo"
                        type="url"
                        value={projectForm.repository_url}
                        onChange={(e) =>
                          setProjectForm({
                            ...projectForm,
                            repository_url: e.target.value,
                          })
                        }
                        placeholder="https://github.com/rynnxz/..."
                        className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3 py-2 text-sm text-foreground"
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <label className="flex items-center gap-2 font-mono text-xs text-foreground">
                      <input
                        type="checkbox"
                        checked={projectForm.is_featured}
                        onChange={(e) =>
                          setProjectForm({
                            ...projectForm,
                            is_featured: e.target.checked,
                          })
                        }
                      />
                      <span>Mark as Featured Invention</span>
                    </label>

                    <div className="flex flex-wrap gap-2">
                      <button
                        type="submit"
                        disabled={busy}
                        onClick={() =>
                          setProjectForm((prev) => ({
                            ...prev,
                            content_status: 'draft',
                          }))
                        }
                        className="min-h-[44px] rounded-machined border border-[var(--border-subtle)] bg-background px-4 py-2 font-mono text-xs text-foreground hover:border-gold"
                      >
                        Save as Draft
                      </button>
                      <button
                        type="submit"
                        disabled={busy}
                        onClick={() =>
                          setProjectForm((prev) => ({
                            ...prev,
                            content_status: 'preview',
                          }))
                        }
                        className="min-h-[44px] rounded-machined border border-gold/60 bg-surface px-4 py-2 font-mono text-xs text-gold hover:bg-gold hover:text-obsidian"
                      >
                        Save for Preview
                      </button>
                      <button
                        type="submit"
                        disabled={busy}
                        onClick={() =>
                          setProjectForm((prev) => ({
                            ...prev,
                            content_status: 'published',
                          }))
                        }
                        className="min-h-[44px] rounded-machined border border-gold bg-gold px-5 py-2 font-mono text-xs font-semibold text-obsidian"
                      >
                        Publish Project
                      </button>
                    </div>
                  </div>
                </form>
              </MechanicalPlate>

              {/* Existing Projects Roster */}
              <MechanicalPlate
                serialCode="ROSTER // ALL PROJECTS"
                label={`${dataset.projects.length} RECORDS`}
                variant="elevated"
              >
                <div className="divide-y divide-[var(--border-subtle)] p-6">
                  {dataset.projects.map((proj) => (
                    <div
                      key={proj.id}
                      className="flex flex-col justify-between gap-4 py-4 md:flex-row md:items-center"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-xs text-gold">
                            #{proj.display_order}
                          </span>
                          <span className="font-serif text-xl font-bold text-foreground">
                            {proj.name}
                          </span>
                          <span className="rounded-machined border border-gold/50 bg-background px-2 py-0.5 font-mono text-[10px] uppercase text-gold">
                            {proj.content_status}
                          </span>
                          <span className="font-mono text-xs text-muted">
                            {proj.status_label}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-muted">{proj.description}</p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleReorderProject(proj, -1)}
                          className="min-h-[38px] rounded-machined border border-[var(--border-subtle)] bg-background px-2.5 py-1 font-mono text-xs text-foreground"
                        >
                          Order -
                        </button>
                        <button
                          type="button"
                          onClick={() => handleReorderProject(proj, 1)}
                          className="min-h-[38px] rounded-machined border border-[var(--border-subtle)] bg-background px-2.5 py-1 font-mono text-xs text-foreground"
                        >
                          Order +
                        </button>
                        <button
                          type="button"
                          onClick={() => loadProjectIntoEditor(proj)}
                          className="min-h-[38px] rounded-machined border border-gold bg-background px-3 py-1 font-mono text-xs text-gold"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            mutateCms(
                              'project',
                              { id: proj.id },
                              'delete',
                              `Deleted project "${proj.name}".`
                            )
                          }
                          className="min-h-[38px] rounded-machined border border-copper bg-copper px-3 py-1 font-mono text-xs text-ivory"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </MechanicalPlate>
            </div>
          )}

          {/* MODULE 05: SKILLS MANAGEMENT */}
          {activeModule === 'skills' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {/* Create / Edit Category */}
                <MechanicalPlate
                  serialCode="MOD-05A // SUBSYSTEM CATEGORY"
                  label="CATEGORIES"
                  variant="elevated"
                >
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      const ok = await mutateCms('skill_category', {
                        ...categoryForm,
                        id: categoryForm.id || undefined,
                        slug: categoryForm.slug || slugify(categoryForm.name),
                      });
                      if (ok) {
                        setCategoryForm({
                          id: '',
                          name: '',
                          slug: '',
                          code: `SYS-0${dataset.skillCategories.length + 2}`,
                          description: '',
                          mechanical_metaphor: '',
                          display_order: dataset.skillCategories.length + 2,
                          content_status: 'published',
                        });
                      }
                    }}
                    className="space-y-4 p-6"
                  >
                    <h2 className="font-serif text-2xl font-bold text-foreground">
                      {categoryForm.id ? 'Edit Skill Category' : 'Add Skill Category'}
                    </h2>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label
                          htmlFor="cat-name"
                          className="block font-mono text-xs uppercase text-foreground"
                        >
                          Category Name *
                        </label>
                        <input
                          id="cat-name"
                          type="text"
                          required
                          value={categoryForm.name}
                          onChange={(e) =>
                            setCategoryForm({
                              ...categoryForm,
                              name: e.target.value,
                              slug: slugify(e.target.value),
                            })
                          }
                          className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3 py-2 text-sm text-foreground"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="cat-code"
                          className="block font-mono text-xs uppercase text-foreground"
                        >
                          Subsystem Code *
                        </label>
                        <input
                          id="cat-code"
                          type="text"
                          required
                          value={categoryForm.code}
                          onChange={(e) =>
                            setCategoryForm({ ...categoryForm, code: e.target.value })
                          }
                          className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3 py-2 text-sm text-foreground"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="cat-desc"
                        className="block font-mono text-xs uppercase text-foreground"
                      >
                        Description
                      </label>
                      <input
                        id="cat-desc"
                        type="text"
                        value={categoryForm.description}
                        onChange={(e) =>
                          setCategoryForm({
                            ...categoryForm,
                            description: e.target.value,
                          })
                        }
                        className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3 py-2 text-sm text-foreground"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={busy}
                      className="min-h-[44px] rounded-machined border border-gold bg-gold px-5 py-2 font-mono text-xs font-semibold text-obsidian"
                    >
                      Save Category
                    </button>
                  </form>
                </MechanicalPlate>

                {/* Add / Edit Individual Technology Skill */}
                <MechanicalPlate
                  serialCode="MOD-05B // TECHNOLOGY COMPONENT"
                  label="NO FAKE RATINGS"
                  variant="brass"
                >
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      const ok = await mutateCms('skill', {
                        ...skillForm,
                        id: skillForm.id || undefined,
                      });
                      if (ok) {
                        setSkillForm({
                          ...skillForm,
                          id: '',
                          name: '',
                          description: '',
                          exposure_context: '',
                        });
                      }
                    }}
                    className="space-y-4 p-6"
                  >
                    <h2 className="font-serif text-2xl font-bold text-foreground">
                      {skillForm.id ? 'Edit Technology' : 'Add Technology to Category'}
                    </h2>

                    <div>
                      <label
                        htmlFor="sk-cat"
                        className="block font-mono text-xs uppercase text-foreground"
                      >
                        Target Subsystem Category *
                      </label>
                      <select
                        id="sk-cat"
                        value={skillForm.category_id}
                        onChange={(e) =>
                          setSkillForm({ ...skillForm, category_id: e.target.value })
                        }
                        className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3 py-2 text-sm text-foreground"
                      >
                        {dataset.skillCategories.map((cat) => (
                          <option key={cat.id} value={cat.id}>
                            {cat.code} : {cat.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="sk-name"
                        className="block font-mono text-xs uppercase text-foreground"
                      >
                        Technology Name *
                      </label>
                      <input
                        id="sk-name"
                        type="text"
                        required
                        value={skillForm.name}
                        onChange={(e) =>
                          setSkillForm({ ...skillForm, name: e.target.value })
                        }
                        placeholder="Three.js"
                        className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3 py-2 text-sm text-foreground"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="sk-desc"
                        className="block font-mono text-xs uppercase text-foreground"
                      >
                        Technical Description
                      </label>
                      <input
                        id="sk-desc"
                        type="text"
                        value={skillForm.description}
                        onChange={(e) =>
                          setSkillForm({ ...skillForm, description: e.target.value })
                        }
                        className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3 py-2 text-sm text-foreground"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={busy}
                      className="min-h-[44px] rounded-machined border border-gold bg-gold px-5 py-2 font-mono text-xs font-semibold text-obsidian"
                    >
                      Save Technology
                    </button>
                  </form>
                </MechanicalPlate>
              </div>

              {/* Current Categories & Skills Matrix */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {dataset.skillCategories.map((cat: SkillCategoryRecord) => (
                  <MechanicalPlate
                    key={cat.id}
                    serialCode={`${cat.code} // ${cat.content_status.toUpperCase()}`}
                    label={`${cat.skills.length} SKILLS`}
                  >
                    <div className="p-5">
                      <div className="flex items-center justify-between">
                        <h3 className="font-serif text-xl font-bold text-foreground">
                          {cat.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() =>
                            mutateCms(
                              'skill_category',
                              { id: cat.id },
                              'delete',
                              `Deleted category "${cat.name}".`
                            )
                          }
                          className="font-mono text-xs text-copper hover:underline"
                        >
                          Remove Category
                        </button>
                      </div>

                      <ul className="mt-3 space-y-2">
                        {cat.skills.map((sk: SkillRecord) => (
                          <li
                            key={sk.id}
                            className="flex items-center justify-between rounded-machined border border-[var(--border-subtle)] bg-background px-3 py-2 text-xs"
                          >
                            <div>
                              <span className="font-mono font-semibold text-foreground">
                                {sk.name}
                              </span>
                              {sk.description && (
                                <p className="text-[11px] text-muted">{sk.description}</p>
                              )}
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                mutateCms(
                                  'skill',
                                  { id: sk.id },
                                  'delete',
                                  `Removed skill "${sk.name}".`
                                )
                              }
                              className="ml-2 font-mono text-[11px] text-muted hover:text-foreground"
                            >
                              Delete
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </MechanicalPlate>
                ))}
              </div>
            </div>
          )}

          {/* MODULE 06: EXPERIMENTS MANAGEMENT */}
          {activeModule === 'experiments' && (
            <div className="space-y-6">
              <MechanicalPlate
                serialCode="MOD-06 // WORKSHOP LOGBOOK"
                label="R&D STUDIES"
                variant="elevated"
              >
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const ok = await mutateCms('experiment', {
                      ...experimentForm,
                      id: experimentForm.id || undefined,
                      slug: experimentForm.slug || slugify(experimentForm.title),
                      technologies: parseCommaList(experimentForm.technologies),
                    });
                    if (ok) {
                      setExperimentForm({
                        id: '',
                        title: '',
                        slug: '',
                        domain: 'Creative Technology',
                        summary: '',
                        technical_notes: '',
                        technologies: '',
                        status_label: 'Active Exploration',
                        external_url: '',
                        repository_url: '',
                        display_order: dataset.experiments.length + 1,
                        content_status: 'published',
                      });
                    }
                  }}
                  className="space-y-4 p-6"
                >
                  <h2 className="font-serif text-3xl font-bold text-foreground">
                    Workshop Experiments Management
                  </h2>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="exp-title"
                        className="block font-mono text-xs uppercase text-foreground"
                      >
                        Experiment Title *
                      </label>
                      <input
                        id="exp-title"
                        type="text"
                        required
                        value={experimentForm.title}
                        onChange={(e) =>
                          setExperimentForm({
                            ...experimentForm,
                            title: e.target.value,
                            slug: slugify(e.target.value),
                          })
                        }
                        className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3 py-2 text-sm text-foreground"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="exp-domain"
                        className="block font-mono text-xs uppercase text-foreground"
                      >
                        Domain *
                      </label>
                      <input
                        id="exp-domain"
                        type="text"
                        required
                        value={experimentForm.domain}
                        onChange={(e) =>
                          setExperimentForm({
                            ...experimentForm,
                            domain: e.target.value,
                          })
                        }
                        className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3 py-2 text-sm text-foreground"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="exp-status"
                        className="block font-mono text-xs uppercase text-foreground"
                      >
                        Workflow State
                      </label>
                      <select
                        id="exp-status"
                        value={experimentForm.content_status}
                        onChange={(e) =>
                          setExperimentForm({
                            ...experimentForm,
                            content_status: e.target.value as ContentStatus,
                          })
                        }
                        className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3 py-2 text-sm text-foreground"
                      >
                        <option value="published">Published</option>
                        <option value="preview">Preview</option>
                        <option value="draft">Draft</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="exp-summary"
                      className="block font-mono text-xs uppercase text-foreground"
                    >
                      Summary *
                    </label>
                    <textarea
                      id="exp-summary"
                      rows={2}
                      required
                      value={experimentForm.summary}
                      onChange={(e) =>
                        setExperimentForm({
                          ...experimentForm,
                          summary: e.target.value,
                        })
                      }
                      className="mt-1 w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3 py-2 text-sm text-foreground"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="exp-notes"
                      className="block font-mono text-xs uppercase text-foreground"
                    >
                      Technical Bench Notes
                    </label>
                    <textarea
                      id="exp-notes"
                      rows={2}
                      value={experimentForm.technical_notes}
                      onChange={(e) =>
                        setExperimentForm({
                          ...experimentForm,
                          technical_notes: e.target.value,
                        })
                      }
                      className="mt-1 w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3 py-2 text-sm text-foreground"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="exp-tech"
                      className="block font-mono text-xs uppercase text-foreground"
                    >
                      Technologies (Comma-separated)
                    </label>
                    <input
                      id="exp-tech"
                      type="text"
                      value={experimentForm.technologies}
                      onChange={(e) =>
                        setExperimentForm({
                          ...experimentForm,
                          technologies: e.target.value,
                        })
                      }
                      className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3 py-2 text-sm text-foreground"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={busy}
                    className="min-h-[44px] rounded-machined border border-gold bg-gold px-5 py-2 font-mono text-xs font-semibold text-obsidian"
                  >
                    Save Workshop Experiment
                  </button>
                </form>
              </MechanicalPlate>

              <MechanicalPlate serialCode="WORKSHOP-LIST" label={`${dataset.experiments.length} ITEMS`}>
                <div className="divide-y divide-[var(--border-subtle)] p-6">
                  {dataset.experiments.map((exp: ExperimentRecord) => (
                    <div
                      key={exp.id}
                      className="flex flex-col justify-between gap-3 py-3.5 sm:flex-row sm:items-center"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-serif text-lg font-bold text-foreground">
                            {exp.title}
                          </span>
                          <span className="rounded-machined border border-gold/50 bg-background px-2 py-0.5 font-mono text-[10px] uppercase text-gold">
                            {exp.content_status}
                          </span>
                        </div>
                        <p className="text-xs text-muted">{exp.summary}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setExperimentForm({
                              id: exp.id,
                              title: exp.title,
                              slug: exp.slug,
                              domain: exp.domain,
                              summary: exp.summary,
                              technical_notes: exp.technical_notes || '',
                              technologies: exp.technologies.join(', '),
                              status_label: exp.status_label,
                              external_url: exp.external_url || '',
                              repository_url: exp.repository_url || '',
                              display_order: exp.display_order,
                              content_status: exp.content_status,
                            })
                          }
                          className="min-h-[38px] rounded-machined border border-gold px-3 py-1 font-mono text-xs text-gold"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            mutateCms('experiment', { id: exp.id }, 'delete')
                          }
                          className="min-h-[38px] rounded-machined border border-copper bg-copper px-3 py-1 font-mono text-xs text-ivory"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </MechanicalPlate>
            </div>
          )}

          {/* MODULE 07: EXPERIENCE & EDUCATION */}
          {activeModule === 'journey' && (
            <div className="space-y-6">
              {/* Education Editor */}
              <MechanicalPlate
                serialCode="MOD-07A // ACADEMIC RECORD"
                label="APPROVAL GATE"
                variant="brass"
              >
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    await mutateCms('education', {
                      ...educationForm,
                      id: educationForm.id || undefined,
                    });
                  }}
                  className="space-y-4 p-6"
                >
                  <h2 className="font-serif text-2xl font-bold text-foreground">
                    Education Record Management
                  </h2>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="edu-inst"
                        className="block font-mono text-xs uppercase text-foreground"
                      >
                        Institution *
                      </label>
                      <input
                        id="edu-inst"
                        type="text"
                        required
                        value={educationForm.institution}
                        onChange={(e) =>
                          setEducationForm({
                            ...educationForm,
                            institution: e.target.value,
                          })
                        }
                        className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3 py-2 text-sm text-foreground"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="edu-prog"
                        className="block font-mono text-xs uppercase text-foreground"
                      >
                        Program / Major *
                      </label>
                      <input
                        id="edu-prog"
                        type="text"
                        required
                        value={educationForm.program}
                        onChange={(e) =>
                          setEducationForm({
                            ...educationForm,
                            program: e.target.value,
                          })
                        }
                        className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3 py-2 text-sm text-foreground"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="edu-sem"
                        className="block font-mono text-xs uppercase text-foreground"
                      >
                        Current Semester
                      </label>
                      <input
                        id="edu-sem"
                        type="number"
                        value={educationForm.current_semester}
                        onChange={(e) =>
                          setEducationForm({
                            ...educationForm,
                            current_semester: Number(e.target.value),
                          })
                        }
                        className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3 py-2 text-sm text-foreground"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="edu-status"
                        className="block font-mono text-xs uppercase text-foreground"
                      >
                        Student Status
                      </label>
                      <input
                        id="edu-status"
                        type="text"
                        value={educationForm.status}
                        onChange={(e) =>
                          setEducationForm({
                            ...educationForm,
                            status: e.target.value,
                          })
                        }
                        className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3 py-2 text-sm text-foreground"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="edu-cms"
                        className="block font-mono text-xs uppercase text-foreground"
                      >
                        CMS State
                      </label>
                      <select
                        id="edu-cms"
                        value={educationForm.content_status}
                        onChange={(e) =>
                          setEducationForm({
                            ...educationForm,
                            content_status: e.target.value as ContentStatus,
                          })
                        }
                        className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3 py-2 text-sm text-foreground"
                      >
                        <option value="published">Published</option>
                        <option value="preview">Preview</option>
                        <option value="draft">Draft</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="edu-desc"
                      className="block font-mono text-xs uppercase text-foreground"
                    >
                      Academic Notes
                    </label>
                    <textarea
                      id="edu-desc"
                      rows={2}
                      value={educationForm.description}
                      onChange={(e) =>
                        setEducationForm({
                          ...educationForm,
                          description: e.target.value,
                        })
                      }
                      className="mt-1 w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3 py-2 text-sm text-foreground"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <label className="flex items-center gap-2 font-mono text-xs text-foreground">
                      <input
                        type="checkbox"
                        checked={educationForm.publish_approved}
                        onChange={(e) =>
                          setEducationForm({
                            ...educationForm,
                            publish_approved: e.target.checked,
                          })
                        }
                      />
                      <span>Approved for Public Display (profile.json guardrail)</span>
                    </label>

                    <button
                      type="submit"
                      disabled={busy}
                      className="min-h-[44px] rounded-machined border border-gold bg-gold px-5 py-2 font-mono text-xs font-semibold text-obsidian"
                    >
                      Save Education Record
                    </button>
                  </div>
                </form>
              </MechanicalPlate>

              {/* Experience / Milestones Editor */}
              <MechanicalPlate
                serialCode="MOD-07B // EXPERIENCE & MILESTONES"
                label={`${dataset.experiences.length} LOGGED`}
                variant="elevated"
              >
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const ok = await mutateCms('experience', {
                      ...experienceForm,
                      id: experienceForm.id || undefined,
                      highlights: parseCommaList(experienceForm.highlights),
                    });
                    if (ok) {
                      setExperienceForm({
                        id: '',
                        title: '',
                        organization: '',
                        entry_type: 'milestone',
                        location: 'Indonesia',
                        start_date: '',
                        end_date: '',
                        is_current: false,
                        description: '',
                        highlights: '',
                        display_order: dataset.experiences.length + 1,
                        content_status: 'draft',
                      });
                    }
                  }}
                  className="space-y-4 p-6"
                >
                  <h2 className="font-serif text-2xl font-bold text-foreground">
                    Add Work, Organization, or Milestone Entry
                  </h2>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="ex-title"
                        className="block font-mono text-xs uppercase text-foreground"
                      >
                        Role or Milestone Title *
                      </label>
                      <input
                        id="ex-title"
                        type="text"
                        required
                        value={experienceForm.title}
                        onChange={(e) =>
                          setExperienceForm({
                            ...experienceForm,
                            title: e.target.value,
                          })
                        }
                        className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3 py-2 text-sm text-foreground"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="ex-org"
                        className="block font-mono text-xs uppercase text-foreground"
                      >
                        Organization / Context *
                      </label>
                      <input
                        id="ex-org"
                        type="text"
                        required
                        value={experienceForm.organization}
                        onChange={(e) =>
                          setExperienceForm({
                            ...experienceForm,
                            organization: e.target.value,
                          })
                        }
                        className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3 py-2 text-sm text-foreground"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="ex-state"
                        className="block font-mono text-xs uppercase text-foreground"
                      >
                        CMS State
                      </label>
                      <select
                        id="ex-state"
                        value={experienceForm.content_status}
                        onChange={(e) =>
                          setExperienceForm({
                            ...experienceForm,
                            content_status: e.target.value as ContentStatus,
                          })
                        }
                        className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3 py-2 text-sm text-foreground"
                      >
                        <option value="draft">Draft</option>
                        <option value="preview">Preview</option>
                        <option value="published">Published</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="ex-desc"
                      className="block font-mono text-xs uppercase text-foreground"
                    >
                      Description *
                    </label>
                    <textarea
                      id="ex-desc"
                      rows={2}
                      required
                      value={experienceForm.description}
                      onChange={(e) =>
                        setExperienceForm({
                          ...experienceForm,
                          description: e.target.value,
                        })
                      }
                      className="mt-1 w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3 py-2 text-sm text-foreground"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={busy}
                    className="min-h-[44px] rounded-machined border border-gold bg-gold px-5 py-2 font-mono text-xs font-semibold text-obsidian"
                  >
                    Save Experience Entry
                  </button>
                </form>

                {dataset.experiences.length > 0 && (
                  <div className="divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)] px-6 py-4">
                    {dataset.experiences.map((exp: ExperienceRecord) => (
                      <div
                        key={exp.id}
                        className="flex items-center justify-between py-3"
                      >
                        <div>
                          <div className="font-serif text-lg font-bold text-foreground">
                            {exp.title} ({exp.organization})
                          </div>
                          <div className="font-mono text-xs text-gold">
                            State: {exp.content_status.toUpperCase()}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            mutateCms('experience', { id: exp.id }, 'delete')
                          }
                          className="min-h-[38px] rounded-machined border border-copper bg-copper px-3 py-1 font-mono text-xs text-ivory"
                        >
                          Delete
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </MechanicalPlate>
            </div>
          )}

          {/* MODULE 08: MEDIA LIBRARY */}
          {activeModule === 'media' && (
            <div className="space-y-6">
              <MechanicalPlate
                serialCode="MOD-08 // MEDIA STORAGE"
                label="5MB MAX // VALIDATED"
                variant="brass"
              >
                <form onSubmit={handleMediaUpload} className="space-y-4 p-6">
                  <h2 className="font-serif text-3xl font-bold text-foreground">
                    Media Library &amp; Asset Uploader
                  </h2>
                  <p className="text-sm text-muted">
                    Upload JPEG, PNG, WebP, AVIF, or SVG plates up to 5MB. Every uploaded asset
                    requires descriptive alt text for screen-reader accessibility.
                  </p>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="media-file"
                        className="block font-mono text-xs uppercase text-foreground"
                      >
                        Select Image File *
                      </label>
                      <input
                        id="media-file"
                        type="file"
                        accept="image/jpeg,image/png,image/webp,image/avif,image/svg+xml"
                        onChange={(e) =>
                          setUploadFile(e.target.files?.[0] ?? null)
                        }
                        className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3 py-2 text-xs text-foreground"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="media-alt"
                        className="block font-mono text-xs uppercase text-foreground"
                      >
                        Accessible Alt Text *
                      </label>
                      <input
                        id="media-alt"
                        type="text"
                        required
                        value={uploadAltText}
                        onChange={(e) => setUploadAltText(e.target.value)}
                        placeholder="Describe the schematic or screenshot..."
                        className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3 py-2 text-sm text-foreground"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={busy}
                    className="min-h-[44px] rounded-machined border border-gold bg-gold px-5 py-2 font-mono text-xs font-semibold text-obsidian"
                  >
                    {busy ? 'Uploading Asset...' : 'Upload & Validate Image'}
                  </button>
                </form>
              </MechanicalPlate>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {dataset.mediaAssets.map((asset) => (
                  <MechanicalPlate
                    key={asset.id}
                    serialCode={asset.mime_type}
                    label={formatBytes(asset.size_bytes)}
                    variant="elevated"
                  >
                    <div className="p-4">
                      <div className="overflow-hidden rounded-machined border border-[var(--border-subtle)] bg-obsidian">
                        <img
                          src={asset.public_url}
                          alt={asset.alt_text || asset.file_name}
                          width={600}
                          height={375}
                          className="h-40 w-full object-cover"
                        />
                      </div>
                      <div className="mt-3 font-mono text-xs font-semibold text-foreground">
                        {asset.file_name}
                      </div>
                      <p className="mt-1 line-clamp-2 text-xs text-muted">
                        Alt: {asset.alt_text}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setProjectForm((prev) => ({
                              ...prev,
                              cover_image: asset.public_url,
                            }));
                            notify(
                              'success',
                              `Selected "${asset.file_name}" for the Project Cover Image field.`
                            );
                          }}
                          className="min-h-[36px] rounded-machined border border-gold px-2.5 py-1 font-mono text-[11px] text-gold"
                        >
                          Use as Project Cover
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteMedia(asset.id)}
                          className="min-h-[36px] rounded-machined border border-copper bg-copper px-2.5 py-1 font-mono text-[11px] text-ivory"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </MechanicalPlate>
                ))}
              </div>
            </div>
          )}

          {/* MODULE 09: SOCIAL LINKS */}
          {activeModule === 'social' && (
            <div className="space-y-6">
              <MechanicalPlate
                serialCode="MOD-09 // SOCIAL RELAYS"
                label="CONTACT CHANNELS"
                variant="elevated"
              >
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const ok = await mutateCms('social_link', {
                      ...socialForm,
                      id: socialForm.id || undefined,
                    });
                    if (ok) {
                      setSocialForm({
                        id: '',
                        platform: 'github',
                        label: '',
                        handle: '',
                        url: '',
                        is_primary: true,
                        display_order: dataset.socialLinks.length + 1,
                        content_status: 'published',
                      });
                    }
                  }}
                  className="space-y-4 p-6"
                >
                  <h2 className="font-serif text-3xl font-bold text-foreground">
                    Social &amp; Contact Relays
                  </h2>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <div>
                      <label
                        htmlFor="soc-platform"
                        className="block font-mono text-xs uppercase text-foreground"
                      >
                        Platform *
                      </label>
                      <input
                        id="soc-platform"
                        type="text"
                        required
                        value={socialForm.platform}
                        onChange={(e) =>
                          setSocialForm({ ...socialForm, platform: e.target.value })
                        }
                        placeholder="github"
                        className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3 py-2 text-sm text-foreground"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="soc-label"
                        className="block font-mono text-xs uppercase text-foreground"
                      >
                        Display Label *
                      </label>
                      <input
                        id="soc-label"
                        type="text"
                        required
                        value={socialForm.label}
                        onChange={(e) =>
                          setSocialForm({ ...socialForm, label: e.target.value })
                        }
                        placeholder="GitHub"
                        className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3 py-2 text-sm text-foreground"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="soc-handle"
                        className="block font-mono text-xs uppercase text-foreground"
                      >
                        Handle / Username
                      </label>
                      <input
                        id="soc-handle"
                        type="text"
                        value={socialForm.handle}
                        onChange={(e) =>
                          setSocialForm({ ...socialForm, handle: e.target.value })
                        }
                        placeholder="rynnxz"
                        className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3 py-2 text-sm text-foreground"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="soc-url"
                        className="block font-mono text-xs uppercase text-foreground"
                      >
                        Destination URL / mailto *
                      </label>
                      <input
                        id="soc-url"
                        type="text"
                        required
                        value={socialForm.url}
                        onChange={(e) =>
                          setSocialForm({ ...socialForm, url: e.target.value })
                        }
                        placeholder="https://github.com/rynnxz"
                        className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3 py-2 text-sm text-foreground"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={busy}
                    className="min-h-[44px] rounded-machined border border-gold bg-gold px-5 py-2 font-mono text-xs font-semibold text-obsidian"
                  >
                    Save Social Relay
                  </button>
                </form>

                <div className="divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)] px-6 py-4">
                  {dataset.socialLinks.map((soc: SocialLinkRecord) => (
                    <div
                      key={soc.id}
                      className="flex flex-wrap items-center justify-between gap-2 py-3"
                    >
                      <div>
                        <span className="font-mono text-xs font-semibold text-gold">
                          {soc.label}
                        </span>
                        <span className="ml-2 text-sm text-foreground">
                          {soc.handle || soc.url}
                        </span>
                        <span className="ml-2 font-mono text-xs text-muted">
                          ({soc.url})
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setSocialForm({
                              id: soc.id,
                              platform: soc.platform,
                              label: soc.label,
                              handle: soc.handle || '',
                              url: soc.url,
                              is_primary: soc.is_primary,
                              display_order: soc.display_order,
                              content_status: soc.content_status,
                            })
                          }
                          className="min-h-[36px] rounded-machined border border-gold px-3 py-1 font-mono text-xs text-gold"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            mutateCms('social_link', { id: soc.id }, 'delete')
                          }
                          className="min-h-[36px] rounded-machined border border-copper bg-copper px-3 py-1 font-mono text-xs text-ivory"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </MechanicalPlate>
            </div>
          )}

          {/* MODULE 10: SEO SETTINGS */}
          {activeModule === 'seo' && (
            <MechanicalPlate
              serialCode="MOD-10 // SEO & OPENGRAPH"
              label="METADATA ENGINE"
              variant="brass"
            >
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  await mutateCms('site_settings', {
                    ...dataset.siteSettings,
                    ...settingsForm,
                    featured_project_slugs: parseCommaList(
                      settingsForm.featured_project_slugs
                    ),
                  });
                }}
                className="space-y-5 p-6"
              >
                <h2 className="font-serif text-3xl font-bold text-foreground">
                  SEO &amp; Open Graph Metadata
                </h2>

                <div>
                  <label
                    htmlFor="seo-title"
                    className="block font-mono text-xs uppercase text-foreground"
                  >
                    Default Meta Title *
                  </label>
                  <input
                    id="seo-title"
                    type="text"
                    required
                    value={settingsForm.meta_title}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, meta_title: e.target.value })
                    }
                    className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3.5 py-2 text-sm text-foreground"
                  />
                </div>

                <div>
                  <label
                    htmlFor="seo-desc"
                    className="block font-mono text-xs uppercase text-foreground"
                  >
                    Default Meta Description *
                  </label>
                  <textarea
                    id="seo-desc"
                    rows={3}
                    required
                    value={settingsForm.meta_description}
                    onChange={(e) =>
                      setSettingsForm({
                        ...settingsForm,
                        meta_description: e.target.value,
                      })
                    }
                    className="mt-1 w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3.5 py-2 text-sm text-foreground"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="seo-og"
                      className="block font-mono text-xs uppercase text-foreground"
                    >
                      Open Graph Image URL
                    </label>
                    <input
                      id="seo-og"
                      type="text"
                      value={settingsForm.og_image_url}
                      onChange={(e) =>
                        setSettingsForm({
                          ...settingsForm,
                          og_image_url: e.target.value,
                        })
                      }
                      className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3.5 py-2 text-sm text-foreground"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="seo-fav"
                      className="block font-mono text-xs uppercase text-foreground"
                    >
                      Favicon URL
                    </label>
                    <input
                      id="seo-fav"
                      type="text"
                      value={settingsForm.favicon_url}
                      onChange={(e) =>
                        setSettingsForm({
                          ...settingsForm,
                          favicon_url: e.target.value,
                        })
                      }
                      className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3.5 py-2 text-sm text-foreground"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="seo-canon"
                      className="block font-mono text-xs uppercase text-foreground"
                    >
                      Canonical URL
                    </label>
                    <input
                      id="seo-canon"
                      type="text"
                      value={settingsForm.canonical_url}
                      onChange={(e) =>
                        setSettingsForm({
                          ...settingsForm,
                          canonical_url: e.target.value,
                        })
                      }
                      placeholder="https://themechanicalmind.vercel.app"
                      className="mt-1 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3.5 py-2 text-sm text-foreground"
                    />
                  </div>
                </div>

                {/* Live Search Card Preview */}
                <div className="rounded-machined border border-[var(--border-subtle)] bg-background p-4">
                  <div className="font-mono text-[11px] uppercase text-gold">
                    SEARCH &amp; OPENGRAPH CARD PREVIEW
                  </div>
                  <div className="mt-2 font-serif text-xl font-bold text-foreground">
                    {settingsForm.meta_title}
                  </div>
                  <p className="mt-1 text-xs text-muted">
                    {settingsForm.meta_description}
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={busy}
                  className="min-h-[44px] rounded-machined border border-gold bg-gold px-6 py-2 font-mono text-xs font-semibold uppercase text-obsidian"
                >
                  {busy ? 'Updating Metadata...' : 'Save & Revalidate SEO Settings'}
                </button>
              </form>
            </MechanicalPlate>
          )}
        </main>
      </div>
    </div>
  );
}
