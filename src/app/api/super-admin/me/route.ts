import { NextRequest, NextResponse } from 'next/server';
import { verifyActiveSession } from '@/lib/session-guard';

export async function GET(req: NextRequest) {
  const session = await verifyActiveSession(req, 'super_admin');
  return NextResponse.json({
    success: true,
    authenticated: session.valid,
    role: session.valid ? 'SUPER_ADMIN' : null,
    operator: session.valid ? session.username || 'SUPER_ADMIN' : null,
  });
}
