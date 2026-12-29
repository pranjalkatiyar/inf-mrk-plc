'use client';

import Link from 'next/link';
import { Suspense, useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Link2, RefreshCw } from 'lucide-react';
import { useCollabs } from '@/components/CollabsProvider';
import { Button } from '@/components/ui/button';
import { InlineAlert } from '@/components/ui/form-controls';
import { HorizontalStepper } from '@/components/ui/onboarding-stepper';
import { SocialPlatformIcon } from '@/components/ui/social-channels';
import { Reveal } from '@/components/motion/MotionPrimitives';
import { onboardingApi } from '@/lib/api/auth';
import { ApiClientError } from '@/lib/api/client';
import type { SyncedChannelMetrics } from '@/lib/collabs-data';
import { cn } from '@/lib/utils';

const CREATOR_STEPS = [
  { number: 1, label: 'Creator Handles', href: '/onboarding/creator' },
  { number: 2, label: 'Connect & Sync Socials', href: '/onboarding/creator/sync' },
];

function SyncSocialsContent() {
  const searchParams = useSearchParams();
  const { joinedProfile, setJoinedProfile, showToast } = useCollabs();

  const igHandle = (
    searchParams.get('ig') ||
    joinedProfile?.igHandle ||
    'mayalin'
  ).replace(/^@+/, '');
  const ytHandle = (
    searchParams.get('yt') ||
    joinedProfile?.ytHandle ||
    'mayalinfilm'
  ).replace(/^@+/, '');

  const [igData, setIgData] = useState<SyncedChannelMetrics | null>(null);
  const [ytData, setYtData] = useState<SyncedChannelMetrics | null>(null);
  const [syncingIg, setSyncingIg] = useState(false);
  const [syncingYt, setSyncingYt] = useState(false);
  const [error, setError] = useState('');

  const persistChannel = useCallback(
    (channel: SyncedChannelMetrics) => {
      if (!joinedProfile) return;
      const existing = joinedProfile.syncedChannels ?? [];
      const next = [
        channel,
        ...existing.filter((item) => item.platform !== channel.platform),
      ];
      setJoinedProfile({
        ...joinedProfile,
        igHandle: channel.platform === 'instagram' ? channel.handle : joinedProfile.igHandle,
        ytHandle: channel.platform === 'youtube' ? channel.handle : joinedProfile.ytHandle,
        syncedChannels: next,
      });
    },
    [joinedProfile, setJoinedProfile]
  );

  const handleSync = useCallback(
    async (platform: 'instagram' | 'youtube', silent = false) => {
      setError('');
      const handle = platform === 'instagram' ? igHandle : ytHandle;
      if (platform === 'instagram') setSyncingIg(true);
      else setSyncingYt(true);

      try {
        const response = await onboardingApi.syncSocialChannel({ platform, handle });
        const channel = response.data.channel;
        if (platform === 'instagram') setIgData(channel);
        else setYtData(channel);
        persistChannel(channel);
        if (!silent) {
          showToast(response.message ?? 'Channel metrics synced.');
        }
      } catch (err) {
        if (!silent) {
          setError(
            err instanceof ApiClientError ? err.message : 'Unable to sync social channel.'
          );
        }
      } finally {
        if (platform === 'instagram') setSyncingIg(false);
        else setSyncingYt(false);
      }
    },
    [igHandle, ytHandle, persistChannel, showToast]
  );

  useEffect(() => {
    let active = true;
    onboardingApi
      .syncSocialChannel({ platform: 'instagram', handle: igHandle })
      .then((response) => {
        if (!active) return;
        setIgData(response.data.channel);
      })
      .catch(() => {
        // user can retry via Re-sync button
      });
    return () => {
      active = false;
    };
  }, [igHandle]);

  return (
    <div className="pt-10 sm:pt-14 pb-20">
      <section className="max-w-[920px] mx-auto px-6 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-panel border border-hairline text-xs font-medium text-ink-muted">
            Creator Onboarding · Step 2 of 2
          </span>
          <Link
            href="/creator-deals"
            className="text-xs font-semibold text-ink-muted hover:text-ink transition-colors"
          >
            Skip for now →
          </Link>
        </div>

        <Reveal
          immediate
          y={14}
          className="bg-card border border-hairline rounded-3xl p-7 sm:p-8 flex flex-col gap-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <HorizontalStepper steps={CREATOR_STEPS} currentStep={2} />
            <Link
              href="/creator-deals"
              className="text-xs font-medium text-ink-muted hover:text-ink underline underline-offset-4"
            >
              Skip &amp; finish later
            </Link>
          </div>

          <div className="space-y-2">
            <h1 className="font-display text-[32px] font-semibold tracking-[-0.03em] leading-[1.1] text-ink">
              Connect &amp; sync your channels
            </h1>
            <p className="text-[15px] text-ink-muted">
              Your Instagram account is connected and synced. You can also connect YouTube now,
              or skip and finish setup from your dashboard.
            </p>
          </div>

          {error && <InlineAlert tone="error">{error}</InlineAlert>}

          {/* Instagram Card */}
          <div className="p-6 rounded-2xl bg-panel border border-emerald-700/30 flex flex-col gap-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="w-11 h-11 rounded-2xl bg-card border border-hairline flex items-center justify-center text-ink shrink-0">
                  <SocialPlatformIcon platform="instagram" className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-base font-semibold text-ink">Instagram</span>
                    <span className="text-sm font-medium text-ink-muted font-tabular">
                      @{igHandle}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-700 text-white text-[11px] font-semibold">
                      <CheckCircle2 className="w-3 h-3" />
                      Connected · Synced
                    </span>
                  </div>
                  <div className="text-xs text-ink-muted mt-0.5">
                    {syncingIg
                      ? 'Syncing latest Instagram metrics...'
                      : 'Last synced just now · Auto-sync enabled for media kit'}
                  </div>
                </div>
              </div>

              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => handleSync('instagram')}
                disabled={syncingIg}
                className="self-start sm:self-auto"
              >
                <RefreshCw className={cn('w-3.5 h-3.5', syncingIg && 'animate-spin')} />
                <span>Re-sync</span>
              </Button>
            </div>

            {igData ? (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                {igData.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="p-3.5 rounded-xl bg-card border border-hairline"
                  >
                    <div className="text-[11px] font-medium uppercase tracking-wider text-ink-muted">
                      {metric.label}
                    </div>
                    <div
                      className={cn(
                        'text-lg font-semibold font-tabular mt-0.5',
                        metric.tone === 'emerald' ? 'text-emerald-700' : 'text-ink'
                      )}
                    >
                      {metric.value}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                {[0, 1, 2, 3].map((idx) => (
                  <div key={idx} className="h-[68px] rounded-xl skeleton-shimmer" />
                ))}
              </div>
            )}
          </div>

          {/* YouTube Card */}
          <div
            className={cn(
              'p-6 rounded-2xl bg-panel border transition-colors flex flex-col gap-4',
              ytData ? 'border-emerald-700/30' : 'border-hairline'
            )}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="w-11 h-11 rounded-2xl bg-card border border-hairline flex items-center justify-center text-ink shrink-0">
                  <SocialPlatformIcon platform="youtube" className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-base font-semibold text-ink">YouTube</span>
                    <span className="text-sm font-medium text-ink-muted font-tabular">
                      @{ytHandle}
                    </span>
                    {ytData ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-700 text-white text-[11px] font-semibold">
                        <CheckCircle2 className="w-3 h-3" />
                        Connected · Synced
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-card border border-hairline text-[11px] font-medium text-ink-muted">
                        Ready to connect
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-ink-muted mt-0.5">
                    {ytData
                      ? 'Last synced just now · Shorts & integration metrics live'
                      : 'Sync Shorts & integration metrics, or skip and connect later.'}
                  </div>
                </div>
              </div>

              <Button
                type="button"
                variant="outline"
                size="sm"
                loading={syncingYt}
                onClick={() => handleSync('youtube')}
                className="self-start sm:self-auto"
              >
                {ytData ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Synced</span>
                  </>
                ) : (
                  <>
                    <Link2 className="w-3.5 h-3.5" />
                    <span>Connect &amp; Sync YouTube</span>
                  </>
                )}
              </Button>
            </div>

            {ytData && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1"
              >
                {ytData.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="p-3.5 rounded-xl bg-card border border-hairline"
                  >
                    <div className="text-[11px] font-medium uppercase tracking-wider text-ink-muted">
                      {metric.label}
                    </div>
                    <div
                      className={cn(
                        'text-lg font-semibold font-tabular mt-0.5',
                        metric.tone === 'emerald' ? 'text-emerald-700' : 'text-ink'
                      )}
                    >
                      {metric.value}
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </div>

          {/* Footer Actions */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-hairline">
            <div className="flex items-center gap-3 text-xs">
              <Link
                href="/onboarding/creator"
                className="font-medium text-ink-muted hover:text-ink transition-colors"
              >
                ← Back to Handles
              </Link>
              <span className="text-ink-muted">·</span>
              <Link
                href="/creator-deals"
                className="font-semibold text-ink-muted hover:text-ink underline underline-offset-4"
              >
                Skip this step
              </Link>
            </div>

            <Link
              href="/onboarding/status?role=creator"
              className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full bg-ink text-white text-sm font-semibold hover:bg-ink/90 btn-press whitespace-nowrap"
            >
              <span>Finish &amp; Check Status</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

export default function SyncSocialsPage() {
  return (
    <Suspense
      fallback={
        <div className="pt-14 pb-20 max-w-[920px] mx-auto px-6 sm:px-8">
          <div className="h-[520px] rounded-3xl skeleton-shimmer" />
        </div>
      }
    >
      <SyncSocialsContent />
    </Suspense>
  );
}
