'use client';

import React from 'react';
import { MechanicalPlate } from '@/components/ui/mechanical-plate';
import { UI_COPY, useLanguage } from '@/lib/i18n/language-context';
import type { EducationRecord, ExperienceRecord } from '@/types/cms';

interface JourneySectionProps {
  education: EducationRecord[];
  experiences: ExperienceRecord[];
}

export function JourneySection({ education, experiences }: JourneySectionProps) {
  const { locale } = useLanguage();
  const copy = UI_COPY[locale].journey;

  const hasAnyEntries = education.length > 0 || experiences.length > 0;

  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="relative mx-auto max-w-7xl border-t border-[var(--border-subtle)] px-4 py-12 sm:px-6 sm:py-16 md:py-24"
    >
      <div className="mb-8 flex flex-col justify-between gap-3 sm:mb-10 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-gold">
            {copy.eyebrow}
          </p>
          <h2
            id="journey-heading"
            className="mt-1.5 font-serif text-3xl font-bold tracking-tight text-foreground sm:mt-2 sm:text-5xl"
          >
            {copy.heading}
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-muted">
          {copy.subtitle}
        </p>
      </div>

      {!hasAnyEntries ? (
        <MechanicalPlate serialCode="00" className="p-6 text-center sm:p-8">
          <p className="font-serif text-lg text-foreground">
            {copy.honestRecordTitle}
          </p>
        </MechanicalPlate>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12">
          <div className="space-y-4 sm:space-y-6 lg:col-span-7">
            <h3 className="font-mono text-xs uppercase tracking-wider text-gold">
              {copy.academicColumnTitle}
            </h3>
            {education.map((edu, idx) => {
              const statusText =
                locale === 'id' && edu.status.toLowerCase() === 'student'
                  ? copy.eduStatusStudent
                  : edu.status;
              const degreeText =
                locale === 'id' ? copy.eduDegree : edu.degree_or_level;
              const descText =
                locale === 'id' ? copy.eduDescription : edu.description;

              return (
                <MechanicalPlate
                  key={`${edu.id}-${locale}`}
                  as="article"
                  serialCode={`${copy.eduCode} 0${idx + 1}`}
                  label={statusText.toUpperCase()}
                  variant="brass"
                >
                  <div className="p-5 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-machined border border-gold bg-gold px-2.5 py-0.5 font-mono text-xs font-semibold text-obsidian">
                        {statusText}
                      </span>
                      {edu.current_semester && (
                        <span className="font-mono text-xs text-gold">
                          {copy.semesterPrefix}
                          {edu.current_semester}
                        </span>
                      )}
                    </div>

                    <h4 className="mt-4 font-serif text-2xl font-bold text-foreground sm:text-3xl">
                      {edu.institution}
                    </h4>

                    <p className="mt-1 font-serif text-lg font-medium text-gold">
                      {edu.program}
                    </p>

                    {degreeText && (
                      <p className="mt-1 font-mono text-xs text-muted">
                        {degreeText}
                      </p>
                    )}

                    {descText && (
                      <p className="mt-4 text-sm leading-relaxed text-muted">
                        {descText}
                      </p>
                    )}

                    {edu.location && (
                      <div className="mt-5 border-t border-[var(--border-subtle)] pt-3 font-mono text-xs text-muted">
                        {copy.locationPrefix}
                        {edu.location}
                      </div>
                    )}
                  </div>
                </MechanicalPlate>
              );
            })}
          </div>

          <div className="space-y-4 sm:space-y-6 lg:col-span-5">
            <h3 className="font-mono text-xs uppercase tracking-wider text-gold">
              {copy.experienceColumnTitle}
            </h3>

            {experiences.length > 0 ? (
              <div className="space-y-4">
                {experiences.map((exp, idx) => (
                  <MechanicalPlate
                    key={`${exp.id}-${locale}`}
                    as="article"
                    serialCode={`0${idx + 1}`}
                    label={exp.is_current ? 'AKTIF' : exp.end_date || ''}
                    variant="elevated"
                  >
                    <div className="p-5">
                      <h4 className="font-serif text-xl font-bold text-foreground">
                        {exp.title}
                      </h4>
                      <p className="font-mono text-xs text-gold">
                        {exp.organization}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {exp.description}
                      </p>
                    </div>
                  </MechanicalPlate>
                ))}
              </div>
            ) : (
              <MechanicalPlate
                serialCode={copy.focusCode}
                label={copy.focusLabel}
                className="p-5 sm:p-6"
              >
                <p className="font-serif text-xl font-semibold text-foreground">
                  {copy.honestRecordTitle}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {copy.honestRecordBody}
                </p>
              </MechanicalPlate>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
