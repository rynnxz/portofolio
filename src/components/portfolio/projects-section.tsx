'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { MechanicalPlate } from '@/components/ui/mechanical-plate';
import { UI_COPY, useLanguage } from '@/lib/i18n/language-context';
import type { ProjectRecord } from '@/types/cms';

interface ProjectsSectionProps {
  projects: ProjectRecord[];
}

const STATUS_BADGE_STYLES: Record<string, string> = {
  completed: 'border-gold bg-gold text-obsidian',
  in_development: 'border-gold bg-surface text-gold',
  research_and_development: 'border-copper bg-copper text-ivory',
  concept_or_prototype: 'border-steel bg-surface text-foreground',
  brand_or_initiative: 'border-gold/60 bg-background text-foreground',
  content_initiative: 'border-gold/60 bg-background text-foreground',
};

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const { locale } = useLanguage();
  const copy = UI_COPY[locale].projects;

  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [inspectedProject, setInspectedProject] = useState<ProjectRecord | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && inspectedProject) {
        setInspectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [inspectedProject]);

  const filteredProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((p) => p.status === activeFilter);

  const flagshipProject = filteredProjects[0] ?? null;
  const secondaryProjects = filteredProjects.slice(1);

  const statusFilters = [
    { id: 'all', label: `${copy.filters.all} (${projects.length})` },
    { id: 'in_development', label: copy.filters.in_development },
    { id: 'research_and_development', label: copy.filters.research_and_development },
    { id: 'concept_or_prototype', label: copy.filters.concept_or_prototype },
    { id: 'brand_or_initiative', label: copy.filters.brand_or_initiative },
    { id: 'content_initiative', label: copy.filters.content_initiative },
  ];

  const getLocalizedProject = (project: ProjectRecord) => {
    const loc = copy.localizedProjects[project.slug];
    if (!loc) {
      return {
        statusLabel: project.status_label,
        role: project.role_and_contribution,
        description: project.description,
        caseStudyBody: project.case_study_body || project.description,
        highlights: project.highlights,
        publishingNote: project.publishing_note,
      };
    }
    return loc;
  };

  return (
    <section
      id="inventions"
      aria-labelledby="projects-heading"
      className="relative mx-auto max-w-7xl border-t border-[var(--border-subtle)] px-4 py-12 sm:px-6 sm:py-16 md:py-24"
    >
      <div className="mb-6 flex flex-col justify-between gap-3 sm:mb-8 lg:flex-row lg:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-gold">
            {copy.eyebrow}
          </p>
          <h2
            id="projects-heading"
            className="mt-1.5 font-serif text-3xl font-bold tracking-tight text-foreground sm:mt-2 sm:text-5xl"
          >
            {copy.heading}
          </h2>
        </div>

        <p className="max-w-md text-sm leading-relaxed text-muted">
          {copy.subtitle}
        </p>
      </div>

      <div
        className="mb-8 flex items-center gap-2 overflow-x-auto pb-2 sm:mb-10 sm:flex-wrap sm:overflow-visible sm:pb-0"
        role="group"
        aria-label={locale === 'id' ? 'Filter proyek berdasarkan status' : 'Filter projects by status'}
      >
        {statusFilters.map((filter) => (
          <button
            key={filter.id}
            type="button"
            onClick={() => setActiveFilter(filter.id)}
            aria-pressed={activeFilter === filter.id}
            className={`min-h-[44px] shrink-0 rounded-machined border px-3.5 py-2 font-mono text-xs transition ${
              activeFilter === filter.id
                ? 'border-gold bg-gold font-semibold text-obsidian'
                : 'border-[var(--border-subtle)] bg-surface text-foreground hover:border-gold'
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {filteredProjects.length === 0 ? (
        <MechanicalPlate serialCode="00" className="p-6 text-center sm:p-8">
          <p className="font-serif text-lg text-foreground">{copy.emptyText}</p>
          <button
            type="button"
            onClick={() => setActiveFilter('all')}
            className="mt-4 inline-flex min-h-[44px] items-center rounded-machined border border-gold bg-gold px-4 py-2 font-mono text-xs font-semibold text-obsidian"
          >
            {copy.resetFilterBtn}
          </button>
        </MechanicalPlate>
      ) : (
        <div className="space-y-6 sm:space-y-8">
          {flagshipProject && (() => {
            const loc = getLocalizedProject(flagshipProject);
            return (
              <MechanicalPlate
                key={`flagship-${flagshipProject.id}-${activeFilter}-${locale}`}
                as="article"
                serialCode={`0${flagshipProject.display_order} / ${copy.primaryLabel}`}
                label={loc.statusLabel.toUpperCase()}
                variant="brass"
              >
                <div className="grid grid-cols-1 gap-6 p-5 sm:p-6 lg:grid-cols-12 lg:p-8">
                  <div className="lg:col-span-6">
                    <div className="overflow-hidden rounded-machined border border-[var(--border-subtle)] bg-obsidian">
                      <img
                        src={
                          flagshipProject.cover_image ||
                          '/images/projects/akura-schematic.svg'
                        }
                        alt={`Diagram sistem proyek ${flagshipProject.name}`}
                        width={1200}
                        height={750}
                        loading="lazy"
                        className="h-auto w-full object-cover transition-transform duration-500 group-hover/plate:scale-[1.02]"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col justify-between lg:col-span-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-machined border px-2.5 py-1 font-mono text-xs font-semibold ${
                            STATUS_BADGE_STYLES[flagshipProject.status] ||
                            'border-gold text-gold'
                          }`}
                        >
                          {loc.statusLabel}
                        </span>
                        {flagshipProject.categories.map((cat) => (
                          <span
                            key={cat}
                            className="rounded-machined border border-[var(--border-subtle)] bg-background px-2.5 py-1 font-mono text-xs text-muted"
                          >
                            {cat}
                          </span>
                        ))}
                      </div>

                      <h3 className="mt-3 font-serif text-2xl font-bold text-foreground sm:mt-4 sm:text-4xl">
                        {flagshipProject.name}
                      </h3>

                      {loc.role && (
                        <p className="mt-1 font-mono text-xs text-gold">
                          {copy.rolePrefix}
                          {loc.role}
                        </p>
                      )}

                      <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                        {loc.description}
                      </p>

                      {loc.highlights.length > 0 && (
                        <div className="mt-4">
                          <div className="font-mono text-xs uppercase tracking-wider text-foreground">
                            {copy.highlightsTitle}
                          </div>
                          <ul className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                            {loc.highlights.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2 text-xs text-muted"
                              >
                                <span aria-hidden="true" className="text-gold">
                                  +
                                </span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {flagshipProject.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-machined border border-gold/40 bg-background px-2.5 py-1 font-mono text-xs text-foreground"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 flex flex-col gap-2.5 border-t border-[var(--border-subtle)] pt-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                      <button
                        type="button"
                        onClick={() => setInspectedProject(flagshipProject)}
                        className="inline-flex min-h-[44px] w-full items-center justify-center rounded-machined border border-gold bg-gold px-4 py-2 font-mono text-xs font-semibold text-obsidian transition hover:bg-gold-bright sm:w-auto"
                      >
                        {copy.quickInspectBtn}
                      </button>
                      <Link
                        href={`/projects/${flagshipProject.slug}`}
                        className="inline-flex min-h-[44px] w-full items-center justify-center rounded-machined border border-[var(--border-machined)] bg-background px-4 py-2 font-mono text-xs font-medium text-foreground transition hover:border-gold hover:text-gold sm:w-auto"
                      >
                        {copy.fullCaseStudyBtn}
                      </Link>
                      {flagshipProject.public_url && (
                        <a
                          href={flagshipProject.public_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center justify-center rounded-machined border border-[var(--border-subtle)] px-3.5 py-2 font-mono text-xs text-gold hover:underline"
                        >
                          {copy.liveDemoBtn}
                        </a>
                      )}
                      {flagshipProject.repository_url && (
                        <a
                          href={flagshipProject.repository_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center justify-center rounded-machined border border-[var(--border-subtle)] px-3.5 py-2 font-mono text-xs text-muted hover:text-foreground"
                        >
                          {copy.repoBtn}
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </MechanicalPlate>
            );
          })()}

          {secondaryProjects.length > 0 && (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {secondaryProjects.map((project) => {
                const loc = getLocalizedProject(project);
                return (
                  <MechanicalPlate
                    key={`${project.id}-${activeFilter}-${locale}`}
                    as="article"
                    serialCode={`0${project.display_order}`}
                    label={loc.statusLabel.toUpperCase()}
                    variant="elevated"
                    className="flex flex-col justify-between"
                  >
                    <div className="p-5 sm:p-6">
                      {project.cover_image && (
                        <div className="mb-4 overflow-hidden rounded-machined border border-[var(--border-subtle)] bg-obsidian sm:mb-5">
                          <img
                            src={project.cover_image}
                            alt={`Ilustrasi proyek ${project.name}`}
                            width={1200}
                            height={750}
                            loading="lazy"
                            className="h-auto w-full object-cover transition-transform duration-500 group-hover/plate:scale-[1.02]"
                          />
                        </div>
                      )}

                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-machined border px-2.5 py-0.5 font-mono text-xs font-semibold ${
                            STATUS_BADGE_STYLES[project.status] || 'border-gold text-gold'
                          }`}
                        >
                          {loc.statusLabel}
                        </span>
                        {project.categories.map((cat) => (
                          <span
                            key={cat}
                            className="rounded-machined border border-[var(--border-subtle)] bg-background px-2 py-0.5 font-mono text-[11px] text-muted"
                          >
                            {cat}
                          </span>
                        ))}
                      </div>

                      <h3 className="mt-3 font-serif text-xl font-bold text-foreground sm:text-2xl">
                        {project.name}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {loc.description}
                      </p>

                      {loc.highlights.length > 0 && (
                        <ul className="mt-4 space-y-1 border-t border-[var(--border-subtle)] pt-3">
                          {loc.highlights.slice(0, 4).map((hl) => (
                            <li key={hl} className="flex items-start gap-2 text-xs text-muted">
                              <span aria-hidden="true" className="text-gold">
                                +
                              </span>
                              <span>{hl}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-machined border border-gold/40 bg-background px-2.5 py-0.5 font-mono text-[11px] text-foreground"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] px-5 py-4 sm:px-6">
                      <button
                        type="button"
                        onClick={() => setInspectedProject(project)}
                        className="inline-flex min-h-[44px] items-center rounded-machined border border-gold/70 bg-background px-3.5 py-2 font-mono text-xs font-medium text-gold transition hover:bg-gold hover:text-obsidian"
                      >
                        {copy.quickInspectBtn}
                      </button>
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex min-h-[44px] items-center rounded-machined border border-[var(--border-subtle)] bg-background px-3.5 py-2 font-mono text-xs text-foreground transition hover:border-gold"
                      >
                        {copy.fullCaseStudyBtn}
                      </Link>
                    </div>
                  </MechanicalPlate>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Modal backdrop (element 2 of 2 using backdrop-blur per R-10) */}
      {inspectedProject && (() => {
        const loc = getLocalizedProject(inspectedProject);
        return (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/90 p-3 backdrop-blur-sm sm:p-4"
            onClick={() => setInspectedProject(null)}
          >
            <div
              className="max-h-[90dvh] w-full max-w-3xl overflow-y-auto rounded-machined border border-gold bg-surface p-5 shadow-plate sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
                <div>
                  <div className="font-mono text-xs text-gold">
                    {copy.modalHeader} / {loc.statusLabel.toUpperCase()}
                  </div>
                  <h3
                    id="modal-project-title"
                    className="mt-1 font-serif text-2xl font-bold text-foreground sm:text-3xl"
                  >
                    {inspectedProject.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setInspectedProject(null)}
                  aria-label={locale === 'id' ? 'Tutup ringkasan proyek' : 'Close project summary'}
                  className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-machined border border-[var(--border-subtle)] bg-background px-3 font-mono text-xs text-foreground hover:border-gold"
                >
                  {copy.modalClose}
                </button>
              </div>

              <div className="mt-5 space-y-5">
                {inspectedProject.cover_image && (
                  <div className="overflow-hidden rounded-machined border border-[var(--border-subtle)] bg-obsidian">
                    <img
                      src={inspectedProject.cover_image}
                      alt={`Ilustrasi sistem ${inspectedProject.name}`}
                      width={1200}
                      height={750}
                      className="h-auto w-full"
                    />
                  </div>
                )}

                <p className="text-sm leading-relaxed text-foreground sm:text-base">
                  {loc.caseStudyBody}
                </p>

                {loc.highlights.length > 0 && (
                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-wider text-gold">
                      {copy.modalHighlights}
                    </h4>
                    <ul className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {loc.highlights.map((hl) => (
                        <li
                          key={hl}
                          className="rounded-machined border border-[var(--border-subtle)] bg-background px-3 py-2 text-xs text-foreground"
                        >
                          {hl}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {loc.publishingNote && (
                  <div className="rounded-machined border border-copper bg-copper/20 p-3.5 text-xs text-foreground">
                    <strong className="font-mono text-gold">{copy.modalNotePrefix}</strong>
                    {loc.publishingNote}
                  </div>
                )}

                <div className="flex flex-col justify-between gap-2.5 border-t border-[var(--border-subtle)] pt-4 sm:flex-row sm:items-center">
                  <Link
                    href={`/projects/${inspectedProject.slug}`}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-machined border border-gold bg-gold px-4 py-2 font-mono text-xs font-semibold text-obsidian"
                  >
                    {copy.modalOpenRoute}
                  </Link>
                  <button
                    type="button"
                    onClick={() => setInspectedProject(null)}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-machined border border-[var(--border-subtle)] bg-background px-4 py-2 font-mono text-xs text-foreground"
                  >
                    {copy.modalClose}
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </section>
  );
}
