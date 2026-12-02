import { cookies } from 'next/headers';
import { createSupabaseServerClient, createSupabaseServiceClient } from '@/lib/supabase/server';
import { createSupabaseContext } from '@/lib/supabase/context';
import { isSupabaseConfigured } from '@/lib/supabase/client';

export const LOCAL_ADMIN_COOKIE = 'mm_admin_calibration_session';
export const PREVIEW_MODE_COOKIE = 'mm_cms_preview_mode';

export interface AdminSessionInfo {
  isAuthenticated: boolean;
  isAuthorizedAdmin: boolean;
  email: string | null;
  mode: 'supabase' | 'local_calibration';
}

export function getAllowedAdminEmails(): string[] {
  const raw = process.env.ADMIN_ALLOWED_EMAILS || 'akbarriansyah339@gmail.com';
  return raw
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
}

export async function verifyAdminSession(): Promise<AdminSessionInfo> {
  const allowedEmails = getAllowedAdminEmails();
  const cookieStore = cookies();

  if (isSupabaseConfigured()) {
    // 1. Primary verification via @supabase/server/core verifyCredentials + JWKS
    const { data: ctx } = await createSupabaseContext({ auth: 'user' });

    if (ctx && ctx.userClaims?.email) {
      const normalizedEmail = ctx.userClaims.email.toLowerCase();
      const isAllowlistedByEnv = allowedEmails.includes(normalizedEmail);
      const hasAdminMetadata = ctx.userClaims.appMetadata?.role === 'admin';

      let isAllowlistedInDb = false;
      try {
        const { data: adminRow } = await ctx.supabaseAdmin
          .from('admin_users')
          .select('id, is_active')
          .eq('email', normalizedEmail)
          .eq('is_active', true)
          .maybeSingle();

        if (adminRow) {
          isAllowlistedInDb = true;
        }
      } catch {
        // Ignore if table is not yet migrated
      }

      return {
        isAuthenticated: true,
        isAuthorizedAdmin: isAllowlistedByEnv || hasAdminMetadata || isAllowlistedInDb,
        email: ctx.userClaims.email,
        mode: 'supabase',
      };
    }

    // 2. Fallback check via @supabase/ssr getUser()
    const supabase = createSupabaseServerClient();
    if (supabase) {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user?.email) {
        const normalizedEmail = user.email.toLowerCase();
        const isAllowlistedByEnv = allowedEmails.includes(normalizedEmail);
        const hasAdminMetadata = user.app_metadata?.role === 'admin';

        let isAllowlistedInDb = false;
        const serviceClient = createSupabaseServiceClient() ?? supabase;
        try {
          const { data: adminRow } = await serviceClient
            .from('admin_users')
            .select('id, is_active')
            .eq('email', normalizedEmail)
            .eq('is_active', true)
            .maybeSingle();
          if (adminRow) isAllowlistedInDb = true;
        } catch {
          // Ignore if table is not yet migrated
        }

        return {
          isAuthenticated: true,
          isAuthorizedAdmin: isAllowlistedByEnv || hasAdminMetadata || isAllowlistedInDb,
          email: user.email,
          mode: 'supabase',
        };
      }
    }
  }

  // Local calibration session cookie fallback (for local development or before first Supabase user is created)
  const localToken = cookieStore.get(LOCAL_ADMIN_COOKIE)?.value;
  if (localToken && allowedEmails.includes(localToken.toLowerCase())) {
    return {
      isAuthenticated: true,
      isAuthorizedAdmin: true,
      email: localToken.toLowerCase(),
      mode: 'local_calibration',
    };
  }

  return {
    isAuthenticated: false,
    isAuthorizedAdmin: false,
    email: null,
    mode: isSupabaseConfigured() ? 'supabase' : 'local_calibration',
  };
}

export function isCmsPreviewEnabled(): boolean {
  try {
    const cookieStore = cookies();
    return cookieStore.get(PREVIEW_MODE_COOKIE)?.value === 'true';
  } catch {
    return false;
  }
}
