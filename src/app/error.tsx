'use client';

import React from 'react';
import Link from 'next/link';
import { BrandMark } from '@/components/ui/brand-mark';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div
      role="alert"
      className="flex min-h-dvh flex-col items-center justify-center bg-background px-4 text-center text-foreground"
    >
      <div className="max-w-lg rounded-machined border border-copper bg-surface p-8 shadow-plate">
        <div className="mb-4 flex justify-center">
          <BrandMark size={40} />
        </div>
        <p className="font-mono text-xs uppercase tracking-wider text-gold">
          TERJADI KENDALA
        </p>
        <h1 className="mt-2 font-serif text-3xl font-bold text-foreground">
          Halaman Gagal Dimuat
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          {error.message || 'Terjadi kesalahan tak terduga saat memuat halaman ini.'}
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex min-h-[44px] items-center rounded-machined border border-gold bg-gold px-5 py-2 font-mono text-xs font-semibold text-obsidian transition hover:bg-gold-bright"
          >
            Coba Lagi
          </button>
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center rounded-machined border border-[var(--border-subtle)] bg-background px-5 py-2 font-mono text-xs text-foreground transition hover:border-gold"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    </div>
  );
}
