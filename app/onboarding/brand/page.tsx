'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight } from 'lucide-react';
import { useCollabs } from '@/components/CollabsProvider';
import { Button } from '@/components/ui/button';
import {
  FormField,
  InlineAlert,
  Input,
  Select,
  Textarea,
} from '@/components/ui/form-controls';
import { VerticalStepper } from '@/components/ui/onboarding-stepper';
import { Reveal } from '@/components/motion/MotionPrimitives';
import { onboardingApi } from '@/lib/api/auth';
import { ApiClientError } from '@/lib/api/client';
import {
  BRAND_BUDGET_TIERS,
  BRAND_INDUSTRIES,
  brandOnboardingSchema,
  type BrandOnboardingInput,
} from '@/lib/validation/auth';
import { cn } from '@/lib/utils';

const BRAND_STEPS = [
  {
    number: 1,
    label: 'Account & role selected',
    description: 'Brand account verified via work email',
  },
  {
    number: 2,
    label: 'Company & billing profile',
    description: 'Website, industry, monthly creator budget, and tax ID',
  },
  {
    number: 3,
    label: 'Business verification',
    description: 'Quick domain & Stripe payment authorization',
  },
];

export default function BrandOnboardingPage() {
  const router = useRouter();
  const { joinedProfile, setJoinedProfile, showToast } = useCollabs();
  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm<BrandOnboardingInput>({
    resolver: zodResolver(brandOnboardingSchema),
    defaultValues: {
      companyName:
        joinedProfile?.role === 'brand' ? joinedProfile.handleOrCompany : 'Solstice Skincare',
      websiteUrl: joinedProfile?.brandWebsite || 'https://solsticeskin.co',
      industry: BRAND_INDUSTRIES[0],
      monthlyBudget: joinedProfile?.brandBudget || BRAND_BUDGET_TIERS[1],
      ein: joinedProfile?.brandEin || '84-2910482',
      bio:
        joinedProfile?.brandBio ||
        'Clean botanical skincare formulated in Los Angeles. Looking for authentic UGC and routine storytelling.',
    },
  });

  const selectedIndustry = useWatch({ control, name: 'industry' });

  const onSubmit = async (values: BrandOnboardingInput) => {
    setServerError('');
    try {
      const response = await onboardingApi.submitBrandOnboarding(values);
      if (joinedProfile) {
        setJoinedProfile({
          ...joinedProfile,
          role: 'brand',
          handleOrCompany: response.data.companyName,
          niche: response.data.industry,
          brandWebsite: response.data.websiteUrl,
          brandBudget: response.data.monthlyBudget,
          brandEin: response.data.ein,
          brandBio: response.data.bio,
          verificationStatus: response.data.verificationStatus,
          verificationCaseId: response.data.caseId,
        });
      }
      showToast(response.message ?? 'Submitted for verification.');
      router.push(response.data.nextRoute);
    } catch (err) {
      setServerError(
        err instanceof ApiClientError ? err.message : 'Unable to submit brand profile.'
      );
    }
  };

  return (
    <div className="pt-10 sm:pt-14 pb-20">
      <section className="max-w-[1280px] mx-auto px-6 sm:px-8">
        <div className="flex flex-wrap items-center justify-end gap-3 text-xs font-tabular text-ink-muted mb-8">
          <span>Step 2 of 3</span>
          <span>•</span>
          <span className="text-ink font-medium">Brand Profile</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Steps */}
          <Reveal immediate y={14} className="lg:col-span-5 flex flex-col gap-6">
            <span className="inline-flex self-start px-3 py-1 rounded-full bg-panel border border-hairline text-xs font-medium text-ink">
              Brand Onboarding
            </span>
            <h1 className="font-display text-[clamp(2.1rem,4vw,2.6rem)] font-semibold tracking-[-0.03em] text-ink leading-[1.1] headline-balance">
              Set up your company workspace
            </h1>
            <p className="text-base text-ink-muted leading-relaxed">
              Complete your company profile and business verification details to publish briefs
              and authorize creator payouts securely.
            </p>

            <VerticalStepper steps={BRAND_STEPS} currentStep={2} />
          </Reveal>

          {/* Right Form Card */}
          <Reveal
            immediate
            delay={0.08}
            y={14}
            className="lg:col-span-7 bg-card border border-hairline rounded-3xl p-7 sm:p-10"
          >
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <FormField
                  id="brand-name"
                  label="Company name"
                  error={errors.companyName?.message}
                >
                  <Input
                    id="brand-name"
                    hasError={Boolean(errors.companyName)}
                    {...register('companyName')}
                  />
                </FormField>
                <FormField
                  id="brand-url"
                  label="Website URL"
                  error={errors.websiteUrl?.message}
                >
                  <Input
                    id="brand-url"
                    type="url"
                    className="font-tabular"
                    hasError={Boolean(errors.websiteUrl)}
                    {...register('websiteUrl')}
                  />
                </FormField>
              </div>

              <FormField label="Primary industry" error={errors.industry?.message}>
                <div className="flex flex-wrap gap-2">
                  {BRAND_INDUSTRIES.map((industry) => {
                    const active = selectedIndustry === industry;
                    return (
                      <button
                        key={industry}
                        type="button"
                        onClick={() =>
                          setValue('industry', industry, { shouldValidate: true })
                        }
                        aria-pressed={active}
                        className={cn(
                          'px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-colors btn-press',
                          active
                            ? 'bg-ink text-white'
                            : 'bg-panel border border-hairline text-ink-muted hover:text-ink'
                        )}
                      >
                        {industry}
                      </button>
                    );
                  })}
                </div>
              </FormField>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <FormField
                  id="brand-budget"
                  label="Monthly creator budget"
                  error={errors.monthlyBudget?.message}
                >
                  <Select id="brand-budget" {...register('monthlyBudget')}>
                    {BRAND_BUDGET_TIERS.map((tier) => (
                      <option key={tier} value={tier}>
                        {tier}
                      </option>
                    ))}
                  </Select>
                </FormField>
                <FormField
                  id="brand-ein"
                  label="Business EIN / Registration ID"
                  error={errors.ein?.message}
                >
                  <Input
                    id="brand-ein"
                    className="font-tabular"
                    hasError={Boolean(errors.ein)}
                    {...register('ein')}
                  />
                </FormField>
              </div>

              <FormField
                id="brand-bio"
                label="Brand overview for creators"
                error={errors.bio?.message}
              >
                <Textarea
                  id="brand-bio"
                  rows={3}
                  hasError={Boolean(errors.bio)}
                  {...register('bio')}
                />
              </FormField>

              {serverError && <InlineAlert tone="error">{serverError}</InlineAlert>}

              <div className="pt-4 border-t border-hairline flex items-center justify-between gap-4">
                <Link
                  href="/auth?mode=register&role=brand"
                  className="text-sm font-medium text-ink-muted hover:text-ink transition-colors"
                >
                  ← Back
                </Link>
                <Button type="submit" size="lg" loading={isSubmitting}>
                  <span>Submit for Verification</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </Button>
              </div>
            </form>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
