'use client';

import Link from 'next/link';
import { useState } from 'react';
import {
  Check,
  ClipboardCheck,
  LineChart,
  Package,
  Scale,
} from 'lucide-react';
import {
  CreatorProfile,
  INITIAL_CREATORS,
  formatCurrency,
} from '@/lib/collabs-data';
import { useCollabs } from '@/components/CollabsProvider';
import { SafeImage } from '@/components/SafeImage';
import { LaunchCampaignModal } from '@/components/LaunchCampaignModal';
import { SendBriefModal } from '@/components/SendBriefModal';
import { motion } from 'motion/react';
import {
  Reveal,
  SPRING_SNAPPY,
  StaggerGroup,
  StaggerItem,
} from '@/components/motion/MotionPrimitives';

const BRAND_CAPABILITIES = [
  {
    icon: ClipboardCheck,
    title: 'Audience & Fraud Vetting',
    description:
      'Every creator profile is audited for bot followers, comment authenticity, and regional audience fit before you send a brief.',
  },
  {
    icon: Scale,
    title: 'Automated Contracts & Usage Rights',
    description:
      'Standardized legal agreements cover exclusivity, perpetual or timed licensing, and Spark Ads whitelisting in one click.',
  },
  {
    icon: Package,
    title: 'Automated Product Seeding',
    description:
      'Sync Shopify to ship sample kits directly to approved creators with automatic tracking and delivery alerts.',
  },
  {
    icon: LineChart,
    title: 'Real-Time Revenue Attribution',
    description:
      'Track UTM links, unique promo codes, EMV, and creator-level ROAS from a single live dashboard.',
  },
];

