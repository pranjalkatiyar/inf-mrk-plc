import { NextRequest, NextResponse } from 'next/server';
import {
  claimInitialAdminCredential,
  createAdminSessionToken,
} from '@/lib/server/admin-auth';

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { email?: unknown; password?: unknown };
    const email = typeof body.email === 'string' ? body.email : '';
    const password = typeof body.password === 'string' ? body.password : '';

    const claimed = claimInitialAdminCredential(email, password);
    if (!claimed.ok) {
      return NextResponse.json(
        { error: claimed.error },
        { status: claimed.status, headers: { 'Cache-Control': 'no-store' } }
      );
    }

    const session = createAdminSessionToken(claimed.email);
    return NextResponse.json(
      {
        token: session.token,
        expiresAt: session.expiresAt,
        admin: { email: claimed.email, label: 'Admin #01' },
      },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch {
    return NextResponse.json(
      { error: 'Unable to complete admin setup.' },
      { status: 400, headers: { 'Cache-Control': 'no-store' } }
    );
  }
}
