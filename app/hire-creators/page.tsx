'use client';

import Link from 'next/link';
import { useState } from 'react';
import { NicheCategory, formatCurrency } from '@/lib/collabs-data';
import { useCollabs } from '@/components/CollabsProvider';
import { RoleMismatchGuard } from '@/components/RoleMismatchGuard';
import { AnimatedCollapse, Reveal } from '@/components/motion/MotionPrimitives';

const DELIVERABLE_OPTIONS = ['2× TikTok Videos', '1× IG Reel', '30d Whitelisting'];

export default function HireCreatorsPage() {
  const { addCampaignBrief, joinedProfile } = useCollabs();
  const [title, setTitle] = useState('Spring Hydration Serum Launch');
  const [niche, setNiche] = useState<Exclude<NicheCategory, 'All Niches'>>('Skincare & Beauty');
  const [budgetInput, setBudgetInput] = useState('2500');
  const [creatorCount, setCreatorCount] = useState('10');
  const [selectedDeliverables, setSelectedDeliverables] = useState<string[]>([
    '2× TikTok Videos',
    '30d Whitelisting',
  ]);
  const [guidelines, setGuidelines] = useState(
    'Show morning application routine in natural daylight, highlight barrier-repair texture, and include unique UTM link in bio.'
  );
  const [published, setPublished] = useState(false);

  const toggleDeliverable = (option: string) => {
    setSelectedDeliverables((prev) =>
      prev.includes(option) ? prev.filter((item) => item !== option) : [...prev, option]
    );
  };

  const budgetNumeric = Math.max(0, Number(String(budgetInput).replace(/[^\d.]/g, '')) || 0);
  const creatorsNumeric = Math.max(1, Number(creatorCount) || 10);
  const totalEscrow = budgetNumeric * creatorsNumeric;

  const handlePublish = (event: React.FormEvent) => {
    event.preventDefault();
    if (!title.trim() || budgetNumeric <= 0) return;
    addCampaignBrief({
      brand: 'Your Brand',
      title: title.trim(),
      niche,
      deliverables: selectedDeliverables.join(' + ') || '1× IG Reel',
      budget: budgetNumeric,
      spotsTotal: creatorsNumeric,
      description: guidelines.trim() || 'Vetted creator campaign brief.',
      timeline: 'Draft due within 10 days',
      usageRights: selectedDeliverables.includes('30d Whitelisting')
        ? '30-day organic + whitelisting'
        : '30-day organic usage rights',
    });
    setPublished(true);
  };

  if (joinedProfile?.role === 'creator') {
    return (
      <RoleMismatchGuard
        requiredRole="brand"
        title="Launching briefs is for brands"
        description="Creator accounts cannot publish campaign briefs or send invites to other creators. Browse open brand briefs to submit your pitch."
      />
    );
  }

  return (
    <div className="pt-12 sm:pt-16 pb-20">
      <section className="max-w-[1280px] mx-auto px-6 sm:px-8">
        <div className="mb-8 flex justify-end">
          <Link
            href="/start-as-creator"
            className="text-sm font-medium text-ink-muted hover:text-ink transition-colors"
          >
            Are you a creator? →
          </Link>
        </div>

        <Reveal immediate y={16} className="mb-10">
          <span className="text-xs font-semibold tracking-[0.08em] text-ink-muted block mb-3">
            Brand Campaign Builder
          </span>
          <h1 className="font-display text-[clamp(2.4rem,4.5vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-ink headline-balance mb-3">
            Launch a brief &amp; hire vetted creators
          </h1>
          <p className="text-lg leading-[1.6] text-ink-muted max-w-2xl">
            Define your deliverables, usage rights, and budget per creator. Matched creators receive
            your brief within minutes.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* BRIEF FORM */}
          <Reveal immediate delay={0.08} y={20} className="lg:col-span-7">
          <form
            onSubmit={handlePublish}
            className="bg-card rounded-3xl p-7 sm:p-8 border border-hairline flex flex-col gap-6"
          >
            <div className="flex flex-col gap-1.5">
              <label htmlFor="hc-title" className="text-xs font-semibold text-ink-muted">
                Campaign Title
              </label>
              <input
                id="hc-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-xl border border-hairline bg-canvas px-4 py-3 text-sm text-ink focus:border-ink focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-1 flex flex-col gap-1.5">
                <label htmlFor="hc-niche" className="text-xs font-semibold text-ink-muted">
                  Target Niche
                </label>
                <select
                  id="hc-niche"
                  value={niche}
                  onChange={(e) => setNiche(e.target.value as Exclude<NicheCategory, 'All Niches'>)}
                  className="w-full rounded-xl border border-hairline bg-canvas px-4 py-3 text-sm text-ink focus:border-ink focus:outline-none"
                >
                  <option value="Skincare & Beauty">Skincare &amp; Beauty</option>
                  <option value="Tech & SaaS">Tech &amp; SaaS</option>
                  <option value="Fitness & Wellness">Fitness &amp; Wellness</option>
                  <option value="Food & Lifestyle">Food &amp; Lifestyle</option>
                </select>
              </div>

              <div className="sm:col-span-1 flex flex-col gap-1.5">
                <label htmlFor="hc-budget" className="text-xs font-semibold text-ink-muted">
                  Budget Per Creator
                </label>
                <input
                  id="hc-budget"
                  type="number"
                  min={200}
                  step={50}
                  value={budgetInput}
                  onChange={(e) => setBudgetInput(e.target.value)}
                  className="w-full rounded-xl border border-hairline bg-canvas px-4 py-3 text-sm font-tabular text-ink focus:border-ink focus:outline-none"
                />
              </div>

              <div className="sm:col-span-1 flex flex-col gap-1.5">
                <label htmlFor="hc-count" className="text-xs font-semibold text-ink-muted">
                  Creator Spots
                </label>
                <input
                  id="hc-count"
                  type="number"
                  min={1}
                  max={100}
                  value={creatorCount}
                  onChange={(e) => setCreatorCount(e.target.value)}
                  className="w-full rounded-xl border border-hairline bg-canvas px-4 py-3 text-sm font-tabular text-ink focus:border-ink focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-xs font-semibold text-ink-muted">Required Deliverables</span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {DELIVERABLE_OPTIONS.map((option) => {
                  const checked = selectedDeliverables.includes(option);
                  return (
                    <label
                      key={option}
                      className={`flex items-center gap-2.5 p-3 rounded-xl border text-xs font-semibold cursor-pointer transition-colors ${
                        checked
                          ? 'border-ink bg-panel text-ink'
                          : 'border-hairline bg-canvas text-ink-muted hover:text-ink'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleDeliverable(option)}
                        className="rounded border-hairline text-ink focus:ring-ink"
                      />
                      <span>{option}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="hc-guidelines" className="text-xs font-semibold text-ink-muted">
                Creative Guidelines
              </label>
              <textarea
                id="hc-guidelines"
                rows={3}
                value={guidelines}
                onChange={(e) => setGuidelines(e.target.value)}
                className="w-full rounded-xl border border-hairline bg-canvas px-4 py-3 text-sm text-ink focus:border-ink focus:outline-none resize-none"
              />
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                className="bg-ink text-white px-6 py-3.5 rounded-full text-sm font-medium hover:bg-ink/90 btn-press whitespace-nowrap"
              >
                Publish Brief &amp; Match Creators
              </button>
              <Link
                href="/marketplace?tab=creators"
                className="border border-hairline bg-card text-ink px-6 py-3.5 rounded-full text-sm font-medium hover:bg-panel btn-press whitespace-nowrap"
              >
                Browse Vetted Creators
              </Link>
            </div>

            <AnimatedCollapse open={published}>
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-medium px-4 py-3 rounded-xl">
                Campaign brief published! 28 matching creators have been notified.{' '}
                <Link href="/brand-deals" className="underline font-semibold">
                  Review matched creators &amp; ratings →
                </Link>
              </div>
            </AnimatedCollapse>
          </form>
          </Reveal>

          {/* RIGHT FORECAST PANEL */}
          <Reveal immediate delay={0.14} y={20} className="lg:col-span-5 bg-panel rounded-3xl p-7 sm:p-8 border border-hairline flex flex-col gap-6">
            <div className="flex justify-between items-center gap-3">
              <span className="text-xs font-medium text-ink-muted">Campaign Forecast</span>
              <span className="text-xs font-semibold text-emerald-700">96% Match Confidence</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-card p-5 rounded-2xl border border-hairline">
                <div className="font-tabular text-2xl font-bold text-ink">142</div>
                <div className="text-xs text-ink-muted mt-1">Vetted creators in niche</div>
              </div>
              <div className="bg-card p-5 rounded-2xl border border-hairline">
                <div className="font-tabular text-2xl font-bold text-ink">
                  {((creatorsNumeric * 180) / 1000).toFixed(1)}M
                </div>
                <div className="text-xs text-ink-muted mt-1">Est. organic impressions</div>
              </div>
            </div>

            <div className="bg-card p-5 rounded-2xl border border-hairline flex flex-col gap-3 text-sm">
              <div className="flex justify-between gap-2">
                <span className="text-ink-muted">
                  {creatorsNumeric} Creators × {formatCurrency(budgetNumeric)}
                </span>
                <span className="font-tabular font-semibold text-ink">
                  {formatCurrency(totalEscrow)}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-ink-muted">Escrow Protection</span>
                <span className="text-emerald-700 font-medium">Included</span>
              </div>
              <div className="flex justify-between gap-2 pt-3 border-t border-hairline font-bold text-ink">
                <span>Total Escrow Deposit</span>
                <span className="font-tabular">{formatCurrency(totalEscrow)}</span>
              </div>
            </div>

            <Link
              href="/brand-deals"
              className="text-sm font-medium text-ink nav-link-underline py-0.5 self-start"
            >
              Inspect matched creators &amp; delivery ratings →
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
