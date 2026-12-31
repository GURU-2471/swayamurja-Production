import { NextRequest, NextResponse } from 'next/server';
import { verifyActiveSession } from '@/lib/session-guard';

export async function GET(req: NextRequest) {
  const session = await verifyActiveSession(req, 'admin');
  return NextResponse.json({
    success: true,
    authenticated: session.valid,
    isSuperAdmin: session.valid && session.role === 'super_admin',
  });
}
