'use client';

import React from 'react';
import Link from 'next/link';
import { MechanicalPlate } from '@/components/ui/mechanical-plate';
import { UI_COPY, useLanguage } from '@/lib/i18n/language-context';
import type { ProfileRecord, SiteSettingsRecord } from '@/types/cms';

interface HeroSectionProps {
  profile: ProfileRecord;
  siteSettings: SiteSettingsRecord;
  projectCount: number;
  skillCount: number;
}

export function HeroSection({
  profile,
  siteSettings,
  projectCount,
  skillCount,
}: HeroSectionProps) {
  const { locale } = useLanguage();
  const copy = UI_COPY[locale].hero;

  const primaryCtaLabel =
    locale === 'id' ? copy.ctaPrimary : copy.ctaPrimary || siteSettings.hero_cta_primary_label;
  const secondaryCtaLabel =
    locale === 'id'
      ? copy.ctaSecondary
      : copy.ctaSecondary || siteSettings.hero_cta_secondary_label;

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative mx-auto max-w-7xl px-4 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-12 md:pb-24 md:pt-16"
    >
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <p className="mb-3 font-mono text-xs tracking-wider text-gold">
            {siteSettings.site_name} / {copy.taglinePrefix}
          </p>

          <h1
            id="hero-heading"
            className="font-serif text-4xl font-bold leading-[1.06] tracking-tight text-foreground sm:text-6xl lg:text-7xl"
          >
            {profile.display_name}
          </h1>

          <p className="mt-3 font-serif text-xl font-medium text-gold sm:mt-4 sm:text-2xl">
            {locale === 'id' ? copy.professionalTitle : profile.professional_title}
          </p>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:mt-5 sm:text-lg">
            {locale === 'id' ? copy.shortBio : copy.shortBio || profile.short_bio}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={siteSettings.hero_cta_primary_url || '#inventions'}
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-machined border border-gold bg-gold px-6 py-3 text-center font-mono text-xs font-semibold uppercase tracking-wider text-obsidian transition hover:bg-gold-bright active:scale-[0.99] sm:w-auto"
            >
              {primaryCtaLabel}
            </a>
            <a
              href={siteSettings.hero_cta_secondary_url || '#mechanism'}
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-machined border border-[var(--border-machined)] bg-surface px-6 py-3 text-center font-mono text-xs font-semibold uppercase tracking-wider text-foreground transition hover:border-gold hover:text-gold active:scale-[0.99] sm:w-auto"
            >
              {secondaryCtaLabel}
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-machined border border-[var(--border-subtle)] bg-background px-5 py-3 text-center font-mono text-xs uppercase tracking-wider text-muted transition hover:border-foreground hover:text-foreground sm:w-auto"
            >
              {copy.ctaContact}
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:mt-10 sm:grid-cols-3">
            <MechanicalPlate
              serialCode={copy.specLocationCode}
              showBolts={false}
              className="p-4"
            >
              <div className="font-mono text-[11px] uppercase text-muted">
                {copy.specLocationLabel}
              </div>
              <div className="mt-1 font-serif text-lg font-semibold text-foreground">
                {profile.location || 'Indonesia'}
              </div>
            </MechanicalPlate>

            <MechanicalPlate
              serialCode={copy.specProjectsCode}
              showBolts={false}
              className="p-4"
            >
              <div className="font-mono text-[11px] uppercase text-muted">
                {copy.specProjectsLabel}
              </div>
              <div className="mt-1 font-serif text-lg font-semibold text-foreground">
                {projectCount} {copy.specProjectsUnit}
              </div>
            </MechanicalPlate>

            <MechanicalPlate
              serialCode={copy.specSkillsCode}
              showBolts={false}
              className="p-4"
            >
              <div className="font-mono text-[11px] uppercase text-muted">
                {copy.specSkillsLabel}
              </div>
              <div className="mt-1 font-serif text-lg font-semibold text-foreground">
                {skillCount} {copy.specSkillsUnit}
              </div>
            </MechanicalPlate>
          </div>
        </div>

        <div className="lg:col-span-5">
          <MechanicalPlate
            serialCode={copy.schematicHeader}
            label={copy.schematicSublabel}
            variant="elevated"
            className="overflow-hidden"
          >
            <div className="p-4 sm:p-5">
              <div className="overflow-hidden rounded-machined border border-[var(--border-subtle)] bg-obsidian">
                {/* R-40: Hero image stays eager with fetchPriority="high" and explicit intrinsic size */}
                <img
                  src="/images/projects/akura-schematic.svg"
                  alt="Ilustrasi sistem aplikasi kasir AKURA POS untuk kedai kopi dan UMKM berbasis Flutter"
                  width={1200}
                  height={750}
                  fetchPriority="high"
                  className="h-auto w-full object-cover transition-transform duration-500 group-hover/plate:scale-[1.02]"
                />
              </div>

              <div className="mt-4 flex flex-col justify-between gap-3 border-t border-[var(--border-subtle)] pt-3.5 sm:flex-row sm:items-center">
                <div>
                  <div className="font-mono text-xs font-semibold text-gold">
                    {copy.featuredTitle}
                  </div>
                  <div className="mt-0.5 text-xs text-muted">
                    {copy.featuredTech}
                  </div>
                </div>
                <Link
                  href="/projects/akura"
                  className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-machined border border-gold/70 bg-background px-4 py-2 font-mono text-xs font-medium text-gold transition hover:bg-gold hover:text-obsidian"
                >
                  {copy.openCaseStudy}
                </Link>
              </div>
            </div>
          </MechanicalPlate>
        </div>
      </div>
    </section>
  );
}
