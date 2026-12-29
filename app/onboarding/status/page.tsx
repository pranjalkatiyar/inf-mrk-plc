'use client';

import Link from 'next/link';
import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Clock,
  Hourglass,
} from 'lucide-react';
import { useCollabs } from '@/components/CollabsProvider';
import { SegmentedTabs } from '@/components/ui/segmented-tabs';
import { Reveal } from '@/components/motion/MotionPrimitives';
import { onboardingApi, type VerificationStatusPayload } from '@/lib/api/auth';
import { cn } from '@/lib/utils';

function VerificationStatusContent() {
  const searchParams = useSearchParams();
  const { joinedProfile } = useCollabs();

  const role: 'creator' | 'brand' =
    searchParams.get('role') === 'brand' || joinedProfile?.role === 'brand'
      ? 'brand'
      : 'creator';
  const caseId =
    searchParams.get('caseId') || joinedProfile?.verificationCaseId || 'VRF-4821';
  const email = joinedProfile?.email;
  const handle =
    role === 'brand'
      ? joinedProfile?.brandWebsite || joinedProfile?.handleOrCompany
      : joinedProfile?.handleOrCompany;

  const [previewStatus, setPreviewStatus] = useState<'in_review' | 'approved'>('in_review');
  const [payload, setPayload] = useState<VerificationStatusPayload | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    onboardingApi
      .getVerificationStatus({
        role,
        status: previewStatus,
        email,
        handle,
        caseId,
      })
      .then((response) => {
        if (!active) return;
        setPayload(response.data);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [role, previewStatus, email, handle, caseId]);

  const isApproved = previewStatus === 'approved';
  const dashboardHref = role === 'brand' ? '/brand-deals' : '/creator-deals';
  const editHref = role === 'brand' ? '/onboarding/brand' : '/onboarding/creator';

  return (
    <div className="pt-10 sm:pt-14 pb-20 px-6">
      <div className="max-w-[640px] mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 text-xs">
          <span className="font-tabular text-ink-muted">
            Case #{payload?.caseId ?? caseId}
          </span>
          <Link
            href={dashboardHref}
            className="font-medium text-ink hover:text-ink-muted transition-colors"
          >
            Go to Dashboard →
          </Link>
        </div>

        <Reveal
          immediate
          y={14}
          className="bg-card border border-hairline rounded-3xl p-7 sm:p-10 flex flex-col gap-7"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5 min-w-0">
              <div
                className={cn(
                  'w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0 transition-colors',
                  isApproved
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                    : 'bg-amber-50 border-amber-200 text-amber-700'
                )}
              >
                {isApproved ? (
                  <BadgeCheck className="w-6 h-6" />
                ) : (
                  <Hourglass className="w-6 h-6" />
                )}
              </div>
              <div className="min-w-0">
                <h1 className="font-display text-2xl font-semibold tracking-tight text-ink">
                  {payload?.title ?? (isApproved ? 'Account verified & active' : 'Verification in review')}
                </h1>
                <p className="text-[13px] text-ink-muted mt-0.5">
                  {payload?.subtitle ?? 'Estimated review time: under 24 hours'}
                </p>
              </div>
            </div>

            <SegmentedTabs
              layoutId="verification-status-toggle"
              variant="pill"
              size="sm"
              ariaLabel="Verification status preview"
              value={previewStatus}
              onChange={(next) => {
                setLoading(true);
                setPreviewStatus(next);
              }}
              options={[
                { id: 'in_review', label: 'In Review' },
                { id: 'approved', label: 'Approved' },
              ]}
              className="self-start sm:self-auto"
            />
          </div>

          {/* Checklist */}
          <div className="divide-y divide-hairline border border-hairline rounded-2xl bg-canvas overflow-hidden">
            {loading && !payload ? (
              <div className="p-4 flex flex-col gap-3">
                {[0, 1, 2, 3].map((idx) => (
                  <div key={idx} className="h-12 rounded-xl skeleton-shimmer" />
                ))}
              </div>
            ) : (
              (payload?.checklist ?? []).map((item) => {
                const done =
                  item.status === 'completed' ||
                  item.status === 'submitted' ||
                  item.status === 'approved';
                return (
                  <div
                    key={item.id}
                    className="p-4 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {done ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                      ) : (
                        <Clock className="w-5 h-5 text-amber-600 shrink-0" />
                      )}
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-ink truncate">
                          {item.title}
                        </div>
                        <div className="text-xs text-ink-muted font-tabular truncate">
                          {item.subtitle}
                        </div>
                      </div>
                    </div>
                    <span
                      className={cn(
                        'px-2.5 py-1 rounded-full text-[11px] font-medium shrink-0',
                        done
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-amber-50 text-amber-800'
                      )}
                    >
                      {item.badge}
                    </span>
                  </div>
                );
              })
            )}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
            <Link
              href={editHref}
              className="w-full sm:w-auto inline-flex items-center justify-center h-11 px-5 rounded-full bg-panel border border-hairline hover:border-ink text-[13px] font-medium text-ink transition-colors btn-press"
            >
              Edit Submitted Details
            </Link>
            <Link
              href={dashboardHref}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-11 px-6 rounded-full bg-ink hover:bg-ink/90 text-white text-[13px] font-medium transition-colors btn-press"
            >
              <span>Continue to Workspace</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </Link>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

export default function VerificationStatusPage() {
  return (
    <Suspense
      fallback={
        <div className="pt-14 pb-20 px-6 flex justify-center">
          <div className="w-full max-w-[640px] h-[440px] rounded-3xl skeleton-shimmer" />
        </div>
      }
    >
      <VerificationStatusContent />
    </Suspense>
  );
}
