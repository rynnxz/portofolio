'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { BrandMark } from '@/components/ui/brand-mark';
import { ScrollProgressBar } from '@/components/ui/scroll-progress-bar';
import { UI_COPY, useLanguage } from '@/lib/i18n/language-context';
import type { NavigationItem } from '@/types/cms';

interface InstrumentHeaderProps {
  siteName: string;
  navigationItems: NavigationItem[];
  isPreviewMode: boolean;
  scene3DEnabled: boolean;
  onToggleScene3D: () => void;
}

export function InstrumentHeader({
  siteName,
  navigationItems,
  isPreviewMode,
  scene3DEnabled,
  onToggleScene3D,
}: InstrumentHeaderProps) {
  const { locale, setLocale } = useLanguage();
  const copy = UI_COPY[locale].header;

  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('mm_theme') as 'dark' | 'light' | null;
    if (savedTheme === 'light' || savedTheme === 'dark') {
      setTheme(savedTheme);
      document.documentElement.classList.remove('dark', 'light');
      document.documentElement.classList.add(savedTheme);
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.classList.remove('dark', 'light');
    document.documentElement.classList.add(next);
    window.localStorage.setItem('mm_theme', next);
  };

  const disablePreviewMode = async () => {
    await fetch('/api/auth/session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'toggle_preview', enabled: false }),
    });
    window.location.reload();
  };

  return (
    /* Header is element 1 of 2 using backdrop-blur per R-10 */
    <header className="sticky top-0 z-50 border-b border-[var(--border-subtle)] bg-background/95 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-machined focus:bg-gold focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:font-semibold focus:text-obsidian"
      >
        {copy.skipToMain}
      </a>

      {isPreviewMode && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gold/50 bg-copper px-4 py-1.5 font-mono text-xs text-ivory">
          <span>
            {copy.previewBadge}: {copy.previewDesc}
          </span>
          <div className="flex items-center gap-3">
            <Link href="/admin" className="underline hover:text-gold">
              {copy.cmsButton}
            </Link>
            <button
              type="button"
              onClick={disablePreviewMode}
              className="rounded-machined border border-ivory/60 px-2.5 py-1 text-xs font-semibold hover:bg-obsidian"
            >
              {copy.exitPreview}
            </button>
          </div>
        </div>
      )}

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:gap-3 sm:px-6 sm:py-3">
        <Link
          href="#top"
          className="group flex min-h-[44px] min-w-0 items-center gap-2 rounded-machined py-0.5 focus-visible:outline-gold sm:gap-3"
        >
          <BrandMark size={34} className="transition-transform duration-200 group-hover:scale-[1.03] sm:h-9 sm:w-9" />
          <div className="min-w-0">
            <span className="block truncate font-serif text-sm font-bold leading-tight text-foreground sm:text-lg">
              Akbar Riansyah
            </span>
            <span className="block truncate font-mono text-[9px] tracking-wider text-muted sm:text-[10px]">
              {siteName}
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label={locale === 'id' ? 'Navigasi utama portofolio' : 'Primary portfolio navigation'}
          className="hidden items-center gap-1 lg:flex"
        >
          {navigationItems.map((item, idx) => {
            const localizedLabel = copy.nav[item.href] || item.label;
            const indexLabel = `0${idx + 1}`;
            return (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-machined px-3 py-2 font-mono text-xs text-foreground transition hover:bg-surface hover:text-gold"
              >
                <span className="text-[10px] text-gold">{indexLabel}</span>
                <span>{localizedLabel}</span>
              </a>
            );
          })}
        </nav>

        {/* Desktop utility controls */}
        <div className="hidden items-center gap-2 lg:flex">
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
                locale === 'id'
                  ? 'bg-gold text-obsidian'
                  : 'text-muted hover:text-foreground'
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLocale('en')}
              aria-pressed={locale === 'en'}
              className={`min-h-[36px] px-2.5 font-mono text-xs font-semibold transition ${
                locale === 'en'
                  ? 'bg-gold text-obsidian'
                  : 'text-muted hover:text-foreground'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleScene3D}
            aria-pressed={scene3DEnabled}
            aria-label={copy.sceneAriaLabel}
            className="min-h-[36px] rounded-machined border border-[var(--border-subtle)] bg-surface px-3 font-mono text-xs text-foreground transition hover:border-gold"
          >
            {scene3DEnabled ? copy.sceneOn : copy.sceneLite}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={copy.themeAriaLabel}
            className="min-h-[36px] rounded-machined border border-[var(--border-subtle)] bg-surface px-3 font-mono text-xs text-foreground transition hover:border-gold"
          >
            {theme === 'dark' ? copy.themeDark : copy.themeLight}
          </button>
        </div>

        {/* Mobile and tablet controls (minimum 44x44px tap targets per R-03) */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => setLocale(locale === 'id' ? 'en' : 'id')}
            aria-label={locale === 'id' ? 'Ganti bahasa ke Inggris' : 'Switch language to Indonesian'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-machined border border-gold/70 bg-surface px-2 font-mono text-xs font-bold text-gold transition hover:bg-gold hover:text-obsidian"
          >
            {locale === 'id' ? 'ID' : 'EN'}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={copy.themeAriaLabel}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-machined border border-[var(--border-subtle)] bg-surface px-2 font-mono text-xs text-foreground hover:border-gold"
          >
            {theme === 'dark' ? copy.themeLight : copy.themeDark}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-instrument-menu"
            className="inline-flex min-h-[44px] items-center rounded-machined border border-gold bg-surface px-3 py-2 font-mono text-xs font-semibold text-foreground hover:bg-gold hover:text-obsidian"
          >
            <span>{mobileMenuOpen ? copy.menuClose : copy.menuOpen}</span>
          </button>
        </div>
      </div>

      <ScrollProgressBar />

      {mobileMenuOpen && (
        <nav
          id="mobile-instrument-menu"
          aria-label={locale === 'id' ? 'Navigasi menu mobile' : 'Mobile navigation menu'}
          className="border-t border-[var(--border-subtle)] bg-surface px-4 py-4 shadow-plate lg:hidden"
        >
          <div className="mb-3 flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3 font-mono text-xs text-muted">
            <span>{locale === 'id' ? 'Mode tampilan grafis' : 'Graphics mode'}</span>
            <button
              type="button"
              onClick={onToggleScene3D}
              aria-pressed={scene3DEnabled}
              className="min-h-[44px] rounded-machined border border-[var(--border-subtle)] bg-background px-3.5 py-2 text-xs text-foreground hover:border-gold"
            >
              {scene3DEnabled ? copy.sceneOn : copy.sceneLite}
            </button>
          </div>

          <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {navigationItems.map((item, idx) => {
              const localizedLabel = copy.nav[item.href] || item.label;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex min-h-[48px] items-center justify-between rounded-machined border border-[var(--border-subtle)] bg-background px-4 py-2.5 font-mono text-xs font-medium text-foreground transition hover:border-gold"
                  >
                    <span>{localizedLabel}</span>
                    <span className="text-gold">0{idx + 1}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
