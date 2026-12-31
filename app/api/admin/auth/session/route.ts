import { NextRequest, NextResponse } from 'next/server';
import {
  extractBearerToken,
  revokeAdminSessionToken,
  verifyAdminSessionToken,
} from '@/lib/server/admin-auth';

export async function GET(req: NextRequest) {
  const token = extractBearerToken(req.headers.get('authorization'));
  const session = verifyAdminSessionToken(token);
  if (!session) {
    return NextResponse.json(
      { authenticated: false },
      { status: 401, headers: { 'Cache-Control': 'no-store' } }
    );
  }
  return NextResponse.json(
    {
      authenticated: true,
      admin: { email: session.email, label: 'Admin #01' },
      expiresAt: session.exp,
    },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}

export async function POST(req: NextRequest) {
  const token = extractBearerToken(req.headers.get('authorization'));
  revokeAdminSessionToken(token);
  return NextResponse.json(
    { ok: true },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}
