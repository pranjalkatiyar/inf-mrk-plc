'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Globe,
  ShieldCheck,
  Smartphone,
  Store,
  User,
} from 'lucide-react';
import { useCollabs } from '@/components/CollabsProvider';
import { Button } from '@/components/ui/button';
import { FormField, InlineAlert, Input, Select } from '@/components/ui/form-controls';
import { PasswordInput } from '@/components/ui/password-input';
import { SegmentedTabs } from '@/components/ui/segmented-tabs';
import { SocialConnectPills } from '@/components/ui/social-channels';
import { PREMIUM_EASE } from '@/components/motion/MotionPrimitives';
import { authApi } from '@/lib/api/auth';
import { ApiClientError } from '@/lib/api/client';
import {
  BRAND_BUDGET_TIERS,
  NICHES,
  registerBrandSchema,
  registerCreatorSchema,
  signInSchema,
  type RegisterBrandInput,
  type RegisterCreatorInput,
  type SignInInput,
} from '@/lib/validation/auth';

type AuthMode = 'register' | 'login';
type UserRole = 'creator' | 'brand';

function SsoButtons({
  onSelect,
  disabled,
}: {
  onSelect: (provider: 'Google' | 'Apple') => void;
  disabled?: boolean;
}) {
  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
        <Button
          type="button"
          variant="outline"
          size="tile"
          disabled={disabled}
          onClick={() => onSelect('Google')}
          className="h-11 bg-white"
        >
          <Globe className="w-4 h-4 text-ink shrink-0" />
          <span>Continue with Google</span>
        </Button>
        <Button
          type="button"
          variant="outline"
          size="tile"
          disabled={disabled}
          onClick={() => onSelect('Apple')}
          className="h-11 bg-white"
        >
          <Smartphone className="w-4 h-4 text-ink shrink-0" />
          <span>Continue with Apple</span>
        </Button>
      </div>
      <div className="relative flex items-center mb-5">
        <div className="flex-1 border-t border-hairline" />
        <span className="px-3 text-[11px] font-medium uppercase tracking-wider text-ink-muted">
          or with email
        </span>
        <div className="flex-1 border-t border-hairline" />
      </div>
    </>
  );
}

