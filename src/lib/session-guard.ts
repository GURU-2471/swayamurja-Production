import { NextRequest } from 'next/server';
import { prisma } from '@/lib/db';
import { getAuthenticatedSessionDetails } from '@/lib/auth';

/**
 * Verifies a signed session cookie against PostgreSQL so account freezes and
 * password resets permanently invalidate old cookies even across server restarts
 * or multi-instance serverless deployments.
 */
export async function verifyActiveSession(
  req: NextRequest,
  requiredRole: 'admin' | 'super_admin' = 'admin',
  preferredPortal?: 'admin' | 'super_admin'
): Promise<{ valid: boolean; role: 'admin' | 'super_admin' | null; username: string | null }> {
  const details = getAuthenticatedSessionDetails(req, preferredPortal);
  if (!details) {
    return { valid: false, role: null, username: null };
  }

  if (requiredRole === 'super_admin' && details.role !== 'super_admin') {
    return { valid: false, role: null, username: null };
  }

  try {
    const user = await prisma.user.findUnique({
      where: { username: details.username },
      select: {
        isActive: true,
        tokenValidAfter: true,
        role: { select: { roleCode: true } },
      },
    });

    if (!user || !user.isActive) {
      return { valid: false, role: null, username: null };
    }

    if (requiredRole === 'super_admin' && user.role.roleCode !== 'SUPER_ADMIN') {
      return { valid: false, role: null, username: null };
    }

    if (user.tokenValidAfter && details.issuedAtMs <= user.tokenValidAfter.getTime()) {
      return { valid: false, role: null, username: null };
    }

    return {
      valid: true,
      role: user.role.roleCode === 'SUPER_ADMIN' ? 'super_admin' : 'admin',
      username: details.username,
    };
  } catch {
    return { valid: false, role: null, username: null };
  }
}
