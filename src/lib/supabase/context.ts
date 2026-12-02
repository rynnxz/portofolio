import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import {
  verifyCredentials,
  createContextClient,
  createAdminClient,
  resolveEnv,
} from '@supabase/server/core';
import type {
  AuthModeWithKey,
  SupabaseContext,
  SupabaseEnv,
} from '@supabase/server';

export function isValidSecretKey(key: string | undefined): boolean {
  if (!key) return false;
  if (key.includes('\u2022') || key.includes('your-') || key.includes('replace_with')) {
    return false;
  }
  return key.startsWith('sb_secret_') || key.length > 25;
}

export function resolveNextSupabaseEnv(): Partial<SupabaseEnv> {
  const url =
    process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const publishableKey =
    process.env.SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const rawSecretKey =
    process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
  const secretKey = isValidSecretKey(rawSecretKey) ? rawSecretKey : undefined;
  const jwksUrl = process.env.SUPABASE_JWKS_URL;

  const { data: resolved } = resolveEnv({
    url: url ?? undefined,
    publishableKeys: publishableKey ? { default: publishableKey } : {},
    secretKeys: secretKey ? { default: secretKey } : {},
    jwks: jwksUrl ? new URL(jwksUrl) : undefined,
  });

  if (resolved) {
    return resolved;
  }

  return {
    url: url ?? undefined,
    publishableKeys: publishableKey ? { default: publishableKey } : {},
    secretKeys: secretKey ? { default: secretKey } : {},
    jwks: jwksUrl ? new URL(jwksUrl) : null,
  };
}

export async function createSupabaseContext(
  options: { auth?: AuthModeWithKey | AuthModeWithKey[] } = { auth: 'user' }
): Promise<
  { data: SupabaseContext; error: null } | { data: null; error: Error }
> {
  const env = resolveNextSupabaseEnv();

  if (!env.url || !env.publishableKeys?.default) {
    return {
      data: null,
      error: new Error('Missing SUPABASE_URL or SUPABASE_PUBLISHABLE_KEY'),
    };
  }

  const cookieStore = cookies();
  const ssrClient = createServerClient(
    env.url,
    env.publishableKeys.default,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet: Array<{ name: string; value: string; options?: any }>) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // Handled by middleware when rendered inside a Server Component
          }
        },
      },
    }
  );

  const {
    data: { session },
  } = await ssrClient.auth.getSession();
  const token = session?.access_token ?? null;

  const { data: auth, error } = await verifyCredentials(
    { token, apikey: env.publishableKeys.default },
    { auth: options.auth ?? 'user', env }
  );

  if (error || !auth) {
    return {
      data: null,
      error: error ?? new Error('Failed to verify Supabase credentials'),
    };
  }

  const supabase = createContextClient({
    auth: { token: auth.token },
    env,
  });

  const supabaseAdmin = env.secretKeys?.default
    ? createAdminClient({ env })
    : supabase;

  return {
    data: {
      supabase,
      supabaseAdmin,
      userClaims: auth.userClaims,
      jwtClaims: auth.jwtClaims,
      authMode: auth.authMode,
    },
    error: null,
  };
}
