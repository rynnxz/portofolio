import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { contactMessageSchema } from '@/lib/validations/cms';
import { submitContactMessageRecord } from '@/lib/supabase/cms-service';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = contactMessageSchema.parse(body);

    const record = await submitContactMessageRecord(parsed);
    revalidatePath('/admin');

    return NextResponse.json({
      ok: true,
      receipt: {
        id: record.id.slice(0, 8).toUpperCase(),
        timestamp: record.created_at,
      },
    });
  } catch (err: any) {
    if (err?.name === 'ZodError') {
      return NextResponse.json(
        {
          error: err.issues?.[0]?.message || 'Please check your form inputs.',
          issues: err.issues,
        },
        { status: 422 }
      );
    }

    return NextResponse.json(
      { error: err?.message || 'Could not record message dispatch.' },
      { status: 500 }
    );
  }
}
