'use client';

import React from 'react';
import Link from 'next/link';
import { BrandMark } from '@/components/ui/brand-mark';
import { MechanicalPlate } from '@/components/ui/mechanical-plate';
import { UI_COPY, useLanguage } from '@/lib/i18n/language-context';
import type { ProjectRecord } from '@/types/cms';

interface ProjectCaseStudyClientProps {
  project: ProjectRecord;
  authorName: string;
}

export function ProjectCaseStudyClient({
  project,
  authorName,
}: ProjectCaseStudyClientProps) {
  const { locale, setLocale } = useLanguage();
  const copy = UI_COPY[locale].caseStudy;
  const projectCopy = UI_COPY[locale].projects.localizedProjects[project.slug];

  const statusLabel = projectCopy?.statusLabel || project.status_label;
  const roleText = projectCopy?.role || project.role_and_contribution;
  const description = projectCopy?.description || project.description;
  const body = projectCopy?.caseStudyBody || project.case_study_body;
  const highlights = projectCopy?.highlights || project.highlights;
  const publishingNote =
    projectCopy && 'publishingNote' in projectCopy
      ? projectCopy.publishingNote
      : project.publishing_note;

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              aria-label={authorName}
              className="inline-flex min-h-[44px] items-center"
            >
              <BrandMark size={32} />
            </Link>
            <Link
              href="/#inventions"
              className="inline-flex min-h-[44px] items-center rounded-machined border border-[var(--border-subtle)] bg-surface px-3.5 py-2 font-mono text-xs text-foreground transition hover:border-gold hover:text-gold"
            >
              {copy.backToProjects}
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden font-mono text-xs text-gold sm:inline">
              {copy.headerLabel} / {project.name}
            </span>
            <div
              role="group"
              aria-label={locale === 'id' ? 'Pilih bahasa' : 'Select language'}
              className="inline-flex items-center overflow-hidden rounded-machined border border-gold/60 bg-surface"
            >
              <button
                type="button"
                onClick={() => setLocale('id')}
                aria-pressed={locale === 'id'}
                className={`min-h-[36px] px-2.5 font-mono text-xs font-semibold transition ${
                  locale === 'id' ? 'bg-gold text-obsidian' : 'text-muted hover:text-foreground'
                }`}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => setLocale('en')}
                aria-pressed={locale === 'en'}
                className={`min-h-[36px] px-2.5 font-mono text-xs font-semibold transition ${
                  locale === 'en' ? 'bg-gold text-obsidian' : 'text-muted hover:text-foreground'
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-16">
        <div className="mb-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-machined border border-gold bg-gold px-3 py-1 font-mono text-xs font-semibold text-obsidian">
              {copy.statusPrefix}
              {statusLabel}
            </span>
            {project.categories.map((cat) => (
              <span
                key={cat}
                className="rounded-machined border border-[var(--border-subtle)] bg-surface px-3 py-1 font-mono text-xs text-muted"
              >
                {cat}
              </span>
            ))}
            {project.content_status !== 'published' && (
              <span className="rounded-machined border border-copper bg-copper px-3 py-1 font-mono text-xs font-semibold text-ivory">
                CMS: {project.content_status.toUpperCase()}
              </span>
            )}
          </div>

          <h1 className="mt-4 font-serif text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
            {project.name}
          </h1>

          {roleText && (
            <p className="mt-2 font-mono text-sm text-gold">
              {copy.rolePrefix}
              {roleText}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            {project.cover_image && (
              <MechanicalPlate
                serialCode={copy.diagramCode}
                label={copy.diagramLabel}
                variant="elevated"
                className="overflow-hidden"
              >
                <div className="p-4">
                  <img
                    src={project.cover_image}
                    alt={`Ilustrasi sistem ${project.name}`}
                    width={1200}
                    height={750}
                    fetchPriority="high"
                    className="h-auto w-full rounded-machined border border-[var(--border-subtle)] bg-obsidian"
                  />
                </div>
              </MechanicalPlate>
            )}

            <MechanicalPlate
              serialCode={copy.overviewCode}
              label={copy.overviewLabel}
              variant="default"
            >
              <div className="space-y-4 p-6 sm:p-8">
                <h2 className="font-serif text-2xl font-bold text-foreground">
                  {copy.overviewHeading}
                </h2>
                <p className="text-base leading-relaxed text-foreground">
                  {description}
                </p>
                {body && body !== description && (
                  <p className="text-base leading-relaxed text-muted">
                    {body}
                  </p>
                )}

                {publishingNote && (
                  <div className="mt-4 rounded-machined border border-copper bg-copper/20 p-4 text-xs text-foreground">
                    <strong className="font-mono text-gold">
                      {copy.verificationNote}
                    </strong>
                    {publishingNote}
                  </div>
                )}
              </div>
            </MechanicalPlate>

            {project.gallery.length > 0 && (
              <MechanicalPlate
                serialCode={copy.galleryCode}
                label={`${project.gallery.length} ${copy.galleryLabelSuffix}`}
              >
                <div className="grid grid-cols-1 gap-4 p-6 sm:grid-cols-2">
                  {project.gallery.map((imgUrl, idx) => (
                    <div
                      key={imgUrl}
                      className="overflow-hidden rounded-machined border border-[var(--border-subtle)] bg-obsidian"
                    >
                      <img
                        src={imgUrl}
                        alt={`${project.name} gambar ${idx + 1}`}
                        width={800}
                        height={500}
                        loading="lazy"
                        className="h-auto w-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              </MechanicalPlate>
            )}
          </div>

          <div className="space-y-6 lg:col-span-4">
            <MechanicalPlate
              serialCode={copy.stackCode}
              label={copy.stackLabel}
              variant="brass"
            >
              <div className="p-6">
                <h2 className="font-serif text-xl font-bold text-foreground">
                  {copy.stackHeading}
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-machined border border-gold/60 bg-background px-3 py-1.5 font-mono text-xs text-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </MechanicalPlate>

            {highlights.length > 0 && (
              <MechanicalPlate
                serialCode={copy.highlightsCode}
                label={copy.highlightsLabel}
                variant="elevated"
              >
                <div className="p-6">
                  <h2 className="font-serif text-xl font-bold text-foreground">
                    {copy.highlightsHeading}
                  </h2>
                  <ul className="mt-4 space-y-2.5">
                    {highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-muted"
                      >
                        <span aria-hidden="true" className="font-mono text-gold">
                          +
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </MechanicalPlate>
            )}

            <MechanicalPlate serialCode={copy.linksCode} label={copy.linksLabel}>
              <div className="space-y-3 p-6">
                {project.public_url ? (
                  <a
                    href={project.public_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[44px] w-full items-center justify-center rounded-machined border border-gold bg-gold px-4 py-2 font-mono text-xs font-semibold text-obsidian"
                  >
                    {copy.openLive}
                  </a>
                ) : (
                  <div className="rounded-machined border border-[var(--border-subtle)] bg-background px-4 py-3 text-xs text-muted">
                    {copy.noLivePrefix}
                    {statusLabel})
                  </div>
                )}

                {project.repository_url ? (
                  <a
                    href={project.repository_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[44px] w-full items-center justify-center rounded-machined border border-[var(--border-machined)] bg-background px-4 py-2 font-mono text-xs text-foreground hover:border-gold"
                  >
                    {copy.openRepo}
                  </a>
                ) : (
                  <div className="rounded-machined border border-[var(--border-subtle)] bg-background px-4 py-3 text-xs text-muted">
                    {copy.noRepo}
                  </div>
                )}
              </div>
            </MechanicalPlate>
          </div>
        </div>
      </main>
    </div>
  );
}
