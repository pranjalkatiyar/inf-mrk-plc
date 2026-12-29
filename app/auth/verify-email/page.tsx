'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';
import { OTPInput, type SlotProps } from 'input-otp';
import { ArrowRight, MailCheck } from 'lucide-react';
import { useCollabs } from '@/components/CollabsProvider';
import { Button } from '@/components/ui/button';
import { InlineAlert } from '@/components/ui/form-controls';
import { Reveal } from '@/components/motion/MotionPrimitives';
import { authApi } from '@/lib/api/auth';
import { ApiClientError } from '@/lib/api/client';
import { cn } from '@/lib/utils';

function OtpSlot({ char, isActive, hasFakeCaret }: SlotProps) {
  return (
    <div
      className={cn(
        'relative w-11 sm:w-12 h-14 flex items-center justify-center rounded-xl border text-[22px] font-semibold font-tabular bg-card transition-all',
        char ? 'border-ink text-ink' : 'border-hairline text-ink-muted',
        isActive && 'border-ink ring-2 ring-ink/15'
      )}
    >
      {char ?? <span className="text-ink-muted/40">•</span>}
      {hasFakeCaret && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-6 w-[1.5px] bg-ink animate-pulse" />
        </div>
      )}
    </div>
  );
}

function VerifyEmailContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { joinedProfile, setJoinedProfile, showToast } = useCollabs();

  const email =
    searchParams.get('email') || joinedProfile?.email || 'maya@atelierlin.co';
  const role =
    searchParams.get('role') === 'brand' || joinedProfile?.role === 'brand'
      ? 'brand'
      : 'creator';

  const [code, setCode] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [resending, setResending] = useState(false);
  const [resentCooldown, setResentCooldown] = useState(0);

  useEffect(() => {
    if (resentCooldown <= 0) return;
    const timer = window.setTimeout(() => setResentCooldown((s) => s - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [resentCooldown]);

  const handleVerify = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!/^\d{6}$/.test(code)) {
      setError('Enter all 6 digits of your verification code.');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      await authApi.verifyEmail({ email, code });
      if (joinedProfile) {
        setJoinedProfile({ ...joinedProfile, emailVerified: true });
      }
      showToast('Email address verified!');
      router.push(role === 'brand' ? '/onboarding/brand' : '/onboarding/creator');
    } catch (err) {
      setError(
        err instanceof ApiClientError ? err.message : 'Invalid verification code.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleResend = async () => {
    if (resentCooldown > 0 || resending) return;
    setResending(true);
    setError('');
    try {
      const response = await authApi.resendVerificationCode(email);
      showToast(response.message ?? 'Verification code resent.');
      setResentCooldown(30);
    } catch (err) {
      setError(
        err instanceof ApiClientError ? err.message : 'Unable to resend code.'
      );
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="pt-12 sm:pt-20 pb-20 px-6 flex items-center justify-center">
      <Reveal immediate y={16} className="w-full max-w-[460px]">
        <div className="bg-card border border-hairline rounded-3xl p-8 sm:p-10 shadow-sm text-center flex flex-col gap-6">
          <div className="flex items-center justify-between -mt-2 mb-1">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
              Email Verification
            </span>
            <Link
              href="/auth?mode=register"
              className="text-xs font-medium text-ink-muted hover:text-ink transition-colors"
            >
              Change email
            </Link>
          </div>

          <div className="w-12 h-12 rounded-2xl bg-panel border border-hairline flex items-center justify-center text-ink mx-auto">
            <MailCheck className="w-6 h-6" />
          </div>

          <div className="space-y-2">
            <h1 className="font-display text-[28px] font-semibold tracking-tight text-ink">
              Check your inbox
            </h1>
            <p className="text-sm text-ink-muted leading-relaxed">
              We sent a 6-digit verification code to{' '}
              <span className="font-medium text-ink font-tabular break-all">{email}</span>.
              Enter it below to confirm your email.
            </p>
          </div>

          <form onSubmit={handleVerify} className="flex flex-col gap-5">
            <div className="flex justify-center pt-1">
              <OTPInput
                maxLength={6}
                value={code}
                onChange={(val) => {
                  setCode(val.replace(/\D/g, ''));
                  if (error) setError('');
                }}
                aria-label="6-digit verification code"
                containerClassName="flex items-center justify-center gap-2 sm:gap-2.5"
                render={({ slots }) => (
                  <>
                    {slots.map((slot, idx) => (
                      <OtpSlot key={idx} {...slot} />
                    ))}
                  </>
                )}
              />
            </div>

            {error && <InlineAlert tone="error" className="text-left">{error}</InlineAlert>}

            <Button type="submit" size="lg" fullWidth loading={submitting}>
              <span>Verify &amp; Continue</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </Button>
          </form>

          <div className="pt-4 border-t border-hairline flex items-center justify-between text-xs text-ink-muted">
            <span>Didn’t receive the code?</span>
            <button
              type="button"
              disabled={resentCooldown > 0 || resending}
              onClick={handleResend}
              className="font-semibold text-ink hover:underline disabled:opacity-60 disabled:no-underline"
            >
              {resentCooldown > 0
                ? `Code resent ✓ (${resentCooldown}s)`
                : resending
                  ? 'Sending...'
                  : 'Resend code'}
            </button>
          </div>
        </div>
      </Reveal>
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense
      fallback={
        <div className="pt-20 pb-20 px-6 flex justify-center">
          <div className="w-full max-w-[460px] h-[420px] rounded-3xl skeleton-shimmer" />
        </div>
      }
    >
      <VerifyEmailContent />
    </Suspense>
  );
}
