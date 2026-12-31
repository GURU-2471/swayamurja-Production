import nodemailer from 'nodemailer';

interface ResetEmailParams {
  to: string;
  fullName: string;
  roleName: string;
  resetUrl: string;
  expiresMinutes: number;
}

interface SecurityAlertParams {
  to: string;
  fullName: string;
  roleName: string;
  ipAddress: string;
  reason: string;
}

function escapeHtml(str: string): string {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getTransporter() {
  const host = (process.env.SMTP_HOST || '').trim();
  const user = (process.env.SMTP_USER || '').trim();
  const pass = (process.env.SMTP_PASS || '').trim();
  const port = parseInt(process.env.SMTP_PORT || '587', 10);
  const secure = process.env.SMTP_SECURE === 'true' || port === 465;

  if (!host || !user || !pass) {
    return null;
  }

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });
}

function getFromAddress(): string {
  return (
    process.env.SMTP_FROM ||
    process.env.SMTP_USER ||
    'SwayamUrja Security <no-reply@swayamurja.com>'
  ).trim();
}

export function getAppBaseUrl(requestOrigin?: string): string {
  const configured = (process.env.APP_BASE_URL || process.env.NEXT_PUBLIC_SITE_URL || '').trim();
  if (configured) return configured.replace(/\/+$/, '');
  if (requestOrigin) return requestOrigin.replace(/\/+$/, '');
  return 'http://localhost:3001';
}

/**
 * Sends a single-use password reset link email.
 * If SMTP is not configured in local development, prints the link ONLY to server stdout
 * (never returned in HTTP responses).
 */
export async function sendPasswordResetEmail(params: ResetEmailParams): Promise<{ delivered: boolean; mode: 'smtp' | 'dev_console' | 'unconfigured' }> {
  const { to, fullName, roleName, resetUrl, expiresMinutes } = params;
  const transporter = getTransporter();

  const subject = 'SwayamUrja — Password Reset Verification Link (Valid 15 Mins)';
  const text = [
    `Hello ${fullName},`,
    '',
    `A password reset was requested for your SwayamUrja ${roleName} account (${to}).`,
    `Click the single-use verification link below within ${expiresMinutes} minutes:`,
    '',
    resetUrl,
    '',
    'If you did not request this reset, you can safely ignore this email — your password will remain unchanged.',
    '',
    '— SwayamUrja Renewable Energy Pvt. Ltd. Security',
  ].join('\n');

  const safeFullName = escapeHtml(fullName);
  const safeRoleName = escapeHtml(roleName);
  const safeTo = escapeHtml(to);
  const safeResetUrl = escapeHtml(resetUrl);

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 560px; margin: 0 auto; padding: 24px; background: #f8faf9; color: #0f172a;">
      <div style="background: #064e3b; color: #ffffff; padding: 20px 24px; border-radius: 14px 14px 0 0;">
        <h2 style="margin: 0; font-size: 18px;">SwayamUrja Account Security</h2>
        <p style="margin: 4px 0 0; font-size: 12px; color: #a7f3d0;">Password Reset Verification</p>
      </div>
      <div style="background: #ffffff; padding: 24px; border: 1px solid #e2e8f0; border-top: none; border-radius: 0 0 14px 14px;">
        <p style="margin: 0 0 12px; font-size: 14px;">Hello <strong>${safeFullName}</strong>,</p>
        <p style="margin: 0 0 16px; font-size: 14px; line-height: 1.6; color: #334155;">
          We received a request to reset the password for your SwayamUrja <strong>${safeRoleName}</strong> account (<code>${safeTo}</code>).
        </p>
        <div style="margin: 24px 0; text-align: center;">
          <a href="${safeResetUrl}" style="display: inline-block; background: #047857; color: #ffffff; text-decoration: none; font-weight: 700; font-size: 14px; padding: 12px 24px; border-radius: 10px;">
            Verify &amp; Reset Password
          </a>
        </div>
        <p style="margin: 0 0 12px; font-size: 12px; color: #64748b; line-height: 1.5;">
          This link is <strong>single-use</strong> and expires in <strong>${expiresMinutes} minutes</strong>.
          If the button doesn&apos;t work, copy and paste this URL into your browser:<br />
          <a href="${safeResetUrl}" style="color: #047857; word-break: break-all;">${safeResetUrl}</a>
        </p>
        <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 18px 0;" />
        <p style="margin: 0; font-size: 12px; color: #94a3b8;">
          If you did not request this password reset, ignore this email and contact your Super Admin immediately.
        </p>
      </div>
    </div>
  `;

  if (!transporter) {
    if (process.env.NODE_ENV !== 'production') {
      console.log('\n============================================================');
      console.log('[DEV MAILER] SMTP_HOST not configured — Password Reset Link:');
      console.log(`To: ${to} (${roleName})`);
      console.log(`Reset URL: ${resetUrl}`);
      console.log('============================================================\n');
      return { delivered: true, mode: 'dev_console' };
    }
    console.error('[SECURITY MAILER] SMTP_HOST/SMTP_USER/SMTP_PASS not configured in production!');
    return { delivered: false, mode: 'unconfigured' };
  }

  await transporter.sendMail({
    from: getFromAddress(),
    to,
    subject,
    text,
    html,
  });

  return { delivered: true, mode: 'smtp' };
}

/**
 * Sends a security notification email whenever a password or email address is updated.
 */
export async function sendPasswordChangedAlertEmail(params: SecurityAlertParams): Promise<void> {
  const { to, fullName, roleName, ipAddress, reason } = params;
  const transporter = getTransporter();
  const timestamp = new Date().toISOString();

  const subject = 'SwayamUrja Security Alert — Your Account Credentials Changed';
  const text = [
    `Hello ${fullName},`,
    '',
    `Security Notice for your SwayamUrja ${roleName} account (${to}):`,
    `${reason}`,
    `Time (UTC): ${timestamp}`,
    `IP Address: ${ipAddress}`,
    '',
    'All previous login sessions have been signed out automatically.',
    'If you did NOT authorize this change, contact your Super Admin immediately.',
  ].join('\n');

  if (!transporter) {
    if (process.env.NODE_ENV !== 'production') {
      console.log(`[DEV MAILER] Security Alert -> ${to}: ${reason} (IP: ${ipAddress})`);
    }
    return;
  }

  try {
    await transporter.sendMail({
      from: getFromAddress(),
      to,
      subject,
      text,
    });
  } catch (err) {
    console.error('[SECURITY MAILER] Failed to send alert email:', err);
  }
}
