'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  ShieldCheck,
  Lock,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  KeyRound,
} from 'lucide-react';

function PasswordRule({ met, label }: { met: boolean; label: string }) {
  return (
    <li className={`flex items-center gap-2 text-xs ${met ? 'text-emerald-600 font-semibold' : 'text-slate-500'}`}>
      <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 ${met ? 'text-emerald-600' : 'text-slate-300'}`} />
      <span>{label}</span>
    </li>
  );
}

function ResetPasswordInner() {
  const searchParams = useSearchParams();
  const token = searchParams.get('token') || '';
  const portalParam = searchParams.get('portal') === 'super_admin' ? 'super_admin' : 'admin';

  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [resolvedPortal, setResolvedPortal] = useState<'admin' | 'super_admin'>(portalParam);

  const rules = {
    length: newPassword.length >= 10,
    upper: /[A-Z]/.test(newPassword),
    lower: /[a-z]/.test(newPassword),
    digit: /[0-9]/.test(newPassword),
    symbol: /[^A-Za-z0-9]/.test(newPassword),
  };
  const allMet = Object.values(rules).every(Boolean);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!token) {
      setError('Missing verification token. Please click the reset link directly from your email.');
      return;
    }
    if (!allMet) {
      setError('Please meet all 5 strong password requirements below.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, newPassword }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setError(data.error || 'Unable to reset password.');
      } else {
        setSuccessMsg(data.message || 'Password reset successfully!');
        if (data.portal === 'super_admin' || data.portal === 'admin') {
          setResolvedPortal(data.portal);
        }
      }
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const loginPath = resolvedPortal === 'super_admin' ? '/super-admin' : '/admin';

  return (
    <main className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden">
        <div className="bg-emerald-950 text-white px-6 py-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-bold mb-3">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>SWAYAMURJA ACCOUNT SECURITY</span>
          </div>
          <h1 className="text-xl font-extrabold font-['Outfit']">Set a New Password</h1>
          <p className="text-xs text-slate-300 mt-1">
            Verified single-use reset link. All previous sessions will be signed out automatically.
          </p>
        </div>

        <div className="p-6 space-y-5">
          {successMsg ? (
            <div className="space-y-4 text-center py-4">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h2 className="text-lg font-extrabold text-slate-900 font-['Outfit']">
                Password Updated!
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">{successMsg}</p>
              <Link
                href={loginPath}
                className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white text-sm font-bold transition-colors"
              >
                <KeyRound className="w-4 h-4" />
                <span>
                  Sign In to {resolvedPortal === 'super_admin' ? 'Super Admin' : 'Admin'} Portal
                </span>
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {!token && (
                <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    No reset token found in the URL. Please open the full link from your email or request a new one from the login page.
                  </span>
                </div>
              )}

              {error && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  New Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPass ? 'text' : 'password'}
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Enter a strong new password"
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-emerald-600"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    aria-label={showPass ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Confirm New Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPass ? 'text' : 'password'}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter your new password"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-emerald-600"
                  />
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-1.5">
                <p className="text-[11px] font-bold text-slate-700 uppercase tracking-wide">
                  Security Requirements
                </p>
                <ul className="space-y-1">
                  <PasswordRule met={rules.length} label="At least 10 characters long" />
                  <PasswordRule met={rules.upper} label="At least one uppercase letter (A–Z)" />
                  <PasswordRule met={rules.lower} label="At least one lowercase letter (a–z)" />
                  <PasswordRule met={rules.digit} label="At least one number (0–9)" />
                  <PasswordRule met={rules.symbol} label="At least one special character (@, #, $, !)" />
                </ul>
              </div>

              <button
                type="submit"
                disabled={submitting || !token}
                className="w-full py-3 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white font-bold text-sm shadow-sm transition-colors cursor-pointer disabled:opacity-50"
              >
                {submitting ? 'Updating Password...' : 'Reset Password Securely'}
              </button>

              <div className="pt-2 text-center">
                <Link
                  href={loginPath}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-emerald-700"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to Sign In</span>
                </Link>
              </div>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-slate-950 flex items-center justify-center text-white text-sm">
          Loading security verification...
        </main>
      }
    >
      <ResetPasswordInner />
    </Suspense>
  );
}
