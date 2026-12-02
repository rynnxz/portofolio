import { createServerClient } from '@supabase/ssr';
import { createAdminClient, createContextClient } from '@supabase/server/core';
import { cookies } from 'next/headers';
import { getSupabasePublicConfig, isSupabaseConfigured } from './client';
import { isValidSecretKey, resolveNextSupabaseEnv } from './context';

export function createSupabaseServerClient() {
  if (!isSupabaseConfigured()) {
    return null;
  }

  const { url, publishableKey } = getSupabasePublicConfig();
  const cookieStore = cookies();

  return createServerClient(url, publishableKey, {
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
          // Ignored when called from a Server Component render pass
        }
      },
    },
  });
}

// Server-only administrative client powered by @supabase/server/core; never import into Client Components
export function createSupabaseServiceClient() {
  if (!isSupabaseConfigured()) {
    return null;
  }

  const rawSecretKey =
    process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
  const env = resolveNextSupabaseEnv();

  if (isValidSecretKey(rawSecretKey) && env.secretKeys?.default) {
    return createAdminClient({ env });
  }

  // Fallback to publishable context client if SUPABASE_SECRET_KEY is still masked
  if (env.url && env.publishableKeys?.default) {
    return createContextClient({
      auth: { token: null },
      env,
    });
  }

  return null;
}
