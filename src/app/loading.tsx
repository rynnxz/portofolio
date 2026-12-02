import React from 'react';
import { BrandMark } from '@/components/ui/brand-mark';

export default function RootLoading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-dvh flex-col items-center justify-center bg-background px-4 text-center text-foreground"
    >
      <div className="w-full max-w-sm rounded-machined border border-gold/50 bg-surface p-8 shadow-plate">
        <div className="flex justify-center">
          <BrandMark size={44} />
        </div>
        <p className="mt-4 font-serif text-xl font-bold text-foreground">
          Memuat Portofolio
        </p>
        <p className="mt-1.5 text-xs text-muted">
          Menyiapkan data proyek dan profil Akbar Riansyah...
        </p>
      </div>
    </div>
  );
}
