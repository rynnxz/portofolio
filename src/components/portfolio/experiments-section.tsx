'use client';

import React, { useState } from 'react';
import { MechanicalPlate } from '@/components/ui/mechanical-plate';
import { UI_COPY, useLanguage } from '@/lib/i18n/language-context';
import type { ExperimentRecord } from '@/types/cms';

interface ExperimentsSectionProps {
  experiments: ExperimentRecord[];
}

export function ExperimentsSection({ experiments }: ExperimentsSectionProps) {
  const { locale } = useLanguage();
  const copy = UI_COPY[locale].experiments;

  const [expandedId, setExpandedId] = useState<string | null>(
    experiments[0]?.id ?? null
  );

  return (
    <section
      id="workshop"
      aria-labelledby="workshop-heading"
      className="relative mx-auto max-w-7xl border-t border-[var(--border-subtle)] px-4 py-12 sm:px-6 sm:py-16 md:py-24"
    >
      <div className="mb-8 flex flex-col justify-between gap-3 sm:mb-10 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-gold">
            {copy.eyebrow}
          </p>
          <h2
            id="workshop-heading"
            className="mt-1.5 font-serif text-3xl font-bold tracking-tight text-foreground sm:mt-2 sm:text-5xl"
          >
            {copy.heading}
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-muted">
          {copy.subtitle}
        </p>
      </div>

      {experiments.length === 0 ? (
        <MechanicalPlate serialCode="00" className="p-6 text-center sm:p-8">
          <p className="font-serif text-lg text-foreground">{copy.emptyTitle}</p>
          <p className="mt-1 text-sm text-muted">{copy.emptySub}</p>
        </MechanicalPlate>
      ) : (
        <MechanicalPlate
          serialCode={copy.plateCode}
          label={`${experiments.length} ${copy.plateLabel}`}
          variant="elevated"
        >
          <div className="divide-y divide-[var(--border-subtle)]">
            {experiments.map((exp, idx) => {
              const isExpanded = expandedId === exp.id;
              const loc = copy.localizedExperiments[exp.slug];
              const title = loc?.title || exp.title;
              const domain = loc?.domain || exp.domain;
              const statusLabel = loc?.statusLabel || exp.status_label;
              const summary = loc?.summary || exp.summary;
              const technicalNotes = loc?.technicalNotes || exp.technical_notes;

              return (
                <article key={exp.id} className="p-5 sm:p-6">
                  <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                        <span className="text-gold">0{idx + 1}</span>
                        <span className="rounded-machined border border-[var(--border-subtle)] bg-background px-2 py-0.5 text-[11px] text-foreground">
                          {domain}
                        </span>
                        <span className="rounded-machined border border-copper bg-copper px-2 py-0.5 text-[11px] text-ivory">
                          {statusLabel}
                        </span>
                      </div>
                      <h3 className="font-serif text-xl font-bold text-foreground sm:text-2xl">
                        {title}
                      </h3>
                      <p className="max-w-3xl text-sm leading-relaxed text-muted">
                        {summary}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedId(isExpanded ? null : exp.id)
                        }
                        aria-expanded={isExpanded}
                        className="min-h-[44px] w-full rounded-machined border border-[var(--border-machined)] bg-background px-4 py-2 font-mono text-xs text-foreground transition hover:border-gold hover:text-gold md:w-auto"
                      >
                        {isExpanded ? copy.hideNotesBtn : copy.readNotesBtn}
                      </button>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="mt-4 rounded-machined border border-[var(--border-subtle)] bg-background p-4">
                      {technicalNotes && (
                        <p className="text-sm leading-relaxed text-foreground">
                          <strong className="font-mono text-xs text-gold">
                            {copy.benchNotePrefix}
                          </strong>
                          {technicalNotes}
                        </p>
                      )}
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-machined border border-gold/40 bg-surface px-2.5 py-0.5 font-mono text-[11px] text-foreground"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </MechanicalPlate>
      )}
    </section>
  );
}
