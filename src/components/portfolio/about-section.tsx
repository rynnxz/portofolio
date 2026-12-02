'use client';

import React from 'react';
import { MechanicalPlate } from '@/components/ui/mechanical-plate';
import { UI_COPY, useLanguage } from '@/lib/i18n/language-context';
import type { ProfileRecord } from '@/types/cms';

interface AboutSectionProps {
  profile: ProfileRecord;
}

export function AboutSection({ profile }: AboutSectionProps) {
  const { locale } = useLanguage();
  const copy = UI_COPY[locale].about;

  const displayTraits =
    locale === 'id' ? copy.traits : profile.personality;
  const displayInterests =
    locale === 'id' ? copy.interests : profile.interests;

  return (
    <section
      id="core"
      aria-labelledby="about-heading"
      className="relative mx-auto max-w-7xl border-t border-[var(--border-subtle)] px-4 py-12 sm:px-6 sm:py-16 md:py-24"
    >
      <div className="mb-8 flex flex-col justify-between gap-3 sm:mb-10 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-gold">
            {copy.eyebrow}
          </p>
          <h2
            id="about-heading"
            className="mt-1.5 font-serif text-3xl font-bold tracking-tight text-foreground sm:mt-2 sm:text-5xl"
          >
            {copy.heading}
          </h2>
        </div>
        <p className="font-mono text-xs text-muted">
          {copy.sourceNote}: {profile.location || 'Indonesia'}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12">
        <MechanicalPlate
          serialCode={copy.plateCode}
          label={copy.dossierLabel}
          variant="elevated"
          className="lg:col-span-7"
        >
          <div className="space-y-4 p-5 sm:space-y-5 sm:p-8">
            <p className="font-serif text-xl leading-relaxed text-foreground sm:text-2xl">
              {locale === 'id' ? copy.shortBio : copy.shortBio || profile.short_bio}
            </p>

            {(locale === 'id' || profile.extended_bio) && (
              <p className="text-sm leading-relaxed text-muted sm:text-base">
                {locale === 'id' ? copy.extendedBio : copy.extendedBio || profile.extended_bio}
              </p>
            )}

            {(locale === 'id' || profile.positioning) && (
              <div className="rounded-machined border border-gold/40 bg-background/80 p-4">
                <div className="font-mono text-xs uppercase tracking-wider text-gold">
                  {copy.positioningLabel}
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-foreground">
                  {locale === 'id' ? copy.positioningText : copy.positioningText || profile.positioning}
                </p>
              </div>
            )}

            {displayTraits.length > 0 && (
              <div className="pt-1">
                <div className="mb-2.5 font-mono text-xs uppercase tracking-wider text-muted">
                  {copy.traitsLabel}
                </div>
                <div className="flex flex-wrap gap-2">
                  {displayTraits.map((trait) => (
                    <span
                      key={trait}
                      className="rounded-machined border border-[var(--border-subtle)] bg-background px-3 py-1.5 text-xs text-foreground"
                    >
                      {trait}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </MechanicalPlate>

        <MechanicalPlate
          serialCode={copy.domainsCode}
          label={copy.domainsCardLabel}
          className="lg:col-span-5"
        >
          <div className="p-5 sm:p-8">
            <h3 className="font-serif text-xl font-semibold text-foreground">
              {copy.domainsHeading}
            </h3>
            <p className="mt-1.5 text-sm text-muted">
              {copy.domainsSubtext}
            </p>

            <ol className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
              {displayInterests.map((interest, idx) => (
                <li
                  key={interest}
                  className="flex items-center justify-between gap-2 rounded-machined border border-[var(--border-subtle)] bg-background/85 px-3.5 py-2.5"
                >
                  <span className="text-sm font-medium text-foreground">
                    {interest}
                  </span>
                  <span className="shrink-0 font-mono text-xs text-gold">
                    0{idx + 1}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </MechanicalPlate>
      </div>
    </section>
  );
}