function CreatorRegisterForm({
  onRegistered,
}: {
  onRegistered: (nextRoute: string) => void;
}) {
  const { setJoinedProfile } = useCollabs();
  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm<RegisterCreatorInput>({
    resolver: zodResolver(registerCreatorSchema) as never,
    defaultValues: {
      role: 'creator',
      name: '',
      handle: '',
      email: '',
      niche: NICHES[0],
      password: '',
      connectedSocials: [],
      acceptTerms: true,
    },
  });

  const passwordValue = useWatch({ control, name: 'password' }) ?? '';
  const connectedSocials = useWatch({ control, name: 'connectedSocials' }) ?? [];

  const toggleSocial = (label: string) => {
    const next = connectedSocials.includes(label)
      ? connectedSocials.filter((item) => item !== label)
      : [...connectedSocials, label];
    setValue('connectedSocials', next, { shouldValidate: true });
  };

  const onSubmit = async (values: RegisterCreatorInput) => {
    setServerError('');
    try {
      const response = await authApi.register(values);
      setJoinedProfile(response.data.profile);
      onRegistered(response.data.nextRoute);
    } catch (err) {
      setServerError(
        err instanceof ApiClientError ? err.message : 'Unable to create your account.'
      );
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField id="reg-creator-name" label="Full name" error={errors.name?.message}>
          <Input
            id="reg-creator-name"
            placeholder="Maya Lin"
            hasError={Boolean(errors.name)}
            {...register('name')}
          />
        </FormField>
        <FormField
          id="reg-creator-handle"
          label="Creator handle"
          error={errors.handle?.message}
        >
          <Input
            id="reg-creator-handle"
            placeholder="@mayalin"
            className="font-tabular"
            hasError={Boolean(errors.handle)}
            {...register('handle')}
          />
        </FormField>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField id="reg-creator-email" label="Work email" error={errors.email?.message}>
          <Input
            id="reg-creator-email"
            type="email"
            placeholder="maya@studio.co"
            hasError={Boolean(errors.email)}
            {...register('email')}
          />
        </FormField>
        <FormField id="reg-creator-niche" label="Primary niche" error={errors.niche?.message}>
          <Select id="reg-creator-niche" {...register('niche')}>
            {NICHES.slice(0, 4).map((niche) => (
              <option key={niche} value={niche}>
                {niche}
              </option>
            ))}
          </Select>
        </FormField>
      </div>

      <FormField id="reg-creator-pwd" label="Password" error={errors.password?.message}>
        <PasswordInput
          id="reg-creator-pwd"
          placeholder="At least 8 characters"
          showStrength
          strengthValue={passwordValue}
          hasError={Boolean(errors.password)}
          {...register('password')}
        />
      </FormField>

      <FormField
        label={
          <>
            Connect social channels{' '}
            <span className="text-ink-muted font-normal">(optional)</span>
          </>
        }
      >
        <SocialConnectPills selected={connectedSocials} onToggle={toggleSocial} />
      </FormField>

      <label className="flex items-start gap-2.5 text-xs text-ink-muted pt-1 cursor-pointer">
        <input
          type="checkbox"
          className="mt-0.5 rounded border-hairline accent-ink"
          {...register('acceptTerms')}
        />
        <span>
          I agree to Collabs’ <span className="text-ink underline">Terms of Service</span> and{' '}
          <span className="text-ink underline">Privacy Policy</span>.
        </span>
      </label>
      {errors.acceptTerms?.message && (
        <p className="text-xs font-medium text-rose-700 -mt-2" role="alert">
          {errors.acceptTerms.message}
        </p>
      )}

      {serverError && <InlineAlert tone="error">{serverError}</InlineAlert>}

      <div className="flex flex-col sm:flex-row gap-3 pt-1">
        <Button type="submit" size="lg" loading={isSubmitting} className="flex-1">
          <span>Create account &amp; continue</span>
          <ArrowRight className="w-4 h-4 shrink-0" />
        </Button>
        <Link
          href="/media-kit-builder"
          className="inline-flex items-center justify-center h-12 px-5 rounded-full border border-hairline bg-card text-ink text-sm font-medium hover:bg-panel btn-press whitespace-nowrap"
        >
          Build Media Kit
        </Link>
      </div>
    </form>
  );
}

function BrandRegisterForm({
  onRegistered,
}: {
  onRegistered: (nextRoute: string) => void;
}) {
  const { setJoinedProfile } = useCollabs();
  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<RegisterBrandInput>({
    resolver: zodResolver(registerBrandSchema) as never,
    defaultValues: {
      role: 'brand',
      name: '',
      website: '',
      email: '',
      category: NICHES[0],
      budget: BRAND_BUDGET_TIERS[1],
      password: '',
      acceptTerms: true,
    },
  });

  const passwordValue = useWatch({ control, name: 'password' }) ?? '';

  const onSubmit = async (values: RegisterBrandInput) => {
    setServerError('');
    try {
      const response = await authApi.register(values);
      setJoinedProfile(response.data.profile);
      onRegistered(response.data.nextRoute);
    } catch (err) {
      setServerError(
        err instanceof ApiClientError ? err.message : 'Unable to create brand workspace.'
      );
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField id="reg-brand-name" label="Brand name" error={errors.name?.message}>
          <Input
            id="reg-brand-name"
            placeholder="Solstice Skincare"
            hasError={Boolean(errors.name)}
            {...register('name')}
          />
        </FormField>
        <FormField
          id="reg-brand-website"
          label="Company website"
          error={errors.website?.message}
        >
          <Input
            id="reg-brand-website"
            placeholder="solsticeskincare.com"
            className="font-tabular"
            hasError={Boolean(errors.website)}
            {...register('website')}
          />
        </FormField>
      </div>

      <FormField id="reg-brand-email" label="Work email" error={errors.email?.message}>
        <Input
          id="reg-brand-email"
          type="email"
          placeholder="growth@solsticeskincare.com"
          hasError={Boolean(errors.email)}
          {...register('email')}
        />
      </FormField>

      <FormField id="reg-brand-pwd" label="Password" error={errors.password?.message}>
        <PasswordInput
          id="reg-brand-pwd"
          placeholder="At least 8 characters"
          showStrength
          strengthValue={passwordValue}
          hasError={Boolean(errors.password)}
          {...register('password')}
        />
      </FormField>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField id="reg-brand-cat" label="Category" error={errors.category?.message}>
          <Select id="reg-brand-cat" {...register('category')}>
            {NICHES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </Select>
        </FormField>
        <FormField id="reg-brand-budget" label="Monthly budget" error={errors.budget?.message}>
          <Select id="reg-brand-budget" {...register('budget')}>
            {BRAND_BUDGET_TIERS.map((tier) => (
              <option key={tier} value={tier}>
                {tier}
              </option>
            ))}
          </Select>
        </FormField>
      </div>

      <label className="flex items-start gap-2.5 text-xs text-ink-muted pt-1 cursor-pointer">
        <input
          type="checkbox"
          className="mt-0.5 rounded border-hairline accent-ink"
          {...register('acceptTerms')}
        />
        <span>
          I agree to Collabs’ <span className="text-ink underline">Terms of Service</span> and{' '}
          <span className="text-ink underline">Privacy Policy</span>.
        </span>
      </label>
      {errors.acceptTerms?.message && (
        <p className="text-xs font-medium text-rose-700 -mt-2" role="alert">
          {errors.acceptTerms.message}
        </p>
      )}

      {serverError && <InlineAlert tone="error">{serverError}</InlineAlert>}

      <div className="flex flex-col sm:flex-row gap-3 pt-1">
        <Button type="submit" size="lg" loading={isSubmitting} className="flex-1">
          <span>Create brand account &amp; continue</span>
          <ArrowRight className="w-4 h-4 shrink-0" />
        </Button>
        <Link
          href="/marketplace"
          className="inline-flex items-center justify-center h-12 px-5 rounded-full border border-hairline bg-card text-ink text-sm font-medium hover:bg-panel btn-press whitespace-nowrap"
        >
          Search Creators
        </Link>
      </div>
    </form>
  );
}

function SignInForm() {
  const router = useRouter();
  const { setJoinedProfile } = useCollabs();
  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInInput>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: '',
      password: '',
      rememberMe: true,
    },
  });

  const onSubmit = async (values: SignInInput) => {
    setServerError('');
    try {
      const response = await authApi.signIn(values);
      setJoinedProfile(response.data.profile);
      router.push('/dashboard');
    } catch (err) {
      setServerError(
        err instanceof ApiClientError ? err.message : 'Unable to sign in right now.'
      );
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
      <FormField id="login-email" label="Email address" error={errors.email?.message}>
        <Input
          id="login-email"
          type="email"
          placeholder="you@company.com"
          hasError={Boolean(errors.email)}
          {...register('email')}
        />
      </FormField>

      <FormField
        id="login-password"
        label="Password"
        labelRight={
          <Link
            href="/auth/reset-password"
            className="text-xs font-medium text-ink-muted hover:text-ink transition-colors"
          >
            Forgot password?
          </Link>
        }
        error={errors.password?.message}
      >
        <PasswordInput
          id="login-password"
          placeholder="Enter your password"
          hasError={Boolean(errors.password)}
          {...register('password')}
        />
      </FormField>

      <label className="inline-flex items-center gap-2 text-xs text-ink-muted pt-1 cursor-pointer">
        <input
          type="checkbox"
          className="rounded border-hairline accent-ink"
          {...register('rememberMe')}
        />
        <span>Keep me signed in for 30 days</span>
      </label>

      {serverError && <InlineAlert tone="error">{serverError}</InlineAlert>}

      <Button type="submit" size="lg" fullWidth loading={isSubmitting} className="mt-2">
        <span>Sign in to Collabs</span>
        <ArrowRight className="w-4 h-4 shrink-0" />
      </Button>
    </form>
  );
}

export function AuthFormCard({
  mode,
  role,
  onModeChange,
  onRoleChange,
}: {
  mode: AuthMode;
  role: UserRole;
  onModeChange: (mode: AuthMode) => void;
  onRoleChange: (role: UserRole) => void;
}) {
  const router = useRouter();
  const { showToast } = useCollabs();

  const isRegister = mode === 'register';
  const isCreator = role === 'creator';

  const handleSso = (provider: 'Google' | 'Apple') => {
    showToast(`${provider} SSO connects once your auth API endpoint is configured.`);
  };

  const handleRegistered = (nextRoute: string) => {
    router.push(nextRoute || (isCreator ? '/onboarding/creator' : '/onboarding/brand'));
  };

  return (
    <div className="lg:col-span-7 bg-card rounded-3xl p-7 sm:p-9 border border-hairline shadow-sm flex flex-col justify-between">
      <div>
        {/* Unified Header Bar: Underline Auth Tabs + Inline Role Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-4 mb-6">
          <SegmentedTabs
            layoutId="auth-mode-underline"
            variant="underline"
            ariaLabel="Authentication mode"
            value={mode}
            onChange={onModeChange}
            options={[
              { id: 'register', label: 'Create account' },
              { id: 'login', label: 'Sign in' },
            ]}
          />

          <AnimatePresence initial={false}>
            {isRegister && (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.18, ease: PREMIUM_EASE }}
              >
                <SegmentedTabs
                  layoutId="auth-role-pill"
                  variant="pill"
                  size="sm"
                  ariaLabel="Account role"
                  value={role}
                  onChange={onRoleChange}
                  options={[
                    { id: 'creator', label: 'Creator', icon: User },
                    { id: 'brand', label: 'Brand', icon: Store },
                  ]}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={isRegister ? `register-${role}` : 'login'}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: PREMIUM_EASE }}
          >
            <div className="mb-5">
              <h2 className="font-display text-[22px] font-semibold tracking-tight text-ink">
                {!isRegister
                  ? 'Welcome back to Collabs'
                  : isCreator
                    ? 'Create your creator account'
                    : 'Create your brand account'}
              </h2>
              <p className="text-xs text-ink-muted mt-1">
                {!isRegister
                  ? 'Sign in to manage active campaigns, deliverables, and payouts.'
                  : isCreator
                    ? 'Get discovered by vetted brands and receive fast milestone payouts.'
                    : 'Launch pre-funded briefs and collaborate with verified creators.'}
              </p>
            </div>

            <SsoButtons onSelect={handleSso} />

            {!isRegister ? (
              <SignInForm />
            ) : isCreator ? (
              <CreatorRegisterForm onRegistered={handleRegistered} />
            ) : (
              <BrandRegisterForm onRegistered={handleRegistered} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-6 pt-4 border-t border-hairline flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-ink shrink-0" />
          <span>Protected by Stripe Identity &amp; SSO</span>
        </span>
        <Link
          href="/auth/verify-email"
          className="font-medium text-ink hover:underline"
        >
          Verify email
        </Link>
      </div>
    </div>
  );
}
