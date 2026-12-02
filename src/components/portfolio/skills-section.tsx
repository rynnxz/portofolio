'use client';

import React, { useState } from 'react';
import { MechanicalPlate } from '@/components/ui/mechanical-plate';
import { updateMechanicalState } from '@/lib/utils/mechanical-state';
import { UI_COPY, useLanguage } from '@/lib/i18n/language-context';
import type { SkillCategoryRecord } from '@/types/cms';

interface SkillsSectionProps {
  categories: SkillCategoryRecord[];
  proficiencyNote: string | null;
}

export function SkillsSection({ categories, proficiencyNote }: SkillsSectionProps) {
  const { locale } = useLanguage();
  const copy = UI_COPY[locale].skills;

  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const handleSelectSubsystem = (idx: number | null) => {
    setSelectedIdx(idx);
    updateMechanicalState({
      activeSubsystemIndex: idx === null ? -1 : idx,
      explosionFactor: idx === null ? 0.55 : 0.95,
    });
  };

  return (
    <section
      id="mechanism"
      aria-labelledby="skills-heading"
      className="relative mx-auto max-w-7xl border-t border-[var(--border-subtle)] px-4 py-12 sm:px-6 sm:py-16 md:py-24"
    >
      <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 lg:flex-row lg:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-gold">
            {copy.eyebrow}
          </p>
          <h2
            id="skills-heading"
            className="mt-1.5 font-serif text-3xl font-bold tracking-tight text-foreground sm:mt-2 sm:text-5xl"
          >
            {copy.heading}
          </h2>
        </div>

        <div
          className="flex items-center gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:overflow-visible sm:pb-0"
          role="group"
          aria-label={locale === 'id' ? 'Filter kategori teknologi' : 'Filter technology categories'}
        >
          <button
            type="button"
            onClick={() => handleSelectSubsystem(null)}
            aria-pressed={selectedIdx === null}
            className={`min-h-[44px] shrink-0 rounded-machined border px-3.5 py-2 font-mono text-xs transition ${
              selectedIdx === null
                ? 'border-gold bg-gold font-semibold text-obsidian'
                : 'border-[var(--border-subtle)] bg-surface text-foreground hover:border-gold'
            }`}
          >
            {copy.allFilter} ({categories.length})
          </button>
          {categories.map((cat, idx) => {
            const localizedCat = copy.categories[cat.code];
            const catName = localizedCat ? localizedCat.name : cat.name;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleSelectSubsystem(idx)}
                aria-pressed={selectedIdx === idx}
                className={`min-h-[44px] shrink-0 rounded-machined border px-3 py-2 font-mono text-xs transition ${
                  selectedIdx === idx
                    ? 'border-gold bg-gold font-semibold text-obsidian'
                    : 'border-[var(--border-subtle)] bg-surface text-foreground hover:border-gold'
                }`}
              >
                {catName}
              </button>
            );
          })}
        </div>
      </div>

      {(proficiencyNote || copy.honestyText) && (
        <div className="mb-8 rounded-machined border border-gold/50 bg-surface px-4 py-3.5 text-xs leading-relaxed text-foreground sm:px-5 sm:text-sm">
          <span className="font-mono font-semibold text-gold">{copy.honestyTitle}</span>
          <span>{locale === 'id' ? copy.honestyText : proficiencyNote || copy.honestyText}</span>
        </div>
      )}

      {categories.length === 0 ? (
        <MechanicalPlate serialCode="00" className="p-6 text-center sm:p-8">
          <p className="font-serif text-lg text-foreground">{copy.emptyTitle}</p>
          <p className="mt-1 text-sm text-muted">{copy.emptySub}</p>
        </MechanicalPlate>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {categories.map((category, idx) => {
            const isDimmed = selectedIdx !== null && selectedIdx !== idx;
            const isIsolated = selectedIdx === idx;
            const localizedCat = copy.categories[category.code];
            const catName = localizedCat ? localizedCat.name : category.name;
            const catDesc = localizedCat ? localizedCat.description : category.description;

            return (
              <MechanicalPlate
                key={`${category.id}-${locale}`}
                as="article"
                serialCode={`0${idx + 1}`}
                label={`${category.skills.length} ${copy.componentsUnit}`}
                variant={isIsolated ? 'brass' : 'elevated'}
                className={`transition-opacity duration-200 ${
                  isDimmed ? 'opacity-45' : 'opacity-100'
                }`}
              >
                <div className="p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-serif text-xl font-bold text-foreground sm:text-2xl">
                      {catName}
                    </h3>
                    <button
                      type="button"
                      onClick={() =>
                        handleSelectSubsystem(selectedIdx === idx ? null : idx)
                      }
                      className="min-h-[44px] shrink-0 rounded-machined border border-[var(--border-subtle)] bg-background px-3 py-1.5 font-mono text-xs text-gold transition hover:border-gold"
                    >
                      {isIsolated ? copy.resetBtn : copy.isolateBtn}
                    </button>
                  </div>

                  {catDesc && (
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {catDesc}
                    </p>
                  )}

                  <ul className="mt-4 space-y-2.5 border-t border-[var(--border-subtle)] pt-4">
                    {category.skills.map((skill) => {
                      const localizedSkill = copy.localizedSkills[skill.name];
                      const skillDesc = localizedSkill?.description || skill.description;
                      const skillContext = localizedSkill?.context || skill.exposure_context;

                      return (
                        <li
                          key={skill.id}
                          className="rounded-machined border border-[var(--border-subtle)] bg-background p-3"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-xs font-semibold text-foreground sm:text-sm">
                              {skill.name}
                            </span>
                            <span className="font-mono text-[11px] text-gold">
                              {copy.exploredBadge}
                            </span>
                          </div>
                          {skillDesc && (
                            <p className="mt-1 text-xs leading-relaxed text-muted">
                              {skillDesc}
                            </p>
                          )}
                          {skillContext && (
                            <p className="mt-1.5 text-xs text-foreground/85">
                              <span className="text-muted">{copy.contextPrefix}</span>
                              {skillContext}
                            </p>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </MechanicalPlate>
            );
          })}
        </div>
      )}
    </section>
  );
}
