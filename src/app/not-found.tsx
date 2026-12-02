import React from 'react';
import Link from 'next/link';
import { BrandMark } from '@/components/ui/brand-mark';

export default function NotFoundPage() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-background px-4 text-center text-foreground">
      <div className="max-w-lg rounded-machined border border-gold/60 bg-surface p-8 shadow-plate">
        <div className="mb-4 flex justify-center">
          <BrandMark size={40} />
        </div>
        <p className="font-mono text-xs uppercase tracking-wider text-gold">
          404 / HALAMAN TIDAK DITEMUKAN
        </p>
        <h1 className="mt-2 font-serif text-3xl font-bold text-foreground">
          Halaman yang Kamu Cari Tidak Ada
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Tautan mungkin sudah berubah, belum dipublikasikan, atau alamat URL keliru.
        </p>
        <div className="mt-6 flex justify-center">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center rounded-machined border border-gold bg-gold px-5 py-2 font-mono text-xs font-semibold text-obsidian transition hover:bg-gold-bright"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    </div>
  );
}
