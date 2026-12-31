import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import {
  getClientIp,
  hashPassword,
  hashResetToken,
  validateStrongPassword,
  revokeUserSessions,
  clearLoginAttempts,
  checkLoginRateLimit,
  recordFailedLogin,
} from '@/lib/auth';
import { sendPasswordChangedAlertEmail } from '@/lib/mailer';

/**
 * POST /api/auth/reset-password
 * Validates a single-use SHA-256 hashed token, enforces strong password policy,
 * updates scrypt passwordHash, revokes all active sessions, sends security alert email,
 * and writes an AuditLog entry.
 */
export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const rateCheck = checkLoginRateLimit('admin', ip);
  if (rateCheck.limited) {
    return NextResponse.json(
      {
        success: false,
        error: `Too many failed attempts. Try again in ${Math.ceil(rateCheck.retryAfterSec / 60)} minute(s).`,
      },
      { status: 429, headers: { 'Retry-After': String(rateCheck.retryAfterSec) } }
    );
  }

  try {
    const body = await req.json();
    const rawToken = typeof body?.token === 'string' ? body.token.trim() : '';
    const newPassword = typeof body?.newPassword === 'string' ? body.newPassword : '';

    if (!rawToken || rawToken.length < 32) {
      recordFailedLogin('admin', ip);
      return NextResponse.json(
        { success: false, error: 'Invalid or expired password reset link.' },
        { status: 400 }
      );
    }

    const strength = validateStrongPassword(newPassword);
    if (!strength.valid) {
      return NextResponse.json({ success: false, error: strength.error }, { status: 400 });
    }

    const tokenHash = hashResetToken(rawToken);
    const tokenRecord = await prisma.passwordResetToken.findUnique({
      where: { tokenHash },
      include: { user: { include: { role: true } } },
    });

    const now = new Date();
    if (
      !tokenRecord ||
      tokenRecord.usedAt !== null ||
      tokenRecord.expiresAt <= now ||
      !tokenRecord.user.isActive
    ) {
      recordFailedLogin('admin', ip);
      return NextResponse.json(
        {
          success: false,
          error: 'This reset link is invalid, expired, or has already been used. Please request a new one.',
        },
        { status: 400 }
      );
    }

    const newHash = hashPassword(newPassword);

    // Atomically claim the single-use token inside a transaction to prevent TOCTOU replay races
    const claimed = await prisma.$transaction(async (tx) => {
      const claimResult = await tx.passwordResetToken.updateMany({
        where: {
          id: tokenRecord.id,
          usedAt: null,
          expiresAt: { gt: now },
        },
        data: { usedAt: now },
      });

      if (claimResult.count !== 1) {
        return false;
      }

      await tx.user.update({
        where: { id: tokenRecord.userId },
        data: { passwordHash: newHash, tokenValidAfter: now },
      });

      await tx.passwordResetToken.updateMany({
        where: { userId: tokenRecord.userId, usedAt: null },
        data: { usedAt: now },
      });

      return true;
    });

    if (!claimed) {
      recordFailedLogin('admin', ip);
      return NextResponse.json(
        {
          success: false,
          error: 'This reset link is invalid, expired, or has already been used. Please request a new one.',
        },
        { status: 400 }
      );
    }

    // Immediately invalidate all existing sessions & reset brute-force counters
    revokeUserSessions(tokenRecord.user.username);
    clearLoginAttempts('admin', ip);
    clearLoginAttempts('super_admin', ip);

    await sendPasswordChangedAlertEmail({
      to: tokenRecord.user.email,
      fullName: tokenRecord.user.fullName,
      roleName: tokenRecord.user.role.roleName,
      ipAddress: ip,
      reason: 'Your password was reset via an email verification link.',
    });

    try {
      await prisma.auditLog.create({
        data: {
          userId: tokenRecord.user.id,
          roleId: tokenRecord.user.roleId,
          username: tokenRecord.user.username,
          action: 'PASSWORD_RESET_COMPLETED',
          targetTable: 'users',
          targetId: tokenRecord.user.id,
          newValues: { method: 'email_verification_link' },
          ipAddress: ip,
        },
      });
    } catch (_) {}

    const portal = tokenRecord.user.role.roleCode === 'SUPER_ADMIN' ? 'super_admin' : 'admin';

    return NextResponse.json({
      success: true,
      portal,
      message: 'Password reset successfully! All old sessions have been signed out. You can now sign in with your new password.',
    });
  } catch (error) {
    console.error('Reset password error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to reset password. Please try again.' },
      { status: 500 }
    );
  }
}
