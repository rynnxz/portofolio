'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { updateMechanicalState } from '@/lib/utils/mechanical-state';

export function ScrollytellingController({
  reducedMotion,
  active,
}: {
  reducedMotion: boolean;
  active: boolean;
}) {
  useEffect(() => {
    if (typeof window === 'undefined' || !active) return;

    gsap.registerPlugin(ScrollTrigger);

    let lenis: Lenis | null = null;
    let tickerCallback: ((time: number) => void) | null = null;

    const isFinePointer = window.matchMedia('(pointer: fine)').matches;

    if (!reducedMotion && isFinePointer) {
      lenis = new Lenis({
        duration: 0.95,
        smoothWheel: true,
        syncTouch: false,
      });

      lenis.on('scroll', ScrollTrigger.update);

      // Single rAF clock via gsap.ticker avoids running two competing animation loops
      tickerCallback = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tickerCallback);
      gsap.ticker.lagSmoothing(0);
    }

    const computeNarrativeFromProgress = (progress: number) => {
      let stage: 1 | 2 | 3 | 4 | 5 | 6 | 7 = 1;
      let stageLabel = '01 / Beranda';
      let explosionFactor = 0;
      let inventionFocusFactor = 0;
      let cameraZ = 7.2;
      let cameraY = 0.2;
      let cameraX = 0;

      if (progress < 0.06) {
        stage = 1;
        stageLabel = '01 / Beranda';
        cameraZ = 7.2 - progress * 8;
      } else if (progress < 0.2) {
        stage = 2;
        stageLabel = '02 / Tentang';
        const local = (progress - 0.06) / 0.14;
        cameraZ = 6.7 - local * 1.1;
        cameraX = local * 0.6;
      } else if (progress < 0.34) {
        stage = 3;
        stageLabel = '03 / Profil';
        const local = (progress - 0.2) / 0.14;
        cameraZ = 5.6 - local * 0.8;
        cameraX = 0.6 - local * 0.6;
        cameraY = 0.2 - local * 0.2;
      } else if (progress < 0.54) {
        stage = 4;
        stageLabel = '04 / Keahlian';
        const local = (progress - 0.34) / 0.2;
        explosionFactor = Math.min(1, local * 1.25);
        cameraZ = 4.8 + local * 0.9;
        cameraY = local * 0.35;
      } else if (progress < 0.68) {
        stage = 5;
        stageLabel = '05 / Proyek';
        const local = (progress - 0.54) / 0.14;
        explosionFactor = Math.max(0.25, 1 - local * 0.75);
        cameraZ = 5.7 + local * 0.5;
      } else if (progress < 0.86) {
        stage = 6;
        stageLabel = '06 / Eksperimen';
        const local = (progress - 0.68) / 0.18;
        explosionFactor = Math.max(0, 0.25 - local * 0.25);
        inventionFocusFactor = Math.sin(local * Math.PI);
        cameraZ = 6.2 + local * 0.4;
        cameraX = -0.85 * Math.sin(local * Math.PI);
      } else {
        stage = 7;
        stageLabel = '07 / Kontak';
        explosionFactor = 0;
        inventionFocusFactor = 0;
        cameraZ = 6.8;
        cameraX = 0;
        cameraY = 0;
      }

      updateMechanicalState({
        scrollProgress: progress,
        stage,
        stageLabel,
        gearAngle: progress * Math.PI * 8,
        explosionFactor,
        inventionFocusFactor,
        cameraZ,
        cameraY,
        cameraX,
      });
    };

    const trigger = ScrollTrigger.create({
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      scrub: reducedMotion ? false : 0.4,
      onUpdate: (self) => {
        computeNarrativeFromProgress(self.progress);
      },
    });

    computeNarrativeFromProgress(0);

    return () => {
      trigger.kill();
      if (tickerCallback) {
        gsap.ticker.remove(tickerCallback);
      }
      if (lenis) lenis.destroy();
    };
  }, [reducedMotion, active]);

  return null;
}
