'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowLeft, Lock, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FormField, InlineAlert, Input } from '@/components/ui/form-controls';
import { PasswordInput } from '@/components/ui/password-input';
import { PREMIUM_EASE } from '@/components/motion/MotionPrimitives';

export interface AdminSession {
  token: string;
  email: string;
  label: string;
  expiresAt: number;
}

interface AdminLoginGateProps {
  mode: 'setup' | 'login';
  configuredViaEnv: boolean;
  onAuthenticated: (session: AdminSession) => void;
}

export function AdminLoginGate({
  mode,
  configuredViaEnv,
  onAuthenticated,
}: AdminLoginGateProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isSetup = mode === 'setup';

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid admin email address.');
      return;
    }
    if (isSetup && password.length < 8) {
      setError('Please choose a password with at least 8 characters.');
      return;
    }
    if (isSetup && password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (!password) {
      setError('Please enter your admin password.');
      return;
    }

    setSubmitting(true);
    try {
      const endpoint = isSetup ? '/api/admin/auth/setup' : '/api/admin/auth/login';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password }),
      });
      const data = (await res.json()) as {
        token?: string;
        expiresAt?: number;
        admin?: { email: string; label: string };
        error?: string;
      };

      if (!res.ok || !data.token || !data.admin) {
        setError(data.error || 'Authentication failed. Please try again.');
        return;
      }

      onAuthenticated({
        token: data.token,
        email: data.admin.email,
        label: data.admin.label,
        expiresAt: data.expiresAt ?? Date.now() + 2 * 60 * 60 * 1000,
      });
    } catch {
      setError('Unable to reach the admin authentication service.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-canvas flex flex-col justify-center items-center px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: PREMIUM_EASE }}
        className="w-full max-w-md space-y-6"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-ink text-white flex items-center justify-center font-display font-medium text-base tracking-tight">
              c
            </span>
            <div>
              <div className="font-display text-[20px] font-medium tracking-[-0.02em] text-ink leading-none">
                collabs
              </div>
              <div className="text-[11px] uppercase tracking-wider text-text-muted mt-0.5">
                Admin Operations
              </div>
            </div>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted hover:text-ink transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to app</span>
          </Link>
        </div>

        <div className="rounded-[24px] border border-hairline bg-card p-7 sm:p-8 space-y-6 shadow-[0_18px_48px_-32px_rgba(40,20,10,0.18)]">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-dim border border-hairline text-[11px] uppercase tracking-wider text-ink-muted">
              {isSetup ? (
                <ShieldCheck className="w-3.5 h-3.5 text-success" />
              ) : (
                <Lock className="w-3.5 h-3.5 text-ink" />
              )}
              <span>{isSetup ? 'First-Run Admin Setup' : 'Restricted Access'}</span>
            </div>
            <h1 className="font-display text-[28px] font-medium tracking-[-0.02em] text-ink">
              {isSetup ? 'Set up admin access' : 'Admin Sign In'}
            </h1>
            <p className="text-sm text-ink-muted leading-relaxed">
              {isSetup
                ? 'No admin password is configured yet. Create your administrator login once to unlock the Operations Console.'
                : 'Sign in with your administrator credentials to access verifications, dispute mediation, and escrow ledger controls.'}
            </p>
          </div>

          {error && <InlineAlert tone="error">{error}</InlineAlert>}

          <form onSubmit={handleSubmit} className="space-y-4">
            <FormField id="admin-email" label="Admin Email">
              <Input
                id="admin-email"
                type="email"
                autoComplete="username"
                placeholder="admin@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </FormField>

            <FormField
              id="admin-password"
              label={isSetup ? 'Create Password (min 8 chars)' : 'Password'}
            >
              <PasswordInput
                id="admin-password"
                autoComplete={isSetup ? 'new-password' : 'current-password'}
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </FormField>

            {isSetup && (
              <FormField id="admin-confirm" label="Confirm Password">
                <PasswordInput
                  id="admin-confirm"
                  autoComplete="new-password"
                  placeholder="Re-enter password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
              </FormField>
            )}

            <Button type="submit" fullWidth loading={submitting} size="lg">
              {isSetup ? 'Create Admin Access & Enter' : 'Sign In to Admin Console'}
            </Button>
          </form>

          <p className="text-[11px] text-ink-muted leading-relaxed border-t border-hairline pt-4">
            {configuredViaEnv
              ? 'Protected by server-side credentials. Session tokens remain in memory only and expire after 2 hours.'
              : 'Your session is verified server-side and kept in memory only. For production, configure ADMIN_EMAIL and ADMIN_PASSWORD in your environment secrets.'}
          </p>
        </div>
      </motion.div>
    </div>
  );
}
