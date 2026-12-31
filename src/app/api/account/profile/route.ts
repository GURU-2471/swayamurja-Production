import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import {
  getClientIp,
  verifyPassword,
  hashPassword,
  validateStrongPassword,
  revokeUserSessions,
  generateSessionToken,
  generateSuperAdminSessionToken,
  isSameOriginRequest,
  SESSION_COOKIE_NAME,
  SUPER_ADMIN_COOKIE_NAME,
} from '@/lib/auth';
import { verifyActiveSession } from '@/lib/session-guard';
import { sendPasswordChangedAlertEmail } from '@/lib/mailer';

const SAFE_PROFILE_SELECT = {
  id: true,
  username: true,
  email: true,
  fullName: true,
  phone: true,
  isActive: true,
  lastLoginAt: true,
  createdAt: true,
  role: {
    select: {
      roleCode: true,
      roleName: true,
    },
  },
};

/**
 * GET /api/account/profile
 * Returns the currently signed-in Admin or Super Admin's profile (never exposes passwordHash).
 */
export async function GET(req: NextRequest) {
  const portalParam = req.nextUrl.searchParams.get('portal');
  const preferredPortal =
    portalParam === 'admin' || portalParam === 'super_admin' ? portalParam : undefined;
  const session = await verifyActiveSession(req, 'admin', preferredPortal);
  if (!session.valid || !session.username) {
    return NextResponse.json({ success: false, error: 'Unauthorized: Please sign in first.' }, { status: 401 });
  }

  try {
    const user = await prisma.user.findUnique({
      where: { username: session.username },
      select: SAFE_PROFILE_SELECT,
    });

    if (!user || !user.isActive) {
      return NextResponse.json({ success: false, error: 'Account not found or inactive.' }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      profile: {
        id: user.id,
        username: user.username,
        email: user.email,
        fullName: user.fullName,
        phone: user.phone || '',
        role: user.role.roleCode,
        roleName: user.role.roleName,
        lastLoginAt: user.lastLoginAt,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    console.error('Fetch profile error:', error);
    return NextResponse.json({ success: false, error: 'Failed to load profile.' }, { status: 500 });
  }
}

/**
 * PATCH /api/account/profile
 * Updates logged-in user's Full Name, Phone, Email, and/or Password.
 * Security:
 * - Strictly requires `currentPassword` whenever changing `email` OR `newPassword`.
 * - Enforces OWASP strong password policy on `newPassword`.
 * - Revokes all prior sessions & rotates the current user's cookie on password change.
 * - Sends security alert email and writes AuditLog.
 */
export async function PATCH(req: NextRequest) {
  if (!isSameOriginRequest(req)) {
    return NextResponse.json({ success: false, error: 'Forbidden: Cross-origin request blocked.' }, { status: 403 });
  }

  const portalParam = req.nextUrl.searchParams.get('portal');
  const preferredPortal =
    portalParam === 'admin' || portalParam === 'super_admin' ? portalParam : undefined;
  const session = await verifyActiveSession(req, 'admin', preferredPortal);
  if (!session.valid || !session.username) {
    return NextResponse.json({ success: false, error: 'Unauthorized: Please sign in first.' }, { status: 401 });
  }
  const actor = { role: session.role || 'admin', username: session.username };

  const ip = getClientIp(req);

  try {
    const body = await req.json();
    const fullName = typeof body?.fullName === 'string' ? body.fullName.trim() : undefined;
    const phone = typeof body?.phone === 'string' ? body.phone.trim() : undefined;
    const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : undefined;
    const currentPassword = typeof body?.currentPassword === 'string' ? body.currentPassword : '';
    const newPassword = typeof body?.newPassword === 'string' ? body.newPassword : '';

    const user = await prisma.user.findUnique({
      where: { username: actor.username },
      include: { role: true },
    });

    if (!user || !user.isActive) {
      return NextResponse.json({ success: false, error: 'Account not found or inactive.' }, { status: 404 });
    }

    const isChangingEmail = email !== undefined && email !== user.email.toLowerCase();
    const isChangingPassword = newPassword.length > 0;

    if (fullName !== undefined && fullName.length < 2) {
      return NextResponse.json({ success: false, error: 'Full name must be at least 2 characters.' }, { status: 400 });
    }

    if (phone !== undefined && phone.length > 20) {
      return NextResponse.json({ success: false, error: 'Phone number must be 20 characters or fewer.' }, { status: 400 });
    }

    if (isChangingEmail) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email!)) {
        return NextResponse.json({ success: false, error: 'Please enter a valid email address.' }, { status: 400 });
      }
      const conflict = await prisma.user.findFirst({
        where: {
          email: { equals: email!, mode: 'insensitive' },
          id: { not: user.id },
        },
        select: { id: true },
      });
      if (conflict) {
        return NextResponse.json({ success: false, error: 'This email address is already in use by another account.' }, { status: 409 });
      }
    }

    // Require current password verification for sensitive changes (email or password)
    if (isChangingEmail || isChangingPassword) {
      if (!currentPassword) {
        return NextResponse.json(
          { success: false, error: 'Your current password is required to change email or password.' },
          { status: 400 }
        );
      }
      if (!verifyPassword(currentPassword, user.passwordHash)) {
        return NextResponse.json(
          { success: false, error: 'Current password is incorrect.' },
          { status: 403 }
        );
      }
    }

    if (isChangingPassword) {
      const strength = validateStrongPassword(newPassword);
      if (!strength.valid) {
        return NextResponse.json({ success: false, error: strength.error }, { status: 400 });
      }
      if (verifyPassword(newPassword, user.passwordHash)) {
        return NextResponse.json(
          { success: false, error: 'New password must be different from your current password.' },
          { status: 400 }
        );
      }
    }

    const updateData: {
      fullName?: string;
      phone?: string | null;
      email?: string;
      passwordHash?: string;
      tokenValidAfter?: Date;
    } = {};

    if (fullName !== undefined) updateData.fullName = fullName;
    if (phone !== undefined) updateData.phone = phone || null;
    if (isChangingEmail && email) updateData.email = email;
    if (isChangingPassword) {
      updateData.passwordHash = hashPassword(newPassword);
      updateData.tokenValidAfter = new Date();
    }

    const updated = await prisma.user.update({
      where: { id: user.id },
      data: updateData,
      select: SAFE_PROFILE_SELECT,
    });

    const changedFields = Object.keys(updateData).map((k) => (k === 'passwordHash' ? 'password' : k));

    if (isChangingPassword || isChangingEmail) {
      await sendPasswordChangedAlertEmail({
        to: user.email,
        fullName: updated.fullName,
        roleName: updated.role.roleName,
        ipAddress: ip,
        reason: isChangingPassword && isChangingEmail
          ? `Your password and email address (now ${updated.email}) were updated from My Profile.`
          : isChangingPassword
          ? 'Your password was updated from My Profile.'
          : `Your account email address was changed to ${updated.email}.`,
      });
    }

    try {
      await prisma.auditLog.create({
        data: {
          userId: user.id,
          roleId: user.roleId,
          username: user.username,
          action: isChangingPassword ? 'CHANGE_OWN_PASSWORD' : 'UPDATE_OWN_PROFILE',
          targetTable: 'users',
          targetId: user.id,
          newValues: { changedFields },
          ipAddress: ip,
        },
      });
    } catch (_) {}

    const res = NextResponse.json({
      success: true,
      message: isChangingPassword
        ? 'Profile & password updated! All other sessions have been signed out.'
        : 'Profile updated successfully.',
      profile: {
        id: updated.id,
        username: updated.username,
        email: updated.email,
        fullName: updated.fullName,
        phone: updated.phone || '',
        role: updated.role.roleCode,
        roleName: updated.role.roleName,
        lastLoginAt: updated.lastLoginAt,
        createdAt: updated.createdAt,
      },
    });

    // Revoke all previous sessions & immediately issue a fresh session cookie for this browser
    if (isChangingPassword) {
      revokeUserSessions(user.username);
      const isProd = process.env.NODE_ENV === 'production';
      // Small +5ms bump guarantees new cookie timestamp > revokedAt
      await new Promise((r) => setTimeout(r, 10));
      if (actor.role === 'super_admin') {
        res.cookies.set(SUPER_ADMIN_COOKIE_NAME, generateSuperAdminSessionToken(user.username), {
          httpOnly: true,
          secure: isProd,
          sameSite: 'lax',
          path: '/',
          maxAge: 60 * 60 * 24,
        });
      } else {
        res.cookies.set(SESSION_COOKIE_NAME, generateSessionToken(user.username), {
          httpOnly: true,
          secure: isProd,
          sameSite: 'lax',
          path: '/',
          maxAge: 60 * 60 * 24,
        });
      }
    }

    return res;
  } catch (error) {
    console.error('Update profile error:', error);
    return NextResponse.json({ success: false, error: 'Failed to update profile.' }, { status: 500 });
  }
}
