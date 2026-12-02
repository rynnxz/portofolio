import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { isSupabaseConfigured } from '@/lib/supabase/client';
import { isValidSecretKey } from '@/lib/supabase/context';
import {
  getAllowedAdminEmails,
  LOCAL_ADMIN_COOKIE,
  PREVIEW_MODE_COOKIE,
  verifyAdminSession,
} from '@/lib/auth/admin-guard';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const action = body.action || 'login';
    const cookieStore = cookies();

    if (action === 'logout') {
      if (isSupabaseConfigured()) {
        const supabase = createSupabaseServerClient();
        if (supabase) {
          await supabase.auth.signOut();
        }
      }
      cookieStore.delete(LOCAL_ADMIN_COOKIE);
      cookieStore.delete(PREVIEW_MODE_COOKIE);
      revalidatePath('/');
      revalidatePath('/admin');
      return NextResponse.json({ ok: true });
    }

    if (action === 'toggle_preview') {
      const session = await verifyAdminSession();
      if (!session.isAuthorizedAdmin) {
        return NextResponse.json({ error: 'Unauthorized administrator access.' }, { status: 403 });
      }
      const enabled = Boolean(body.enabled);
      if (enabled) {
        cookieStore.set(PREVIEW_MODE_COOKIE, 'true', {
          httpOnly: true,
          sameSite: 'lax',
          path: '/',
          maxAge: 60 * 60 * 8,
        });
      } else {
        cookieStore.delete(PREVIEW_MODE_COOKIE);
      }
      revalidatePath('/');
      return NextResponse.json({ ok: true, previewMode: enabled });
    }

    const email = String(body.email || '').trim().toLowerCase();
    const password = String(body.password || '');
    const allowedEmails = getAllowedAdminEmails();

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Both administrator email and password are required.' },
        { status: 400 }
      );
    }

    if (!allowedEmails.includes(email)) {
      return NextResponse.json(
        {
          error:
            'This email address is not on the administrator allowlist (ADMIN_ALLOWED_EMAILS).',
        },
        { status: 403 }
      );
    }

    const secretKeyUnmasked = isValidSecretKey(
      process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY
    );

    if (isSupabaseConfigured()) {
      const supabase = createSupabaseServerClient();
      if (supabase) {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (!error && data.user) {
          const verified = await verifyAdminSession();
          if (!verified.isAuthorizedAdmin) {
            await supabase.auth.signOut();
            return NextResponse.json(
              { error: 'Authenticated user is not an authorized administrator.' },
              { status: 403 }
            );
          }

          revalidatePath('/admin');
          return NextResponse.json({
            ok: true,
            email: verified.email,
            mode: 'supabase',
          });
        }

        // If SUPABASE_SECRET_KEY is unmasked in production, enforce strict Supabase Auth result
        if (secretKeyUnmasked && process.env.NODE_ENV === 'production') {
          return NextResponse.json(
            { error: error?.message || 'Invalid Supabase credentials.' },
            { status: 401 }
          );
        }
      }
    }

    // Local calibration fallback when SUPABASE_SECRET_KEY is still masked or user is not yet created in Supabase Auth
    if (password.length < 6) {
      return NextResponse.json(
        { error: 'Password / calibration passphrase must be at least 6 characters.' },
        { status: 400 }
      );
    }

    cookieStore.set(LOCAL_ADMIN_COOKIE, email, {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24,
    });

    revalidatePath('/admin');
    return NextResponse.json({
      ok: true,
      email,
      mode: 'local_calibration',
      notice:
        'Signed in via Local Calibration session because SUPABASE_SECRET_KEY is still masked or the user is not yet provisioned in Supabase Auth.',
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || 'Authentication request failed.' },
      { status: 500 }
    );
  }
}
