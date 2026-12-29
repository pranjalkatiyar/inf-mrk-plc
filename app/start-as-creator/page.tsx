'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Instagram, Music2, Store, User, Youtube } from 'lucide-react';
import { useCollabs } from '@/components/CollabsProvider';
import {
  AnimatedCollapse,
  PREMIUM_EASE,
  Reveal,
  SPRING_SNAPPY,
  StaggerGroup,
  StaggerItem,
} from '@/components/motion/MotionPrimitives';

const SOCIAL_CHANNELS = [
  { name: 'TikTok', icon: Music2 },
  { name: 'Instagram', icon: Instagram },
  { name: 'YouTube', icon: Youtube },
] as const;

export default function StartAsCreatorPage() {
  const router = useRouter();
  const { setJoinedProfile, joinedProfile } = useCollabs();
  const [role, setRole] = useState<'creator' | 'brand'>(
    joinedProfile?.role === 'brand' ? 'brand' : 'creator'
  );
  const [name, setName] = useState(joinedProfile?.name ?? '');
  const [handle, setHandle] = useState(joinedProfile?.handleOrCompany ?? '');
  const [email, setEmail] = useState(joinedProfile?.email ?? '');
  const [niche, setNiche] = useState(joinedProfile?.niche ?? 'Skincare & Beauty');
  const [socials, setSocials] = useState<string[]>(
    joinedProfile?.connectedSocials?.length ? joinedProfile.connectedSocials : ['TikTok']
  );
  const [submittedRole, setSubmittedRole] = useState<'creator' | 'brand' | null>(null);
  const [error, setError] = useState('');

  const isCreator = role === 'creator';

  const handleRoleChange = (nextRole: 'creator' | 'brand') => {
    setRole(nextRole);
    setError('');
    setSubmittedRole(null);
  };

  const toggleSocial = (channel: string) => {
    setSocials((prev) =>
      prev.includes(channel) ? prev.filter((item) => item !== channel) : [...prev, channel]
    );
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !handle.trim() || !email.includes('@')) {
      setError(
        isCreator
          ? 'Enter your full name, creator handle, and a valid email address.'
          : 'Enter your full name, company name, and a valid work email address.'
      );
      return;
    }
    setError('');
    const normalizedHandle = isCreator
      ? handle.trim().startsWith('@')
        ? handle.trim()
        : `@${handle.trim()}`
      : handle.trim();
    setJoinedProfile({
      role,
      name: name.trim(),
      email: email.trim(),
      handleOrCompany: normalizedHandle,
      niche,
      connectedSocials: socials,
      joinedAt: new Date().toISOString(),
    });
    setSubmittedRole(role);
    router.push(role === 'brand' ? '/onboarding/brand' : '/onboarding/creator');
  };

  return (
    <div className="pt-12 sm:pt-16 pb-20">
      <section className="max-w-[1280px] mx-auto px-6 sm:px-8">
        <div className="mb-8 flex justify-end">
          <Link
            href="/hire-creators"
            className="text-sm font-medium text-ink-muted hover:text-ink transition-colors"
          >
            Hiring creators? →
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* LEFT VALUE & STEPS */}
          <StaggerGroup immediate stagger={0.08} className="lg:col-span-5 flex flex-col gap-8">
            <StaggerItem y={18}>
              <span className="text-xs font-semibold tracking-[0.08em] text-ink-muted block mb-4">
                Creator Onboarding
              </span>
              <h1 className="font-display text-[clamp(2.4rem,4.5vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-ink headline-balance mb-4">
                Start landing paid brand deals
              </h1>
              <p className="text-lg leading-[1.6] text-ink-muted">
                Free forever for creators. Sync your social channels in 60 seconds and start
                pitching pre-funded campaigns.
              </p>
            </StaggerItem>

            <StaggerItem y={16}>
            <div className="flex flex-col gap-5 bg-panel p-6 rounded-2xl border border-hairline">
              <div className="flex items-start gap-4">
                <span className="w-7 h-7 rounded-full bg-ink text-white text-xs font-bold flex items-center justify-center shrink-0">
                  1
                </span>
                <div>
                  <div className="font-semibold text-sm text-ink">Create your creator profile</div>
                  <div className="text-xs text-ink-muted mt-0.5">
                    Claim your Collabs handle and primary content niche.
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="w-7 h-7 rounded-full bg-card border border-hairline text-xs font-bold flex items-center justify-center shrink-0 text-ink">
                  2
                </span>
                <div>
                  <div className="font-semibold text-sm text-ink">Sync live social metrics</div>
                  <div className="text-xs text-ink-muted mt-0.5">
                    Auto-generate a verified media kit from TikTok, IG, or YouTube.
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="w-7 h-7 rounded-full bg-card border border-hairline text-xs font-bold flex items-center justify-center shrink-0 text-ink">
                  3
                </span>
                <div>
                  <div className="font-semibold text-sm text-ink">Connect instant payouts</div>
                  <div className="text-xs text-ink-muted mt-0.5">
                    0% payout fee with escrow funds released in under 2 minutes.
                  </div>
                </div>
              </div>
            </div>
            </StaggerItem>
          </StaggerGroup>

          {/* RIGHT ONBOARDING CARD */}
          <Reveal
            immediate
            delay={0.12}
            y={20}
            scale={0.99}
            className="lg:col-span-6 lg:col-start-7 bg-card rounded-3xl p-7 sm:p-10 border border-hairline shadow-sm"
          >
            {/* Choose Your Role Switcher */}
            <div className="mb-7">
              <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-muted block mb-2.5">
                Choose Your Role
              </span>
              <div
                role="tablist"
                aria-label="Choose your role"
                className="grid grid-cols-2 gap-1.5 bg-panel border border-hairline rounded-2xl p-1.5"
              >
                {(
                  [
                    { id: 'creator', label: "I'm a Creator", icon: User },
                    { id: 'brand', label: "I'm a Brand", icon: Store },
                  ] as const
                ).map(({ id, label, icon: RoleIcon }) => {
                  const active = role === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => handleRoleChange(id)}
                      className={`relative py-3 px-4 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap ${
                        active ? 'text-white' : 'text-ink-muted hover:text-ink'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="start-role-pill"
                          transition={SPRING_SNAPPY}
                          className="absolute inset-0 rounded-xl bg-ink shadow-xs"
                        />
                      )}
                      <RoleIcon className="w-4 h-4 relative z-10 shrink-0" />
                      <span className="relative z-10">{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.h2
                key={role}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: PREMIUM_EASE }}
                className="font-display text-2xl font-semibold tracking-tight text-ink mb-6"
              >
                {isCreator ? 'Create your creator account' : 'Create your brand account'}
              </motion.h2>
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="sc-name"
                    className="text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-muted"
                  >
                    Full Name
                  </label>
                  <input
                    id="sc-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={isCreator ? 'Maya Lin' : 'Jordan Ellis'}
                    className="w-full rounded-2xl border border-hairline bg-canvas px-4 py-3 text-sm text-ink placeholder:text-ink-muted/70 focus:border-ink focus:outline-none"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="sc-handle"
                    className="text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-muted"
                  >
                    {isCreator ? 'Creator Handle' : 'Brand Name'}
                  </label>
                  <input
                    id="sc-handle"
                    type="text"
                    value={handle}
                    onChange={(e) => setHandle(e.target.value)}
                    placeholder={isCreator ? '@mayalin' : 'Solstice Skincare'}
                    className="w-full rounded-2xl border border-hairline bg-canvas px-4 py-3 text-sm text-ink placeholder:text-ink-muted/70 focus:border-ink focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="sc-email"
                  className="text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-muted"
                >
                  Work Email
                </label>
                <input
                  id="sc-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={isCreator ? 'maya@studio.co' : 'team@solstice.co'}
                  className="w-full rounded-2xl border border-hairline bg-canvas px-4 py-3 text-sm text-ink placeholder:text-ink-muted/70 focus:border-ink focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="sc-niche"
                  className="text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-muted"
                >
                  {isCreator ? 'Primary Niche' : 'Brand Category'}
                </label>
                <select
                  id="sc-niche"
                  value={niche}
                  onChange={(e) => setNiche(e.target.value)}
                  className="w-full rounded-2xl border border-hairline bg-canvas px-4 py-3 text-sm text-ink focus:border-ink focus:outline-none"
                >
                  <option>Skincare &amp; Beauty</option>
                  <option>Tech &amp; Desk Setup</option>
                  <option>Fitness &amp; Wellness</option>
                  <option>Food &amp; Lifestyle</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-muted">
                  {isCreator ? 'Connect Social Accounts' : 'Target Channels'}
                </span>
                <div className="grid grid-cols-3 gap-3">
                  {SOCIAL_CHANNELS.map(({ name: channel, icon: Icon }) => {
                    const connected = socials.includes(channel);
                    return (
                      <button
                        key={channel}
                        type="button"
                        onClick={() => toggleSocial(channel)}
                        className={`rounded-2xl py-3 px-3 text-xs font-semibold flex items-center justify-center gap-1.5 border transition-colors whitespace-nowrap ${
                          connected
                            ? 'bg-ink text-white border-ink'
                            : 'bg-panel border-hairline text-ink hover:bg-surface-variant'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5 shrink-0" />
                        <span>{channel}</span>
                        {connected && <Check className="w-3.5 h-3.5 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {error && (
                <p className="text-xs font-medium text-red-700" role="alert">
                  {error}
                </p>
              )}

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 bg-ink text-white py-3.5 px-6 rounded-full font-medium text-sm hover:bg-ink/90 btn-press"
                >
                  {isCreator ? 'Create account & continue' : 'Create brand account'}
                </button>
                <Link
                  href={isCreator ? '/media-kit-builder' : '/hire-creators'}
                  className="text-center border border-hairline bg-card text-ink py-3.5 px-6 rounded-full font-medium text-sm hover:bg-panel btn-press whitespace-nowrap"
                >
                  {isCreator ? 'Build Media Kit' : 'Post a Brief'}
                </Link>
              </div>

              <AnimatedCollapse open={submittedRole !== null}>
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-medium px-4 py-3 rounded-xl">
                  {submittedRole === 'brand' ? (
                    <>
                      Brand workspace created!{' '}
                      <Link href="/brand-deals" className="underline font-semibold">
                        View matched creators &amp; ratings
                      </Link>{' '}
                      or publish a{' '}
                      <Link href="/hire-creators" className="underline font-semibold">
                        Campaign Brief
                      </Link>
                      .
                    </>
                  ) : (
                    <>
                      Profile created!{' '}
                      <Link href="/creator-deals" className="underline font-semibold">
                        View open brand deals &amp; ratings
                      </Link>{' '}
                      or customize your{' '}
                      <Link href="/media-kit-builder" className="underline font-semibold">
                        Media Kit
                      </Link>
                      .
                    </>
                  )}
                </div>
              </AnimatedCollapse>
            </form>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
