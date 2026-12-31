import { NextResponse } from 'next/server';
import { getAdminAuthMode } from '@/lib/server/admin-auth';

export async function GET() {
  const status = getAdminAuthMode();
  return NextResponse.json(status, {
    headers: { 'Cache-Control': 'no-store' },
  });
}