export default function ForBrandsPage() {
  const { confirmedCreatorIds, toggleConfirmCreator, openJoinModal } = useCollabs();
  const [launchOpen, setLaunchOpen] = useState(false);
  const [selectedCreator, setSelectedCreator] = useState<CreatorProfile | null>(null);

  const confirmedCount = 9 + confirmedCreatorIds.length;

  return (
    <div className="pt-14 sm:pt-20 pb-16">
      {/* Hero */}
      <section className="max-w-[1280px] mx-auto px-6 sm:px-8 mb-24 sm:mb-28">
        <StaggerGroup
          immediate
          stagger={0.08}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
        >
          <div className="lg:col-span-7 flex flex-col gap-6">
            <StaggerItem y={14}>
              <span className="text-xs font-semibold tracking-[0.08em] text-ink-muted block">
                For Brands
              </span>
            </StaggerItem>
            <StaggerItem y={20}>
              <h1 className="font-display text-[clamp(2.6rem,5vw,4.75rem)] font-semibold leading-[1.04] tracking-[-0.04em] text-ink headline-balance">
                Scale creator campaigns with measurable ROI
              </h1>
            </StaggerItem>
            <StaggerItem y={16}>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/hire-creators"
                  className="bg-ink text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-ink/90 btn-press whitespace-nowrap"
                >
                  Launch a campaign
                </Link>
                <Link
                  href="/brand-deals"
                  className="border border-hairline bg-card text-ink px-6 py-3 rounded-full text-sm font-medium hover:bg-panel btn-press whitespace-nowrap"
                >
                  Review creator ratings
                </Link>
              </div>
            </StaggerItem>
          </div>

          <StaggerItem y={18} className="lg:col-span-4 lg:col-start-9 flex flex-col gap-6 lg:pt-10">
            <p className="text-lg leading-[1.6] tracking-[-0.01em] text-ink-muted">
              Discover vetted creators with verified audience data, automate contracts and usage
              rights, and track every dollar of attributed revenue.
            </p>
            <div className="grid grid-cols-3 gap-5 pt-5 border-t border-hairline">
              <div>
                <div className="font-tabular text-2xl font-bold text-ink">4.6x</div>
                <div className="text-xs text-ink-muted mt-1">Avg. campaign ROAS</div>
              </div>
              <div>
                <div className="font-tabular text-2xl font-bold text-ink">96%</div>
                <div className="text-xs text-ink-muted mt-1">Audience authenticity</div>
              </div>
              <div>
                <div className="font-tabular text-2xl font-bold text-ink">&lt; 48h</div>
                <div className="text-xs text-ink-muted mt-1">Brief-to-match</div>
              </div>
            </div>
          </StaggerItem>
        </StaggerGroup>
      </section>

      {/* Brand Campaign Console Preview */}
      <section className="max-w-[1280px] mx-auto px-6 sm:px-8 mb-24 sm:mb-32">
        <Reveal scale={0.988} y={20}>
        <div className="bg-panel rounded-3xl p-6 sm:p-10 border border-hairline">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
            <div className="flex items-center gap-4">
              <div className="hidden sm:block relative w-16 h-12 rounded-xl overflow-hidden border border-hairline bg-card shrink-0">
                <SafeImage
                  src="/images/collabs-campaign-set.jpg"
                  alt="Spring Hydration Launch product bottles"
                  fill
                  sizes="64px"
                  className="object-cover"
                  fallbackLabel="Campaign"
                />
              </div>
              <div>
                <div className="text-xs font-medium text-ink-muted mb-0.5">Campaign Console</div>
                <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-ink">
                  Spring Hydration Launch — Creator Shortlist
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold text-emerald-700 font-tabular whitespace-nowrap">
                {confirmedCount} of 15 Creators Confirmed
              </span>
            </div>
          </div>

          <StaggerGroup stagger={0.08} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {INITIAL_CREATORS.map((creator) => {
              const isConfirmed = confirmedCreatorIds.includes(creator.id);
              return (
                <StaggerItem key={creator.id}>
                  <div className="bg-card rounded-2xl p-6 border border-hairline flex flex-col gap-5 group card-hover-lift h-full">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="relative w-11 h-11 rounded-full overflow-hidden border border-hairline bg-panel shrink-0">
                          <SafeImage
                            src={creator.avatar}
                            alt={creator.name}
                            fill
                            sizes="44px"
                            className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                            fallbackLabel={creator.initials}
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="font-semibold text-sm text-ink truncate">
                            {creator.name}
                          </div>
                          <div className="text-xs text-ink-muted truncate">
                            {creator.followers} · {creator.engagementRate} eng.
                          </div>
                        </div>
                      </div>
                      <span className="font-tabular text-xs font-medium text-ink-muted shrink-0">
                        {creator.matchPercent}% match
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3 pt-4 border-t border-hairline text-sm">
                      <span className="text-ink-muted truncate">{creator.deliverableSummary}</span>
                      <span className="font-tabular font-semibold text-ink shrink-0">
                        {formatCurrency(creator.startingRate)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 pt-1 mt-auto">
                      <button
                        type="button"
                        onClick={() => toggleConfirmCreator(creator.id)}
                        className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-full text-xs font-medium border btn-press whitespace-nowrap ${
                          isConfirmed
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                            : 'bg-canvas text-ink border-hairline hover:bg-panel'
                        }`}
                      >
                        {isConfirmed && (
                          <motion.span
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={SPRING_SNAPPY}
                            className="inline-flex"
                          >
                            <Check className="w-3.5 h-3.5" />
                          </motion.span>
                        )}
                        {isConfirmed ? 'Confirmed' : 'Confirm spot'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedCreator(creator)}
                        className="py-2 px-4 rounded-full bg-ink text-white text-xs font-medium hover:bg-ink/90 btn-press whitespace-nowrap shrink-0"
                      >
                        Send brief
                      </button>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
        </Reveal>
      </section>

      {/* Brand Capabilities Grid */}
      <section className="max-w-[1280px] mx-auto px-6 sm:px-8 mb-24 sm:mb-32">
        <Reveal className="mb-12">
          <h2 className="font-display text-[clamp(2rem,3.5vw,3.25rem)] font-semibold tracking-[-0.03em] leading-[1.08] text-ink mb-4">
            Built for modern growth &amp; brand teams
          </h2>
          <p className="text-lg text-ink-muted max-w-2xl leading-[1.6]">
            Replace manual outreach spreadsheets and fragmented agencies with one end-to-end creator
            operating system.
          </p>
        </Reveal>

        <StaggerGroup stagger={0.08} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {BRAND_CAPABILITIES.map((cap) => {
            const Icon = cap.icon;
            return (
              <StaggerItem key={cap.title}>
                <div className="bg-card rounded-2xl p-8 border border-hairline flex flex-col gap-4 h-full group card-hover-lift">
                  <Icon
                    className="w-5 h-5 text-ink transition-transform duration-300 group-hover:scale-110"
                    strokeWidth={1.75}
                  />
                  <h3 className="font-display text-[22px] font-semibold tracking-tight text-ink">
                    {cap.title}
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed">{cap.description}</p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </section>

      {/* Sign Off */}
      <Reveal className="max-w-[1280px] mx-auto px-6 sm:px-8 mb-10 text-center flex flex-col items-center">
        <h2 className="font-display text-[clamp(2rem,3.5vw,2.75rem)] font-semibold tracking-[-0.03em] text-ink mb-7 max-w-2xl leading-[1.1] headline-balance">
          Launch your next creator campaign this week
        </h2>
        <div className="flex flex-wrap justify-center gap-4">
          <button
            type="button"
            onClick={() => openJoinModal('brand')}
            className="bg-ink text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-ink/90 btn-press whitespace-nowrap"
          >
            Book a brand demo
          </button>
          <Link
            href="/marketplace"
            className="border border-hairline bg-card text-ink px-6 py-3 rounded-full text-sm font-medium hover:bg-panel btn-press whitespace-nowrap"
          >
            Browse live briefs
          </Link>
        </div>
      </Reveal>

      <LaunchCampaignModal open={launchOpen} onClose={() => setLaunchOpen(false)} />
      <SendBriefModal
        creator={selectedCreator}
        onClose={() => setSelectedCreator(null)}
      />
    </div>
  );
}
