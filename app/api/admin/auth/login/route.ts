import { NextRequest, NextResponse } from 'next/server';
import { createAdminSessionToken, verifyAdminLogin } from '@/lib/server/admin-auth';

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { email?: unknown; password?: unknown };
    const email = typeof body.email === 'string' ? body.email : '';
    const password = typeof body.password === 'string' ? body.password : '';

    const verified = verifyAdminLogin(email, password);
    if (!verified.ok) {
      return NextResponse.json(
        { error: verified.error },
        { status: verified.status, headers: { 'Cache-Control': 'no-store' } }
      );
    }

    const session = createAdminSessionToken(verified.email);
    return NextResponse.json(
      {
        token: session.token,
        expiresAt: session.expiresAt,
        admin: { email: verified.email, label: 'Admin #01' },
      },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch {
    return NextResponse.json(
      { error: 'Unable to process sign-in request.' },
      { status: 400, headers: { 'Cache-Control': 'no-store' } }
    );
  }
}
