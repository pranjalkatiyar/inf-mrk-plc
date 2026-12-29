'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, KeyRound, ShieldCheck } from 'lucide-react';
import { useCollabs } from '@/components/CollabsProvider';
import { Button } from '@/components/ui/button';
import { FormField, InlineAlert, Input } from '@/components/ui/form-controls';
import { PasswordInput } from '@/components/ui/password-input';
import { SegmentedTabs } from '@/components/ui/segmented-tabs';
import { PREMIUM_EASE, Reveal } from '@/components/motion/MotionPrimitives';
import { authApi } from '@/lib/api/auth';
import { ApiClientError } from '@/lib/api/client';
import {
  forgotPasswordSchema,
  resetPasswordSchema,
  type ForgotPasswordInput,
  type ResetPasswordInput,
} from '@/lib/validation/auth';

type Step = 'forgot' | 'reset';

function ForgotStepForm({
  onLinkSent,
}: {
  onLinkSent: (email: string, token: string) => void;
}) {
  const { showToast } = useCollabs();
  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: '' },
  });

  const onSubmit = async (values: ForgotPasswordInput) => {
    setServerError('');
    try {
      const response = await authApi.requestPasswordReset(values);
      showToast(response.message ?? 'Reset link sent to your email.');
      onLinkSent(values.email, response.data.resetTokenPreview);
    } catch (err) {
      setServerError(
        err instanceof ApiClientError ? err.message : 'Unable to send reset link.'
      );
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5" noValidate>
      <div className="w-11 h-11 rounded-2xl bg-panel border border-hairline flex items-center justify-center text-ink">
        <ShieldCheck className="w-5 h-5" />
      </div>
      <div className="space-y-1.5">
        <h1 className="font-display text-[26px] font-semibold tracking-tight text-ink">
          Reset your password
        </h1>
        <p className="text-sm text-ink-muted leading-relaxed">
          Enter the email associated with your Collabs account and we’ll send a reset link.
        </p>
      </div>

      <FormField id="reset-email" label="Email address" error={errors.email?.message}>
        <Input
          id="reset-email"
          type="email"
          placeholder="maya@atelierlin.co"
          hasError={Boolean(errors.email)}
          {...register('email')}
        />
      </FormField>

      {serverError && <InlineAlert tone="error">{serverError}</InlineAlert>}

      <Button type="submit" size="lg" fullWidth loading={isSubmitting}>
        Send Reset Link
      </Button>
    </form>
  );
}

function ResetStepForm({ email, token }: { email: string; token: string }) {
  const router = useRouter();
  const { showToast } = useCollabs();
  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordInput>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { email, token, password: '', confirmPassword: '' },
  });

  const passwordValue = useWatch({ control, name: 'password' }) ?? '';

  const onSubmit = async (values: ResetPasswordInput) => {
    setServerError('');
    try {
      const response = await authApi.confirmPasswordReset({
        ...values,
        email,
        token,
      });
      showToast(response.message ?? 'Password updated. Please sign in.');
      router.push('/auth?mode=login');
    } catch (err) {
      setServerError(
        err instanceof ApiClientError ? err.message : 'Unable to update password.'
      );
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5" noValidate>
      <div className="w-11 h-11 rounded-2xl bg-panel border border-hairline flex items-center justify-center text-ink">
        <KeyRound className="w-5 h-5" />
      </div>
      <div className="space-y-1.5">
        <h2 className="font-display text-[26px] font-semibold tracking-tight text-ink">
          Create a new password
        </h2>
        <p className="text-sm text-ink-muted leading-relaxed">
          Choose a strong password of at least 8 characters for your account.
        </p>
      </div>

      <div className="flex flex-col gap-3.5">
        <FormField id="new-pwd" label="New password" error={errors.password?.message}>
          <PasswordInput
            id="new-pwd"
            placeholder="••••••••••••"
            showStrength
            strengthValue={passwordValue}
            hasError={Boolean(errors.password)}
            {...register('password')}
          />
        </FormField>
        <FormField
          id="confirm-pwd"
          label="Confirm new password"
          error={errors.confirmPassword?.message}
        >
          <PasswordInput
            id="confirm-pwd"
            placeholder="••••••••••••"
            hasError={Boolean(errors.confirmPassword)}
            {...register('confirmPassword')}
          />
        </FormField>
      </div>

      {serverError && <InlineAlert tone="error">{serverError}</InlineAlert>}

      <Button type="submit" size="lg" fullWidth loading={isSubmitting}>
        Update Password &amp; Sign In
      </Button>
    </form>
  );
}

export default function ResetPasswordPage() {
  const [step, setStep] = useState<Step>('forgot');
  const [email, setEmail] = useState('');
  const [token, setToken] = useState('');

  return (
    <div className="pt-12 sm:pt-20 pb-20 px-6 flex items-center justify-center">
      <Reveal immediate y={16} className="w-full max-w-[440px]">
        <div className="mb-4">
          <Link
            href="/auth?mode=login"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted hover:text-ink transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to sign in</span>
          </Link>
        </div>

        <div className="bg-card border border-hairline rounded-3xl p-8 sm:p-10 shadow-sm flex flex-col gap-6">
          <SegmentedTabs
            layoutId="reset-password-step"
            variant="pill"
            size="sm"
            fullWidth
            ariaLabel="Password reset step"
            value={step}
            onChange={setStep}
            options={[
              { id: 'forgot', label: '1. Forgot Password' },
              { id: 'reset', label: '2. Set New Password' },
            ]}
          />

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: PREMIUM_EASE }}
            >
              {step === 'forgot' ? (
                <ForgotStepForm
                  onLinkSent={(nextEmail, nextToken) => {
                    setEmail(nextEmail);
                    setToken(nextToken);
                    setStep('reset');
                  }}
                />
              ) : (
                <ResetStepForm email={email} token={token} />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </Reveal>
    </div>
  );
}
