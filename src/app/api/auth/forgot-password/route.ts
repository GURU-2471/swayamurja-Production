import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { prisma } from '@/lib/db';
import {
  getClientIp,
  hashResetToken,
  checkResetRateLimit,
  recordResetAttempt,
} from '@/lib/auth';
import { getAppBaseUrl, sendPasswordResetEmail } from '@/lib/mailer';

const TOKEN_TTL_MINUTES = 15;
const GENERIC_SUCCESS_MESSAGE =
  'If an active account exists for this email address, a password reset verification link has been sent (valid for 15 minutes).';

/**
 * POST /api/auth/forgot-password
 * Hardened against account enumeration and abuse:
 * - Rate-limited per IP and per normalized email (3 / 15 min)
 * - Generates 32-byte cryptographically random token; stores ONLY SHA-256 hash in PostgreSQL
 * - Invalidates any prior unused reset tokens for the same user
 * - Always returns the exact same response whether or not the email exists
 */
export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const ipLimit = checkResetRateLimit(`ip:${ip}`);
  if (ipLimit.limited) {
    return NextResponse.json(
      {
        success: false,
        error: `Too many reset requests. Please try again in ${Math.ceil(ipLimit.retryAfterSec / 60)} minute(s).`,
      },
      { status: 429, headers: { 'Retry-After': String(ipLimit.retryAfterSec) } }
    );
  }

  try {
    const body = await req.json();
    const rawEmail = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';
    const portal = body?.portal === 'super_admin' ? 'super_admin' : 'admin';

    if (!rawEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rawEmail)) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    const emailLimit = checkResetRateLimit(`email:${rawEmail}`);
    if (emailLimit.limited) {
      return NextResponse.json(
        {
          success: false,
          error: `Too many reset requests for this email. Please wait ${Math.ceil(emailLimit.retryAfterSec / 60)} minute(s).`,
        },
        { status: 429, headers: { 'Retry-After': String(emailLimit.retryAfterSec) } }
      );
    }

    recordResetAttempt(`ip:${ip}`);
    recordResetAttempt(`email:${rawEmail}`);

    const user = await prisma.user.findFirst({
      where: {
        email: { equals: rawEmail, mode: 'insensitive' },
        isActive: true,
      },
      include: { role: true },
    });

    if (user) {
      const rawToken = crypto.randomBytes(32).toString('hex');
      const tokenHash = hashResetToken(rawToken);
      const expiresAt = new Date(Date.now() + TOKEN_TTL_MINUTES * 60 * 1000);

      // Invalidate any previous unused tokens for this user, then create a fresh single-use token
      await prisma.$transaction([
        prisma.passwordResetToken.updateMany({
          where: { userId: user.id, usedAt: null },
          data: { usedAt: new Date() },
        }),
        prisma.passwordResetToken.create({
          data: {
            userId: user.id,
            tokenHash,
            expiresAt,
            requestedIp: ip,
          },
        }),
      ]);

      const baseUrl = getAppBaseUrl(req.nextUrl.origin);
      const resetUrl = `${baseUrl}/reset-password?token=${encodeURIComponent(rawToken)}&portal=${portal}`;

      try {
        await sendPasswordResetEmail({
          to: user.email,
          fullName: user.fullName,
          roleName: user.role.roleName,
          resetUrl,
          expiresMinutes: TOKEN_TTL_MINUTES,
        });
      } catch (mailErr) {
        // Log delivery failure server-side without returning 500 to prevent account enumeration
        console.error('[SECURITY MAILER] Failed to deliver password reset email:', mailErr);
      }

      try {
        await prisma.auditLog.create({
          data: {
            userId: user.id,
            roleId: user.roleId,
            username: user.username,
            action: 'PASSWORD_RESET_REQUESTED',
            targetTable: 'users',
            targetId: user.id,
            newValues: { portal, expiresAt: expiresAt.toISOString() },
            ipAddress: ip,
          },
        });
      } catch (_) {}
    } else {
      // Constant-time-like padding to reduce timing side-channel between existing vs non-existent emails
      await new Promise((r) => setTimeout(r, 120 + crypto.randomInt(80)));
    }

    // Always return identical success message to prevent email enumeration
    return NextResponse.json({ success: true, message: GENERIC_SUCCESS_MESSAGE });
  } catch (error) {
    console.error('Forgot password error:', error);
    return NextResponse.json(
      { success: false, error: 'Unable to process password reset request right now.' },
      { status: 500 }
    );
  }
}
