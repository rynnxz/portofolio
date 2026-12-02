import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import fs from 'fs';
import path from 'path';
import { verifyAdminSession } from '@/lib/auth/admin-guard';
import { isSupabaseConfigured } from '@/lib/supabase/client';
import { createSupabaseServerClient, createSupabaseServiceClient } from '@/lib/supabase/server';
import {
  deleteMediaAssetRecord,
  getPortfolioDataset,
  saveMediaAssetRecord,
} from '@/lib/supabase/cms-service';
import { mediaUploadMetadataSchema } from '@/lib/validations/cms';

const ALLOWED_MIME_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/avif',
  'image/svg+xml',
];
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5MB

export async function POST(request: NextRequest) {
  const session = await verifyAdminSession();
  if (!session.isAuthorizedAdmin) {
    return NextResponse.json({ error: 'Unauthorized administrator access.' }, { status: 403 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get('file') as File | null;
    const altText = String(formData.get('alt_text') || '').trim();

    if (!file) {
      return NextResponse.json({ error: 'No image file provided.' }, { status: 400 });
    }

    if (!ALLOWED_MIME_TYPES.includes(file.type)) {
      return NextResponse.json(
        {
          error: `Unsupported file type (${file.type}). Allowed: JPEG, PNG, WebP, AVIF, SVG.`,
        },
        { status: 400 }
      );
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      return NextResponse.json(
        { error: 'File exceeds the 5MB maximum size limit.' },
        { status: 400 }
      );
    }

    const parsedMeta = mediaUploadMetadataSchema.parse({ alt_text: altText });
    const sanitizedName = file.name.replace(/[^a-zA-Z0-9._-]/g, '-').toLowerCase();
    const storagePath = `uploads/${Date.now()}-${sanitizedName}`;
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    let publicUrl = `/images/${storagePath}`;

    if (isSupabaseConfigured()) {
      const client = createSupabaseServiceClient() ?? createSupabaseServerClient();
      if (client) {
        const { error: uploadError } = await client.storage
          .from('portfolio-media')
          .upload(storagePath, buffer, {
            contentType: file.type,
            upsert: false,
          });

        if (uploadError) {
          return NextResponse.json({ error: uploadError.message }, { status: 500 });
        }

        const { data: urlData } = client.storage
          .from('portfolio-media')
          .getPublicUrl(storagePath);
        publicUrl = urlData.publicUrl;
      }
    } else {
      // Save into public/images/uploads for local development preview
      const uploadDir = path.join(process.cwd(), 'public', 'images', 'uploads');
      try {
        fs.mkdirSync(uploadDir, { recursive: true });
        const fileNameOnDisk = path.basename(storagePath);
        fs.writeFileSync(path.join(uploadDir, fileNameOnDisk), buffer);
        publicUrl = `/images/uploads/${fileNameOnDisk}`;
      } catch {
        // Fallback to data URI if filesystem is read-only
        publicUrl = `data:${file.type};base64,${buffer.toString('base64')}`;
      }
    }

    const saved = await saveMediaAssetRecord({
      file_name: sanitizedName,
      storage_path: storagePath,
      public_url: publicUrl,
      mime_type: file.type,
      size_bytes: file.size,
      alt_text: parsedMeta.alt_text,
      width: 1200,
      height: 750,
    });

    revalidatePath('/');
    revalidatePath('/admin');

    const dataset = await getPortfolioDataset({ includeUnpublished: true });
    return NextResponse.json({ ok: true, asset: saved, dataset });
  } catch (err: any) {
    if (err?.name === 'ZodError') {
      return NextResponse.json(
        { error: err.issues?.[0]?.message || 'Invalid media metadata.' },
        { status: 422 }
      );
    }
    return NextResponse.json(
      { error: err?.message || 'Media upload failed.' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  const session = await verifyAdminSession();
  if (!session.isAuthorizedAdmin) {
    return NextResponse.json({ error: 'Unauthorized administrator access.' }, { status: 403 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) {
      return NextResponse.json({ error: 'Media asset ID is required.' }, { status: 400 });
    }

    const current = await getPortfolioDataset({ includeUnpublished: true });
    const target = current.mediaAssets.find((a) => a.id === id);

    if (target) {
      const inUseByProject = current.projects.some(
        (p) =>
          p.cover_image === target.public_url || p.gallery.includes(target.public_url)
      );
      const inUseByProfile = current.profile.avatar_url === target.public_url;

      if (inUseByProject || inUseByProfile) {
        return NextResponse.json(
          {
            error:
              'Cannot delete this image while it is actively assigned to a project or profile.',
          },
          { status: 409 }
        );
      }
    }

    await deleteMediaAssetRecord(id);
    revalidatePath('/');
    revalidatePath('/admin');

    const dataset = await getPortfolioDataset({ includeUnpublished: true });
    return NextResponse.json({ ok: true, dataset });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || 'Failed to delete media asset.' },
      { status: 500 }
    );
  }
}
