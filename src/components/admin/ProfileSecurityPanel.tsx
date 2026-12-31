'use client';

import React, { useState, useEffect } from 'react';
import {
  User,
  Mail,
  Phone,
  Lock,
  ShieldCheck,
  Save,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
  Loader2,
  KeyRound,
} from 'lucide-react';

interface ProfileData {
  id: string;
  username: string;
  email: string;
  fullName: string;
  phone: string;
  role: string;
  roleName: string;
  lastLoginAt?: string | null;
}

interface ProfileSecurityPanelProps {
  variant?: 'light' | 'dark';
  portal?: 'admin' | 'super_admin';
}

export const ProfileSecurityPanel: React.FC<ProfileSecurityPanelProps> = ({
  variant = 'light',
  portal = 'admin',
}) => {
  const isDark = variant === 'dark';

  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<ProfileData | null>(null);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPass, setShowPass] = useState(false);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const cardBg = isDark
    ? 'bg-slate-900 border-slate-800 text-slate-100'
    : 'bg-white border-slate-200 text-slate-900';
  const subText = isDark ? 'text-slate-400' : 'text-slate-500';
  const inputCls = isDark
    ? 'w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-slate-100 text-sm focus:outline-none focus:border-emerald-500'
    : 'w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-emerald-600 focus:bg-white';

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch(`/api/account/profile?portal=${portal}`);
        const data = await res.json();
        if (active && res.ok && data.success && data.profile) {
          setProfile(data.profile);
          setFullName(data.profile.fullName || '');
          setEmail(data.profile.email || '');
          setPhone(data.profile.phone || '');
        } else if (active) {
          setError(data.error || 'Could not load profile.');
        }
      } catch {
        if (active) setError('Network error loading profile.');
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const isEmailChanged = profile ? email.trim().toLowerCase() !== profile.email.toLowerCase() : false;
  const isPasswordChanging = newPassword.length > 0;
  const needsCurrentPassword = isEmailChanged || isPasswordChanging;

  const rules = {
    length: newPassword.length >= 10,
    upper: /[A-Z]/.test(newPassword),
    lower: /[a-z]/.test(newPassword),
    digit: /[0-9]/.test(newPassword),
    symbol: /[^A-Za-z0-9]/.test(newPassword),
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (isPasswordChanging) {
      if (!Object.values(rules).every(Boolean)) {
        setError('New password must meet all 5 strong password requirements.');
        return;
      }
      if (newPassword !== confirmPassword) {
        setError('New password and confirmation do not match.');
        return;
      }
    }

    if (needsCurrentPassword && !currentPassword) {
      setError('Please enter your current password to confirm email or password changes.');
      return;
    }

    setSaving(true);
    try {
      const res = await fetch(`/api/account/profile?portal=${portal}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          ...(needsCurrentPassword ? { currentPassword } : {}),
          ...(isPasswordChanging ? { newPassword } : {}),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setError(data.error || 'Failed to update profile.');
      } else {
        setProfile(data.profile);
        setFullName(data.profile.fullName || '');
        setEmail(data.profile.email || '');
        setPhone(data.profile.phone || '');
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
        setSuccess(data.message || 'Profile updated successfully!');
      }
    } catch {
      setError('Network error while saving profile.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className={`rounded-2xl border p-8 flex items-center justify-center gap-2 text-sm ${cardBg}`}>
        <Loader2 className="w-4 h-4 animate-spin text-emerald-500" />
        <span>Loading your profile...</span>
      </div>
    );
  }

  return (
    <div className={`rounded-2xl border p-6 sm:p-8 space-y-6 ${cardBg}`}>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-500/15">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-emerald-600/15 border border-emerald-500/30 text-emerald-500 flex items-center justify-center shrink-0">
            <User className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-extrabold font-['Outfit']">
              My Profile &amp; Account Security
            </h3>
            <p className={`text-xs mt-0.5 ${subText}`}>
              Update your name, recovery email, phone number, or rotate your password securely.
            </p>
          </div>
        </div>

        {profile && (
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-500 border border-emerald-500/30 font-bold">
              {profile.roleName}
            </span>
            <span className={`px-3 py-1 rounded-full border font-mono ${isDark ? 'border-slate-700 text-slate-300' : 'border-slate-200 text-slate-600'}`}>
              @{profile.username}
            </span>
          </div>
        )}
      </div>

      {error && (
        <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-500 text-xs font-semibold flex items-start gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 text-xs font-semibold flex items-start gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{success}</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        {/* Section 1: Basic Profile Details */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-500">
            1. Personal &amp; Recovery Details
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold mb-1.5 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-emerald-500" />
                <span>Full Name *</span>
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your full name"
                className={inputCls}
              />
            </div>

            <div>
              <label className="block text-xs font-bold mb-1.5 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-emerald-500" />
                <span>Recovery Email *</span>
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@swayamurja.com"
                className={inputCls}
              />
              <p className={`text-[11px] mt-1 ${subText}`}>
                Used for Forgot Password verification links &amp; security alerts.
              </p>
            </div>

            <div>
              <label className="block text-xs font-bold mb-1.5 flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-emerald-500" />
                <span>Phone Number</span>
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className={inputCls}
              />
            </div>
          </div>
        </div>

        {/* Section 2: Change Password */}
        <div className={`rounded-2xl border p-5 space-y-4 ${isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50/80 border-slate-200'}`}>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <KeyRound className="w-4 h-4 text-amber-500" />
              <h4 className="text-xs font-bold uppercase tracking-wider">
                2. Change Password (Optional)
              </h4>
            </div>
            <button
              type="button"
              onClick={() => setShowPass(!showPass)}
              className={`inline-flex items-center gap-1 text-xs font-semibold cursor-pointer ${subText} hover:text-emerald-500`}
            >
              {showPass ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span>{showPass ? 'Hide' : 'Show'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold mb-1.5">
                Current Password {needsCurrentPassword ? '*' : '(only needed for email/password change)'}
              </label>
              <input
                type={showPass ? 'text' : 'password'}
                required={needsCurrentPassword}
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Enter current password"
                className={inputCls}
              />
            </div>

            <div>
              <label className="block text-xs font-bold mb-1.5">New Password</label>
              <input
                type={showPass ? 'text' : 'password'}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Leave blank to keep current"
                className={inputCls}
              />
            </div>

            <div>
              <label className="block text-xs font-bold mb-1.5">Confirm New Password</label>
              <input
                type={showPass ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter new password"
                className={inputCls}
              />
            </div>
          </div>

          {isPasswordChanging && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2 pt-1 text-[11px]">
              {[
                { ok: rules.length, text: '10+ chars' },
                { ok: rules.upper, text: 'Uppercase (A-Z)' },
                { ok: rules.lower, text: 'Lowercase (a-z)' },
                { ok: rules.digit, text: 'Number (0-9)' },
                { ok: rules.symbol, text: 'Symbol (@#$!)' },
              ].map((r) => (
                <div
                  key={r.text}
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border font-semibold ${
                    r.ok
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-500'
                      : isDark
                      ? 'bg-slate-900 border-slate-800 text-slate-400'
                      : 'bg-white border-slate-200 text-slate-500'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>{r.text}</span>
                </div>
              ))}
            </div>
          )}

          <div className={`flex items-center gap-2 text-[11px] ${subText}`}>
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
            <span>
              Changing your password immediately signs out all other browsers/devices and sends a security alert to your email.
            </span>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-sm font-bold shadow-sm transition-colors cursor-pointer disabled:opacity-50"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            <span>{saving ? 'Saving...' : 'Save Profile & Security Settings'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
