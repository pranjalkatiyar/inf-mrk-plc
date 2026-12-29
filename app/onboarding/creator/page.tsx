'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight, Lock } from 'lucide-react';
import { useCollabs } from '@/components/CollabsProvider';
import { SafeImage } from '@/components/SafeImage';
import { Button } from '@/components/ui/button';
import { FormField, InlineAlert, Input, Select } from '@/components/ui/form-controls';
import { HorizontalStepper } from '@/components/ui/onboarding-stepper';
import { SocialPlatformIcon } from '@/components/ui/social-channels';
import { Reveal } from '@/components/motion/MotionPrimitives';
import { onboardingApi } from '@/lib/api/auth';
import { ApiClientError } from '@/lib/api/client';
import {
  creatorHandlesSchema,
  NICHES,
  type CreatorHandlesInput,
} from '@/lib/validation/auth';

const CREATOR_STEPS = [
  { number: 1, label: 'Creator Handles', href: '/onboarding/creator' },
  { number: 2, label: 'Sync Channels', href: '/onboarding/creator/sync' },
];

export default function CreatorOnboardingHandlesPage() {
  const router = useRouter();
  const { joinedProfile, setJoinedProfile, showToast } = useCollabs();
  const [serverError, setServerError] = useState('');

  const defaultIg =
    joinedProfile?.igHandle ||
    (joinedProfile?.role === 'creator'
      ? joinedProfile.handleOrCompany.replace(/^@+/, '')
      : 'mayalin');

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<CreatorHandlesInput>({
    resolver: zodResolver(creatorHandlesSchema) as never,
    defaultValues: {
      name: joinedProfile?.name || 'Maya Lin',
      niche: joinedProfile?.niche || NICHES[0],
      igHandle: defaultIg,
      ytHandle: joinedProfile?.ytHandle || 'mayalinfilm',
    },
  });

  const watchedName = useWatch({ control, name: 'name' }) || 'Maya Lin';
  const watchedNiche = useWatch({ control, name: 'niche' }) || NICHES[0];
  const watchedIg = (useWatch({ control, name: 'igHandle' }) || '').replace(/^@+/, '') || 'mayalin';
  const watchedYt = (useWatch({ control, name: 'ytHandle' }) || '').replace(/^@+/, '') || 'mayalinfilm';

  const onSubmit = async (values: CreatorHandlesInput) => {
    setServerError('');
    try {
      const response = await onboardingApi.saveCreatorHandles(values);
      if (joinedProfile) {
        setJoinedProfile({
          ...joinedProfile,
          name: response.data.name,
          niche: response.data.niche,
          handleOrCompany: `@${response.data.igHandle}`,
          igHandle: response.data.igHandle,
          ytHandle: response.data.ytHandle,
        });
      }
      showToast(response.message ?? 'Creator handles saved.');
      router.push(response.data.nextRoute);
    } catch (err) {
      setServerError(
        err instanceof ApiClientError ? err.message : 'Unable to save creator handles.'
      );
    }
  };

  return (
    <div className="pt-10 sm:pt-14 pb-20">
      <section className="max-w-[1040px] mx-auto px-6 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-panel border border-hairline text-xs font-medium text-ink-muted">
            Creator Onboarding · Step 1 of 2
          </span>
          <Link
            href="/creator-deals"
            className="text-xs font-semibold text-ink-muted hover:text-ink transition-colors"
          >
            Skip to Dashboard →
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Form Card */}
          <Reveal
            immediate
            y={14}
            className="lg:col-span-8 bg-card border border-hairline rounded-3xl p-7 sm:p-8 flex flex-col gap-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <HorizontalStepper steps={CREATOR_STEPS} currentStep={1} />
              <Link
                href="/creator-deals"
                className="text-xs font-medium text-ink-muted hover:text-ink underline underline-offset-4"
              >
                Skip for now
              </Link>
            </div>

            <div className="space-y-2">
              <h1 className="font-display text-[32px] font-semibold tracking-[-0.03em] leading-[1.1] text-ink">
                Add your creator handles
              </h1>
              <p className="text-[15px] text-ink-muted">
                Enter your Instagram and YouTube handles so brands can verify your reach,
                engagement, and past collabs in one place.
              </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField id="onb-name" label="Creator Name" error={errors.name?.message}>
                  <Input
                    id="onb-name"
                    placeholder="e.g. Maya Lin"
                    hasError={Boolean(errors.name)}
                    {...register('name')}
                  />
                </FormField>
                <FormField id="onb-niche" label="Primary Niche" error={errors.niche?.message}>
                  <Select id="onb-niche" {...register('niche')}>
                    {NICHES.map((niche) => (
                      <option key={niche} value={niche}>
                        {niche}
                      </option>
                    ))}
                  </Select>
                </FormField>
              </div>

              {/* Instagram Handle */}
              <div className="p-5 rounded-2xl bg-panel border border-hairline space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-8 h-8 rounded-xl bg-card border border-hairline flex items-center justify-center text-ink shrink-0">
                      <SocialPlatformIcon platform="instagram" className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-ink">Instagram Handle</div>
                      <div className="text-xs text-ink-muted truncate">
                        Required for Reels &amp; Story media kit sync
                      </div>
                    </div>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-card border border-hairline text-[11px] font-medium text-ink-muted shrink-0">
                    Recommended
                  </span>
                </div>
                <FormField id="onb-ig" error={errors.igHandle?.message}>
                  <Input
                    id="onb-ig"
                    prefixSlot="@"
                    placeholder="yourhandle"
                    className="bg-card font-medium"
                    hasError={Boolean(errors.igHandle)}
                    {...register('igHandle')}
                  />
                </FormField>
                <div className="text-xs text-ink-muted">
                  Preview: <span className="font-medium text-ink">instagram.com/{watchedIg}</span>
                </div>
              </div>

              {/* YouTube Handle */}
              <div className="p-5 rounded-2xl bg-panel border border-hairline space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-8 h-8 rounded-xl bg-card border border-hairline flex items-center justify-center text-ink shrink-0">
                      <SocialPlatformIcon platform="youtube" className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-ink">
                        YouTube Channel Handle
                      </div>
                      <div className="text-xs text-ink-muted truncate">
                        For Shorts &amp; long-form brand integrations
                      </div>
                    </div>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-card border border-hairline text-[11px] font-medium text-ink-muted shrink-0">
                    Optional
                  </span>
                </div>
                <FormField id="onb-yt" error={errors.ytHandle?.message}>
                  <Input
                    id="onb-yt"
                    prefixSlot="@"
                    placeholder="channelhandle"
                    className="bg-card font-medium"
                    hasError={Boolean(errors.ytHandle)}
                    {...register('ytHandle')}
                  />
                </FormField>
                <div className="text-xs text-ink-muted">
                  Preview: <span className="font-medium text-ink">youtube.com/@{watchedYt}</span>
                </div>
              </div>

              {serverError && <InlineAlert tone="error">{serverError}</InlineAlert>}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                <Link
                  href="/creator-deals"
                  className="inline-flex items-center justify-center h-11 px-5 rounded-full bg-card border border-hairline hover:bg-panel text-sm font-medium text-ink-muted hover:text-ink transition-colors btn-press"
                >
                  Skip for now
                </Link>
                <Button type="submit" size="lg" loading={isSubmitting}>
                  <span>Continue to Connect &amp; Sync</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </Button>
              </div>
            </form>
          </Reveal>

          {/* Right Live Profile Preview */}
          <Reveal immediate delay={0.08} y={14} className="lg:col-span-4 flex flex-col gap-5">
            <div className="bg-card border border-hairline rounded-3xl p-6 flex flex-col gap-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                Live Profile Preview
              </div>
              <div className="flex items-center gap-3.5">
                <div className="relative w-14 h-14 rounded-2xl overflow-hidden border border-hairline bg-panel shrink-0">
                  <SafeImage
                    src="/images/creator-maya-lin.jpg"
                    alt="Creator avatar"
                    fill
                    sizes="56px"
                    className="object-cover object-top"
                    fallbackLabel={watchedName.slice(0, 2).toUpperCase()}
                  />
                </div>
                <div className="min-w-0">
                  <div className="text-base font-semibold text-ink truncate">{watchedName}</div>
                  <div className="text-xs text-ink-muted truncate">{watchedNiche}</div>
                </div>
              </div>

              <div className="flex flex-col gap-2 pt-3 border-t border-hairline text-xs">
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-panel border border-hairline gap-2">
                  <span className="inline-flex items-center gap-2 font-medium text-ink min-w-0">
                    <SocialPlatformIcon platform="instagram" className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">@{watchedIg}</span>
                  </span>
                  <span className="text-ink-muted shrink-0">Next: Sync</span>
                </div>
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-panel border border-hairline gap-2">
                  <span className="inline-flex items-center gap-2 font-medium text-ink min-w-0">
                    <SocialPlatformIcon platform="youtube" className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">@{watchedYt}</span>
                  </span>
                  <span className="text-ink-muted shrink-0">Optional</span>
                </div>
              </div>
            </div>

            <div className="bg-panel border border-hairline rounded-3xl p-5 flex flex-col gap-2 text-xs text-ink-muted">
              <div className="flex items-center gap-2 font-semibold text-ink">
                <Lock className="w-4 h-4 shrink-0" />
                <span>Read-only creator verification</span>
              </div>
              <p className="leading-relaxed">
                Collabs only reads public follower counts and engagement averages. You can skip
                and connect anytime from your dashboard.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
