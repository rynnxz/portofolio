'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { BrandMark } from '@/components/ui/brand-mark';
import { MechanicalPlate } from '@/components/ui/mechanical-plate';
import { isSupabaseConfigured } from '@/lib/supabase/client';

export default function AdminLoginPage() {
  const router = useRouter();
  const supabaseReady = isSupabaseConfigured();
  const [email, setEmail] = useState('akbarriansyah339@gmail.com');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    try {
      const res = await fetch('/api/auth/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'login',
          email,
          password,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Authentication rejected.');
      } else {
        router.push('/admin');
        router.refresh();
      }
    } catch {
      setErrorMsg('Network failure while verifying credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-dvh flex-col justify-between bg-background px-4 py-10 text-foreground sm:px-6">
      <div className="mx-auto w-full max-w-6xl">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center rounded-machined border border-[var(--border-subtle)] bg-surface px-4 py-2 font-mono text-xs text-foreground transition hover:border-gold hover:text-gold"
        >
          Kembali ke Portofolio
        </Link>
      </div>

      <main className="mx-auto my-auto w-full max-w-md py-8">
        <MechanicalPlate
          serialCode="ADMIN"
          label={supabaseReady ? 'SUPABASE AUTH' : 'MODE LOKAL'}
          variant="brass"
        >
          <div className="p-6 sm:p-8">
            <div className="mb-4 flex items-center gap-3">
              <BrandMark size={36} />
              <p className="font-mono text-xs uppercase tracking-wider text-gold">
                Akbar Riansyah / CMS
              </p>
            </div>
            <h1 className="font-serif text-3xl font-bold text-foreground">
              Masuk Panel Admin
            </h1>
            <p className="mt-2 text-xs leading-relaxed text-muted">
              Akses ke `/admin` terbatas untuk email admin yang terdaftar di{' '}
              <code className="text-foreground">public.admin_users</code> atau{' '}
              <code className="text-foreground">ADMIN_ALLOWED_EMAILS</code>.
            </p>

            {!supabaseReady && (
              <div className="mt-4 rounded-machined border border-gold/60 bg-background p-3.5 text-xs text-foreground">
                <div className="font-mono font-semibold text-gold">
                  MODE LOKAL AKTIF
                </div>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  Kredensial Supabase belum diisi di `.env.local`. Masuk dengan email admin terdaftar
                  dan kata sandi minimal 6 karakter untuk menguji CMS secara lokal.
                </p>
              </div>
            )}

            {errorMsg && (
              <div
                role="alert"
                className="mt-4 rounded-machined border border-copper bg-copper px-4 py-3 font-mono text-xs text-ivory"
              >
                ACCESS DENIED: {errorMsg}
              </div>
            )}

            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="admin-email"
                  className="block font-mono text-xs uppercase text-foreground"
                >
                  Administrator Email *
                </label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="akbarriansyah339@gmail.com"
                  className="mt-1.5 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3.5 py-2 text-sm text-foreground focus:border-gold"
                />
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="block font-mono text-xs uppercase text-foreground"
                >
                  {supabaseReady ? 'Kata Sandi *' : 'Kata Sandi Lokal (min. 6 karakter) *'}
                </label>
                <input
                  id="admin-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan kata sandi"
                  className="mt-1.5 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3.5 py-2 text-sm text-foreground focus:border-gold"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex min-h-[48px] w-full items-center justify-center rounded-machined border border-gold bg-gold px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-obsidian transition hover:bg-gold-bright disabled:opacity-60"
              >
                {loading ? 'Memverifikasi...' : 'Masuk ke Admin'}
              </button>
            </form>
          </div>
        </MechanicalPlate>
      </main>

      <div className="mx-auto w-full max-w-6xl text-center font-mono text-xs text-muted">
        Protected by Supabase Row Level Security (RLS) &amp; Server-Side Zod Validation
      </div>
    </div>
  );
}
