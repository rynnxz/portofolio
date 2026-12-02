import React from 'react';
import { redirect } from 'next/navigation';
import { isCmsPreviewEnabled, verifyAdminSession } from '@/lib/auth/admin-guard';
import { getPortfolioDataset } from '@/lib/supabase/cms-service';
import { AdminDashboardClient } from '@/components/admin/admin-dashboard-client';

export const dynamic = 'force-dynamic';

export default async function AdminDashboardPage() {
  const session = await verifyAdminSession();

  if (!session.isAuthenticated || !session.isAuthorizedAdmin) {
    redirect('/admin/login');
  }

  const dataset = await getPortfolioDataset({ includeUnpublished: true });
  const previewMode = isCmsPreviewEnabled();

  return (
    <AdminDashboardClient
      initialDataset={dataset}
      adminEmail={session.email || 'akbarriansyah339@gmail.com'}
      authMode={session.mode}
      initialPreviewMode={previewMode}
    />
  );
}
