'use client';

import { useEffect, useState } from 'react';

export function useReducedMotion(): boolean {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const listener = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };

    mediaQuery.addEventListener('change', listener);
    return () => mediaQuery.removeEventListener('change', listener);
  }, []);

  return prefersReducedMotion;
}

export function useWebGLSupport(): boolean {
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl =
        canvas.getContext('webgl2') ||
        canvas.getContext('webgl') ||
        canvas.getContext('experimental-webgl');
      setSupported(Boolean(gl));
    } catch {
      setSupported(false);
    }
  }, []);

  return supported;
}

/**
 * Recommends whether 3D WebGL should start enabled by default.
 * Defaults to lightweight 2D blueprint on mobile screens, data-saver connections,
 * reduced-motion preferences, or low-core hardware while still allowing manual opt-in.
 */
export function useDevice3DCapability(reducedMotion: boolean): {
  ready: boolean;
  webglSupported: boolean;
  recommended3D: boolean;
} {
  const [state, setState] = useState({
    ready: false,
    webglSupported: false,
    recommended3D: false,
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;

    let webglSupported = false;
    try {
      const canvas = document.createElement('canvas');
      const gl =
        canvas.getContext('webgl2') ||
        canvas.getContext('webgl') ||
        canvas.getContext('experimental-webgl');
      webglSupported = Boolean(gl);
    } catch {
      webglSupported = false;
    }

    const isDesktopViewport = window.matchMedia('(min-width: 768px)').matches;
    const nav = navigator as Navigator & {
      deviceMemory?: number;
      connection?: { saveData?: boolean };
    };
    const saveData = Boolean(nav.connection?.saveData);
    const cores = nav.hardwareConcurrency ?? 4;
    const memory = nav.deviceMemory ?? 4;

    const recommended3D =
      webglSupported &&
      !reducedMotion &&
      isDesktopViewport &&
      !saveData &&
      cores >= 4 &&
      memory >= 4;

    setState({
      ready: true,
      webglSupported,
      recommended3D,
    });
  }, [reducedMotion]);

  return state;
}
