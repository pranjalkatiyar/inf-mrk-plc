'use client';

import { Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { AuthShowcase } from '@/components/auth/AuthShowcase';
import { AuthFormCard } from '@/components/auth/AuthFormCard';
import { Reveal } from '@/components/motion/MotionPrimitives';

function AuthPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialMode = searchParams.get('mode') === 'login' ? 'login' : 'register';
  const initialRole = searchParams.get('role') === 'brand' ? 'brand' : 'creator';

  const [mode, setMode] = useState<'register' | 'login'>(initialMode);
  const [role, setRole] = useState<'creator' | 'brand'>(initialRole);

  const syncQuery = (nextMode: 'register' | 'login', nextRole: 'creator' | 'brand') => {
    const query = new URLSearchParams();
    query.set('mode', nextMode);
    if (nextMode === 'register') query.set('role', nextRole);
    router.replace(`/auth?${query.toString()}`, { scroll: false });
  };

  const handleModeChange = (nextMode: 'register' | 'login') => {
    setMode(nextMode);
    syncQuery(nextMode, role);
  };

  const handleRoleChange = (nextRole: 'creator' | 'brand') => {
    setRole(nextRole);
    syncQuery(mode, nextRole);
  };

  return (
    <div className="pt-10 sm:pt-14 pb-20">
      <section className="max-w-[1280px] mx-auto px-6 sm:px-8">
        <Reveal immediate y={16} className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <AuthShowcase mode={mode} role={role} />
          <AuthFormCard
            mode={mode}
            role={role}
            onModeChange={handleModeChange}
            onRoleChange={handleRoleChange}
          />
        </Reveal>
      </section>
    </div>
  );
}

export default function AuthPage() {
  return (
    <Suspense
      fallback={
        <div className="pt-14 pb-20 max-w-[1280px] mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 h-[480px] rounded-3xl skeleton-shimmer" />
            <div className="lg:col-span-7 h-[580px] rounded-3xl skeleton-shimmer" />
          </div>
        </div>
      }
    >
      <AuthPageContent />
    </Suspense>
  );
}
