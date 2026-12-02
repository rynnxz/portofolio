'use client';

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import {
  useDevice3DCapability,
  useReducedMotion,
} from '@/hooks/use-reduced-motion';
import { MechanicalBlueprintFallback } from '@/components/3d/blueprint-fallback';
import { ScrollytellingController } from '@/components/animations/scrollytelling-controller';
import { InstrumentHeader } from './instrument-header';
import { HeroSection } from './hero-section';
import { AboutSection } from './about-section';
import { SkillsSection } from './skills-section';
import { ProjectsSection } from './projects-section';
import { ExperimentsSection } from './experiments-section';
import { JourneySection } from './journey-section';
import { ContactSection } from './contact-section';
import type { PortfolioDataset } from '@/types/cms';

const LazyMechanicalCanvas = dynamic(
  () =>
    import('@/components/3d/mechanical-assembly-canvas').then(
      (mod) => mod.MechanicalAssemblyCanvas
    ),
  {
    ssr: false,
    loading: () => <MechanicalBlueprintFallback />,
  }
);

interface PortfolioExperienceProps {
  dataset: PortfolioDataset;
}

export function PortfolioExperience({ dataset }: PortfolioExperienceProps) {
  const reducedMotion = useReducedMotion();
  const { ready, webglSupported, recommended3D } =
    useDevice3DCapability(reducedMotion);

  const [userOverride3D, setUserOverride3D] = useState<boolean | null>(null);
  const [mount3DReady, setMount3DReady] = useState(false);

  const allow3DFromCms = dataset.siteSettings.enable_3d_scene;
  const effective3D =
    allow3DFromCms &&
    webglSupported &&
    (userOverride3D !== null ? userOverride3D : recommended3D);

  // Defer WebGL initialization until after initial paint so hero LCP is not blocked
  useEffect(() => {
    if (!ready || !effective3D) {
      setMount3DReady(false);
      return;
    }

    const idleWindow = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (idleWindow.requestIdleCallback) {
      const id = idleWindow.requestIdleCallback(
        () => setMount3DReady(true),
        { timeout: 350 }
      );
      return () => idleWindow.cancelIdleCallback?.(id);
    }

    const timer = window.setTimeout(() => setMount3DReady(true), 220);
    return () => window.clearTimeout(timer);
  }, [ready, effective3D]);

  const handleToggle3D = () => {
    setUserOverride3D((prev) => {
      const current = prev !== null ? prev : recommended3D;
      return !current;
    });
  };

  const totalSkillsCount = dataset.skillCategories.reduce(
    (sum, cat) => sum + cat.skills.length,
    0
  );

  return (
    <div className="relative min-h-dvh overflow-x-hidden">
      <ScrollytellingController
        reducedMotion={reducedMotion}
        active={effective3D}
      />

      {effective3D && mount3DReady ? (
        <LazyMechanicalCanvas
          reducedMotion={reducedMotion}
          webglSupported={webglSupported}
        />
      ) : (
        <MechanicalBlueprintFallback />
      )}

      <InstrumentHeader
        siteName={dataset.siteSettings.site_name}
        navigationItems={dataset.siteSettings.navigation_items}
        isPreviewMode={dataset.isPreviewMode}
        scene3DEnabled={effective3D}
        onToggleScene3D={handleToggle3D}
      />

      <main id="main-content" className="relative z-10">
        <HeroSection
          profile={dataset.profile}
          siteSettings={dataset.siteSettings}
          projectCount={dataset.projects.length}
          skillCount={totalSkillsCount}
        />
        <AboutSection profile={dataset.profile} />
        <SkillsSection
          categories={dataset.skillCategories}
          proficiencyNote={dataset.profile.proficiency_note}
        />
        <ProjectsSection projects={dataset.projects} />
        <ExperimentsSection experiments={dataset.experiments} />
        <JourneySection
          education={dataset.education}
          experiences={dataset.experiences}
        />
        <ContactSection
          profile={dataset.profile}
          socialLinks={dataset.socialLinks}
        />
      </main>
    </div>
  );
}
