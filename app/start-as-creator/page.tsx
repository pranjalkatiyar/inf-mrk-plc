'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Check, Link2 } from 'lucide-react';
import { useCollabs } from '@/components/CollabsProvider';

const SOCIAL_CHANNELS = ['TikTok', 'Instagram', 'YouTube'] as const;

export default function StartAsCreatorPage() {
  const { setJoinedProfile, joinedProfile } = useCollabs();
  const [name, setName] = useState(
    joinedProfile?.role === 'creator' ? joinedProfile.name : ''
  );
  const [handle, setHandle] = useState(
    joinedProfile?.role === 'creator' ? joinedProfile.handleOrCompany : ''
  );
  const [email, setEmail] = useState(
    joinedProfile?.role === 'creator' ? joinedProfile.email : ''
  );
  const [niche, setNiche] = useState('Skincare & Beauty');
  const [socials, setSocials] = useState<string[]>(['TikTok']);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const toggleSocial = (channel: string) => {
    setSocials((prev) =>
      prev.includes(channel) ? prev.filter((item) => item !== channel) : [...prev, channel]
    );
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !handle.trim() || !email.includes('@')) {
      setError('Enter your full name, creator handle, and a valid email address.');
      return;
    }
    setError('');
    setJoinedProfile({
      role: 'creator',
      name: name.trim(),
      email: email.trim(),
      handleOrCompany: handle.trim().startsWith('@') ? handle.trim() : `@${handle.trim()}`,
      niche,
      connectedSocials: socials,
      joinedAt: new Date().toISOString(),
    });
    setSubmitted(true);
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
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div>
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
            </div>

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
          </div>

          {/* RIGHT ONBOARDING CARD */}
          <div className="lg:col-span-6 lg:col-start-7 bg-card rounded-3xl p-7 sm:p-10 border border-hairline shadow-sm">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-ink mb-6">
              Create your creator account
            </h2>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="sc-name" className="text-xs font-semibold text-ink-muted">
                    Full Name
                  </label>
                  <input
                    id="sc-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Maya Lin"
                    className="w-full rounded-xl border border-hairline bg-canvas px-4 py-3 text-sm text-ink focus:border-ink focus:outline-none"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="sc-handle" className="text-xs font-semibold text-ink-muted">
                    Creator Handle
                  </label>
                  <input
                    id="sc-handle"
                    type="text"
                    value={handle}
                    onChange={(e) => setHandle(e.target.value)}
                    placeholder="@mayalin"
                    className="w-full rounded-xl border border-hairline bg-canvas px-4 py-3 text-sm text-ink focus:border-ink focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="sc-email" className="text-xs font-semibold text-ink-muted">
                  Work Email
                </label>
                <input
                  id="sc-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="maya@studio.co"
                  className="w-full rounded-xl border border-hairline bg-canvas px-4 py-3 text-sm text-ink focus:border-ink focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="sc-niche" className="text-xs font-semibold text-ink-muted">
                  Primary Niche
                </label>
                <select
                  id="sc-niche"
                  value={niche}
                  onChange={(e) => setNiche(e.target.value)}
                  className="w-full rounded-xl border border-hairline bg-canvas px-4 py-3 text-sm text-ink focus:border-ink focus:outline-none"
                >
                  <option>Skincare &amp; Beauty</option>
                  <option>Tech &amp; Desk Setup</option>
                  <option>Fitness &amp; Wellness</option>
                  <option>Food &amp; Lifestyle</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-ink-muted">
                  Connect Social Accounts
                </span>
                <div className="grid grid-cols-3 gap-3">
                  {SOCIAL_CHANNELS.map((channel) => {
                    const connected = socials.includes(channel);
                    return (
                      <button
                        key={channel}
                        type="button"
                        onClick={() => toggleSocial(channel)}
                        className={`rounded-xl py-3 px-3 text-xs font-semibold flex items-center justify-center gap-1.5 border transition-colors whitespace-nowrap ${
                          connected
                            ? 'bg-ink text-white border-ink'
                            : 'bg-panel border-hairline text-ink hover:bg-surface-variant'
                        }`}
                      >
                        {connected ? (
                          <Check className="w-3.5 h-3.5 shrink-0" />
                        ) : (
                          <Link2 className="w-3.5 h-3.5 shrink-0" />
                        )}
                        {channel}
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
                  className="flex-1 bg-ink text-white py-3.5 px-6 rounded-full font-medium text-sm hover:bg-ink/90 transition-colors"
                >
                  Create account &amp; continue
                </button>
                <Link
                  href="/media-kit-builder"
                  className="text-center border border-hairline bg-card text-ink py-3.5 px-6 rounded-full font-medium text-sm hover:bg-panel transition-colors whitespace-nowrap"
                >
                  Build Media Kit
                </Link>
              </div>

              {submitted && (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-medium px-4 py-3 rounded-xl">
                  Profile created!{' '}
                  <Link href="/creator-deals" className="underline font-semibold">
                    View open brand deals &amp; ratings
                  </Link>{' '}
                  or customize your{' '}
                  <Link href="/media-kit-builder" className="underline font-semibold">
                    Media Kit
                  </Link>
                  .
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
