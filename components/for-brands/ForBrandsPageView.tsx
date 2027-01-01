'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  ArrowRight,
  BadgeCheck,
  Check,
  ClipboardCheck,
  FileText,
  LineChart,
  Package,
  Plus,
  Scale,
  ShieldCheck,
  TrendingUp,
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

const BRAND_NAV_LINKS = [
  { label: 'For Creators', href: '/for-creators' },
  { label: 'For Brands', href: '/for-brands' },
  { label: 'Marketplace', href: '/marketplace' },
  { label: 'Payouts', href: '/payouts' },
];

const BRAND_METRICS = [
  { value: '4.6×', label: 'Average attributed campaign ROAS across consumer brands.' },
  { value: '96.2%', label: 'Verified authentic audience reach after automated bot checks.' },
  { value: '<48h', label: 'Typical time from posting a brief to curated creator shortlist.' },
  { value: '100%', label: 'Itemized licensing, usage windows, and rights tracked in one place.' },
];

const BRAND_STEPS = [
  {
    index: '01',
    title: 'Publish a structured brief',
    desc: 'Set your deliverables, target audience, budget range, and optional paid-ad usage windows once—zero scattered email attachments.',
  },
  {
    index: '02',
    title: 'Review vetted creator matches',
    desc: 'Compare authenticity scores, live engagement rates, past campaign ROI, and transparent flat rates before you confirm a single spot.',
  },
  {
    index: '03',
    title: 'Ship, approve & track revenue',
    desc: 'Sync Shopify seeding, approve drafts in one calm thread, and attribute every click, code, and order back to each creator.',
  },
];

const ROAS_BARS = [
  { label: 'Wk 1', pct: 34, val: '2.1×' },
  { label: 'Wk 2', pct: 48, val: '2.9×' },
  { label: 'Wk 3', pct: 62, val: '3.4×' },
  { label: 'Wk 4', pct: 74, val: '4.0×' },
  { label: 'Wk 5', pct: 86, val: '4.3×' },
  { label: 'Wk 6', pct: 98, val: '4.6×' },
];

const BRAND_FAQS = [
  {
    q: 'How are creators vetted before we send a brief?',
    a: 'Every creator profile connects directly to live platform analytics and is checked for audience authenticity, suspicious follower spikes, comment quality, and regional demographic accuracy.',
  },
  {
    q: 'Can we license creator videos for Meta and TikTok paid ads?',
    a: 'Yes. Every brief lets you add optional 30–90 day organic usage, Spark Ads whitelisting, raw selects, and category exclusivity as transparent itemized line items.',
  },
  {
    q: 'How does product seeding work for launch campaigns?',
    a: 'Connect Shopify or upload shipping details once. When you confirm a creator spot, sample kits trigger automatically with tracking links and delivery alerts inside the campaign thread.',
  },
  {
    q: 'Can we start with a small pilot before scaling?',
    a: 'Absolutely. Most teams launch with 3–5 creators on a single product drop, verify attributed ROAS in the live console, and scale repeatable creators into monthly retainers.',
  },
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

function AnimatedBrandMetric({ value, reduced }: { value: string; reduced: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (reduced || !inView) return;
    const match = value.match(/^([^0-9]*)([\d.,]+)(.*)$/);
    if (!match) return;
    const [, prefix, numStr, suffix] = match;
    const target = Number(numStr.replace(/,/g, ''));
    if (!Number.isFinite(target)) return;
    const hasDecimal = numStr.includes('.');
    const decimals = hasDecimal ? (numStr.split('.')[1]?.length ?? 0) : 0;

    let frame = 0;
    const duration = 880;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = target * eased;
      const formatted = hasDecimal ? current.toFixed(decimals) : String(Math.round(current));
      setDisplay(`${prefix}${formatted}${suffix}`);
      if (t < 1) frame = requestAnimationFrame(tick);
      else setDisplay(value);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduced, value]);

  return (
    <div
      ref={ref}
      className="dg-num tabular-nums"
      style={{ fontSize: 'clamp(38px, 3.8vw, 56px)', color: 'var(--ink)' }}
    >
      {reduced ? value : display}
    </div>
  );
}

const BRAND_PILLARS = [
  {
    id: 'vetting',
    num: '01',
    spine: 'Audience Vetting',
    eyebrow: 'Audience Integrity',
    title: 'Audience & Fraud Vetting',
    desc: 'Every profile is audited for bot followers, comment authenticity, and real regional buyer overlap before your team sends a brief.',
    bg: '#faf7f5',
    dark: false,
    icon: ClipboardCheck,
    accent: 'var(--rose-deep)',
  },
  {
    id: 'rights',
    num: '02',
    spine: 'Usage Rights',
    eyebrow: 'Rights & Licensing',
    title: 'Automated Contracts & Rights',
    desc: 'Standardized agreements cover timed organic licensing, Spark Ads whitelisting, and category exclusivity windows in one click.',
    bg: '#eef3ec',
    dark: false,
    icon: Scale,
    accent: '#2f7a4a',
  },
  {
    id: 'seeding',
    num: '03',
    spine: 'Shopify Seeding',
    eyebrow: 'Seeding Automation',
    title: 'Automated Product Seeding',
    desc: 'Sync Shopify to ship sample kits directly to approved creators with automatic tracking and delivery alerts inside the thread.',
    bg: '#f8f5e6',
    dark: false,
    icon: Package,
    accent: '#7c6216',
  },
  {
    id: 'roas',
    num: '04',
    spine: 'Live Attribution',
    eyebrow: 'Revenue Attribution',
    title: 'Real-Time Revenue Attribution',
    desc: 'Track UTM links, unique promo codes, EMV, and creator-level ROAS from a single live view—rolling 6-week average at 4.6× ROAS.',
    bg: '#141416',
    dark: true,
    icon: LineChart,
    accent: 'var(--rose)',
  },
];

function CapabilityVisual({ id, reduced }: { id: string; reduced: boolean }) {
  if (id === 'vetting') {
    const bars = [
      { label: 'Verified real followers', pct: 96, color: 'var(--ink)' },
      { label: 'Authentic comment sentiment', pct: 92, color: 'var(--rose-deep)' },
      { label: 'Target US/EU buyer overlap', pct: 84, color: 'var(--sage)' },
    ];
    return (
      <div className="flex flex-col gap-3.5 pt-5 border-t border-[var(--border)]">
        {bars.map((bar, i) => (
          <div key={bar.label} className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-[12.5px]">
              <span className="text-[var(--ink-secondary)]">{bar.label}</span>
              <span className="tabular-nums font-medium text-[var(--ink)]">{bar.pct}%</span>
            </div>
            <div className="h-1.5 rounded-full bg-[var(--border)]/80 overflow-hidden">
              <motion.div
                initial={reduced ? false : { scaleX: 0 }}
                animate={{ scaleX: bar.pct / 100 }}
                transition={{ duration: 0.65, delay: 0.08 + i * 0.09, ease: EASE_OUT }}
                className="h-full w-full origin-left rounded-full"
                style={{ background: bar.color }}
              />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (id === 'rights') {
    const rows = [
      ['Organic social rights', '30–90 days'],
      ['Paid Spark / Meta ads', 'Itemized toggle'],
      ['Category exclusivity', 'Custom window'],
    ];
    return (
      <div className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)] text-[13.5px]">
        {rows.map(([k, v], i) => (
          <motion.div
            key={k}
            initial={reduced ? false : { opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35, delay: 0.08 + i * 0.07, ease: EASE_OUT }}
            className="py-3.5 flex items-center justify-between gap-4"
          >
            <span className="text-[var(--ink-secondary)]">{k}</span>
            <span className="font-medium text-[var(--ink)]">{v}</span>
          </motion.div>
        ))}
      </div>
    );
  }

  if (id === 'seeding') {
    const steps = [
      { step: 'Spot confirmed · size & address synced', state: 'Done', color: '#2f7a4a' },
      { step: 'Shopify fulfillment label created', state: 'In transit', color: 'var(--rose-deep)' },
      { step: 'Delivered · filming timer started', state: 'Next', color: 'var(--border)' },
    ];
    return (
      <div className="relative pl-5 flex flex-col gap-4 pt-2">
        <motion.div
          initial={reduced ? false : { scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.55, ease: EASE_OUT }}
          className="absolute left-[4.5px] top-3 bottom-3 w-[1.5px] origin-top bg-[var(--border)]"
        />
        {steps.map((row, idx) => (
          <motion.div
            key={row.step}
            initial={reduced ? false : { opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35, delay: 0.1 + idx * 0.08, ease: EASE_OUT }}
            className="relative flex items-center justify-between gap-3 text-[13px]"
          >
            <span
              className="absolute -left-5 h-2.5 w-2.5 rounded-full border-2 border-[#f8f5e6]"
              style={{ background: row.color }}
            />
            <span className="text-[var(--ink)] font-medium">{row.step}</span>
            <span className="text-[11.5px] text-[var(--ink-muted)] shrink-0">{row.state}</span>
          </motion.div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-6 gap-2.5 sm:gap-3.5 items-end h-[142px] pt-4 border-t border-white/14">
      {ROAS_BARS.map((bar, idx) => (
        <div key={bar.label} className="flex flex-col items-center gap-2 h-full justify-end">
          <span className="text-[11px] tabular-nums text-white/75">{bar.val}</span>
          <motion.div
            initial={reduced ? false : { scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.6, delay: 0.06 + idx * 0.06, ease: EASE_OUT }}
            className="w-full rounded-t-[10px] origin-bottom"
            style={{
              height: `${bar.pct}%`,
              background:
                idx === ROAS_BARS.length - 1 ? 'var(--rose)' : 'rgba(255, 255, 255, 0.2)',
            }}
          />
          <span className="text-[11px] text-white/55">{bar.label}</span>
        </div>
      ))}
    </div>
  );
}

export function ForBrandsPageView() {
  const { joinedProfile, confirmedCreatorIds, toggleConfirmCreator, openJoinModal } = useCollabs();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [scrolled, setScrolled] = useState(false);
  const [launchOpen, setLaunchOpen] = useState(false);
  const [selectedCreator, setSelectedCreator] = useState<CreatorProfile | null>(null);
  const [shortlistFilter, setShortlistFilter] = useState<'all' | 'confirmed'>('all');
  const [activeCreatorId, setActiveCreatorId] = useState<string>(INITIAL_CREATORS[0]?.id ?? '');
  const [activeCap, setActiveCap] = useState<number>(0);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [creatorCount, setCreatorCount] = useState(12);
  const [avgFee, setAvgFee] = useState(2400);
  const [openFaq, setOpenFaq] = useState(0);

  const { scrollYProgress: pageProgress } = useScroll();
  const smoothProgress = useSpring(pageProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const campaignImgScale = useTransform(heroScroll, [0, 1], [1, 1.08]);
  const campaignImgY = useTransform(heroScroll, [0, 1], ['0%', '6%']);
  const roasChipY = useTransform(heroScroll, [0, 1], ['0%', '-20%']);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const confirmedCount = 9 + confirmedCreatorIds.length;

  const visibleCreators = useMemo(
    () =>
      shortlistFilter === 'confirmed'
        ? INITIAL_CREATORS.filter((c) => confirmedCreatorIds.includes(c.id))
        : INITIAL_CREATORS,
    [shortlistFilter, confirmedCreatorIds]
  );

  const committedShortlistSpend = useMemo(
    () =>
      INITIAL_CREATORS.filter((c) => confirmedCreatorIds.includes(c.id)).reduce(
        (sum, c) => sum + c.startingRate,
        0
      ),
    [confirmedCreatorIds]
  );

  const monthlyBudget = creatorCount * avgFee;
  const estRevenue = Math.round(monthlyBudget * 4.6);
  const estHoursSaved = Math.round(creatorCount * 3.5);

  return (
    <>
      {/* NAV — mirrors main landing page when signed out */}
      {!joinedProfile && (
        <header className={`nav${scrolled ? ' scrolled' : ''}`}>
          <Link href="/" className="nav-logo">
            collabs<span className="dot">.</span>
          </Link>
          <nav className="nav-links" aria-label="Primary navigation">
            {BRAND_NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                style={
                  item.href === '/for-brands'
                    ? { color: 'var(--ink)', fontWeight: 500 }
                    : undefined
                }
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="nav-actions">
            <Link href="/auth?mode=login" className="nav-signin">
              Sign in
            </Link>
            <button
              type="button"
              onClick={() => openJoinModal('brand')}
              className="btn btn-dark btn-sm"
            >
              Book a demo
            </button>
          </div>
        </header>
      )}

      {/* Subtle page scroll progress hairline */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2.5px] z-[120] origin-left pointer-events-none"
        style={{
          scaleX: prefersReducedMotion ? 0 : smoothProgress,
          background:
            'linear-gradient(90deg, var(--sage) 0%, var(--rose) 55%, var(--rose-deep) 100%)',
        }}
      />

      <main>
        {/* HERO — unique dual-panel obsidian studio + preserved campaign image */}
        <section
          id="top"
          ref={heroRef}
          className="relative overflow-x-clip pt-24 pb-10 sm:pt-28 sm:pb-14 lg:pt-28 lg:pb-16"
        >
          <div className="wrap">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              {/* Left: deep obsidian editorial panel for brands */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: EASE_OUT }}
                className="lg:col-span-6 relative overflow-hidden rounded-[30px] bg-[#141416] text-white p-7 sm:p-11 lg:p-12 flex flex-col justify-between gap-10 min-h-[480px] lg:min-h-[600px]"
              >
                {/* Ambient warm-sage soft glow behind dark surface */}
                <motion.div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 -right-16 h-72 w-72 rounded-full blur-3xl opacity-30"
                  style={{
                    background: 'radial-gradient(circle, var(--rose) 0%, transparent 70%)',
                  }}
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { x: [0, -24, 10, 0], y: [0, 18, -8, 0], scale: [1, 1.1, 0.94, 1] }
                  }
                  transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-28 -left-16 h-80 w-80 rounded-full blur-3xl opacity-22"
                  style={{
                    background: 'radial-gradient(circle, var(--sage) 0%, transparent 70%)',
                  }}
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { x: [0, 28, -10, 0], y: [0, -18, 12, 0], scale: [1, 0.94, 1.08, 1] }
                  }
                  transition={{ duration: 17, repeat: Infinity, ease: 'easeInOut' }}
                />

                <div className="relative z-10 flex flex-col items-start gap-6">
                  {/* Pulsing dot pill matching user's exact request */}
                  <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: EASE_OUT }}
                    className="hero-pill glass-surface-dark"
                  >
                    <span className="hero-pill-dot" />
                    For Brands · Verified Creator Campaigns
                  </motion.div>

                  <motion.h1
                    className="h-display text-balance"
                    style={{ fontSize: 'clamp(38px, 4.6vw, 66px)', lineHeight: 1.02 }}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.08, ease: EASE_OUT }}
                  >
                    Scale creator
                    <br />
                    campaigns with{' '}
                    <span style={{ color: 'var(--rose)' }}>measurable ROI.</span>
                  </motion.h1>

                  <motion.p
                    className="max-w-md text-[16px] sm:text-[17px] leading-[1.58] text-white/75"
                    style={{ margin: 0 }}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.16, ease: EASE_OUT }}
                  >
                    Discover vetted creators with verified audience data, automate contracts and
                    paid-ad licensing, ship Shopify seeding kits, and track creator-level ROAS.
                  </motion.p>

                  <motion.div
                    className="flex flex-wrap items-center gap-3 pt-1"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.24, ease: EASE_OUT }}
                  >
                    <motion.div
                      whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.02 }}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                      transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                    >
                      <button
                        type="button"
                        onClick={() => openJoinModal('brand')}
                        className="btn btn-rose btn-lg group"
                      >
                        Book a brand demo
                        <ArrowRight
                          size={16}
                          className="transition-transform duration-200 group-hover:translate-x-1"
                        />
                      </button>
                    </motion.div>
                    <motion.div
                      whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                      transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                    >
                      <Link href="/hire-creators" className="btn btn-ghost-dark btn-lg">
                        Launch a campaign
                      </Link>
                    </motion.div>
                  </motion.div>
                </div>

                {/* Bottom inline stats strip inside dark panel */}
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.34, ease: EASE_OUT }}
                  className="relative z-10 pt-6 border-t border-white/14 grid grid-cols-3 gap-4"
                >
                  <div>
                    <div className="text-[22px] sm:text-[26px] font-medium tabular-nums tracking-[-0.03em]">
                      4.6×
                    </div>
                    <div className="text-[11.5px] text-white/60">Avg. campaign ROAS</div>
                  </div>
                  <div>
                    <div className="text-[22px] sm:text-[26px] font-medium tabular-nums tracking-[-0.03em]">
                      96%
                    </div>
                    <div className="text-[11.5px] text-white/60">Real audience score</div>
                  </div>
                  <div>
                    <div className="text-[22px] sm:text-[26px] font-medium tabular-nums tracking-[-0.03em]">
                      &lt;48h
                    </div>
                    <div className="text-[11.5px] text-white/60">Brief-to-match</div>
                  </div>
                </motion.div>
              </motion.div>

              {/* Right: preserved campaign image showcase with slight detail tweaks & scroll parallax */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.72, delay: 0.1, ease: EASE_OUT }}
                className="lg:col-span-6 relative overflow-hidden rounded-[30px] border border-[var(--border)] bg-[#e8e3dd] min-h-[400px] lg:min-h-[600px]"
              >
                <motion.div
                  className="absolute inset-[-5%]"
                  style={
                    prefersReducedMotion ? undefined : { scale: campaignImgScale, y: campaignImgY }
                  }
                >
                  <Image
                    src="/images/collabs-campaign-set.jpg"
                    alt="Spring Hydration Launch product bottles prepared for creator campaign seeding"
                    fill
                    priority
                    sizes="(max-width: 1024px) 96vw, 48vw"
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(16,14,13,0.16) 0%, rgba(16,14,13,0) 42%, rgba(16,14,13,0.68) 100%)',
                  }}
                />

                {/* Top-right compact glass campaign tag */}
                <div className="absolute top-5 right-5 inline-flex items-center gap-2 px-3.5 py-2 rounded-full glass-surface-dark text-white text-[12px] font-medium">
                  <BadgeCheck size={14} className="text-[#b7c4a2]" />
                  Live Campaign · Q2 Drop
                </div>

                {/* Floating frosted ROAS summary card (tweaked details, subtle continuous drift) */}
                <motion.div
                  style={prefersReducedMotion ? undefined : { y: roasChipY }}
                  className="absolute bottom-5 left-5 right-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
                >
                  <div className="text-white">
                    <div className="text-[12px] text-white/75">Featured launch</div>
                    <div className="text-[22px] sm:text-[26px] font-medium tracking-[-0.025em] leading-tight">
                      Spring Hydration Launch
                    </div>
                    <div className="text-[13px] text-white/80 mt-0.5 tabular-nums">
                      {confirmedCount} of 15 vetted creators confirmed · Shopify seeding synced
                    </div>
                  </div>

                  <motion.div
                    animate={prefersReducedMotion ? undefined : { y: [0, -4, 0] }}
                    transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="rounded-[18px] glass-surface-light px-4 py-3 text-[var(--ink)] shrink-0 self-start sm:self-auto"
                  >
                    <div className="flex items-center gap-1.5 text-[11px] font-medium text-[var(--ink-secondary)]">
                      <TrendingUp size={13} className="text-emerald-700" />
                      Attributed sales lift
                    </div>
                    <div className="text-[22px] font-medium tabular-nums tracking-[-0.03em] leading-tight mt-0.5">
                      +312%
                    </div>
                  </motion.div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* HAIRLINE-RULED IMPACT METRICS STRIP (unique editorial look, zero card clutter) */}
        <section className="py-12 sm:py-16">
          <div className="wrap">
            <div className="border-t border-b border-[var(--border)] py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
              {BRAND_METRICS.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.52, delay: idx * 0.06, ease: EASE_OUT }}
                  className="flex flex-col gap-2"
                >
                  <AnimatedBrandMetric value={item.value} reduced={prefersReducedMotion} />
                  <p className="text-[13.5px] leading-[1.5] text-[var(--ink-secondary)] max-w-[230px]" style={{ margin: 0 }}>
                    {item.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* INTERACTIVE BRAND CAMPAIGN CONSOLE (preserves real shortlist confirm & brief actions) */}
        <section className="section" id="console">
          <div className="wrap">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.22 }}
              transition={{ duration: 0.6, ease: EASE_OUT }}
              className="overflow-hidden rounded-[32px] border border-[var(--border)] bg-[var(--surface-warm)] shadow-[0_32px_72px_-40px_rgba(32,20,14,0.22)]"
            >
              {(() => {
                const activeCreator =
                  visibleCreators.find((c) => c.id === activeCreatorId) ??
                  visibleCreators[0] ??
                  null;
                const activeConfirmed = activeCreator
                  ? confirmedCreatorIds.includes(activeCreator.id)
                  : false;

                return (
                  <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                    {/* Left: open casting roster list with hairline rules */}
                    <div className="lg:col-span-7 p-6 sm:p-9 lg:p-10 flex flex-col justify-between gap-7">
                      <div className="flex flex-col gap-5">
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                          <div className="flex flex-col gap-2.5">
                            <div className="eyebrow">
                              <span className="eyebrow-dot" />
                              Casting Board · Live Shortlist
                            </div>
                            <h2 className="h-sub">Spring Hydration Launch</h2>
                            <p
                              className="text-[14px] leading-[1.55] text-[var(--ink-secondary)] max-w-md"
                              style={{ margin: 0 }}
                            >
                              Select any talent row to inspect verified metrics, lock their spot, or
                              dispatch a structured brief in one click.
                            </p>
                          </div>

                          {/* Segmented filter tabs with sliding indicator */}
                          <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[var(--surface)] border border-[var(--border)] self-start shrink-0">
                            {(['all', 'confirmed'] as const).map((mode) => {
                              const selected = shortlistFilter === mode;
                              return (
                                <button
                                  key={mode}
                                  type="button"
                                  onClick={() => setShortlistFilter(mode)}
                                  className={`relative px-3.5 py-1.5 rounded-full text-[12px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                                    selected
                                      ? 'text-white'
                                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                                  }`}
                                >
                                  {selected && (
                                    <motion.span
                                      layoutId="console-filter-pill"
                                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                                      className="absolute inset-0 rounded-full bg-[var(--ink)]"
                                    />
                                  )}
                                  <span className="relative z-10">
                                    {mode === 'all'
                                      ? `All (${INITIAL_CREATORS.length})`
                                      : `Confirmed (${confirmedCreatorIds.length})`}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Interactive casting roster rows */}
                        {visibleCreators.length === 0 ? (
                          <div className="border-t border-b border-[var(--border)] py-14 text-center flex flex-col items-center gap-3">
                            <p
                              className="text-[14px] text-[var(--ink-secondary)] max-w-sm"
                              style={{ margin: 0 }}
                            >
                              No creators locked yet. Switch back to &ldquo;All&rdquo; to lock a
                              spot on the launch roster.
                            </p>
                            <button
                              type="button"
                              onClick={() => setShortlistFilter('all')}
                              className="btn btn-light btn-sm"
                            >
                              View all creators
                            </button>
                          </div>
                        ) : (
                          <div className="border-t border-[var(--border)]">
                            <AnimatePresence mode="popLayout">
                              {visibleCreators.map((creator, idx) => {
                                const isActive = activeCreator?.id === creator.id;
                                const isConfirmed = confirmedCreatorIds.includes(creator.id);
                                return (
                                  <motion.div
                                    key={creator.id}
                                    layout
                                    initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                                    transition={{ duration: 0.28, delay: idx * 0.04, ease: EASE_OUT }}
                                    onClick={() => setActiveCreatorId(creator.id)}
                                    onMouseEnter={() => setActiveCreatorId(creator.id)}
                                    role="button"
                                    tabIndex={0}
                                    onKeyDown={(e) => {
                                      if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault();
                                        setActiveCreatorId(creator.id);
                                      }
                                    }}
                                    className="relative border-b border-[var(--border)] cursor-pointer group outline-none"
                                  >
                                    {isActive && (
                                      <motion.div
                                        layoutId="roster-active-row"
                                        aria-hidden="true"
                                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                                        className="absolute inset-0 bg-[var(--surface)] -mx-2.5 sm:-mx-3 px-2.5 sm:px-3 rounded-[16px] pointer-events-none"
                                        style={{
                                          boxShadow: '0 14px 30px -24px rgba(29, 29, 31, 0.28)',
                                        }}
                                      />
                                    )}

                                    <div className="relative z-10 py-4 sm:py-5 px-1 flex items-center justify-between gap-4">
                                      <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                                        <span
                                          className={`hidden sm:inline-block text-[11.5px] font-medium tabular-nums w-5 shrink-0 transition-colors ${
                                            isActive
                                              ? 'text-[var(--rose-deep)]'
                                              : 'text-[var(--ink-muted)]'
                                          }`}
                                        >
                                          {String(idx + 1).padStart(2, '0')}
                                        </span>

                                        <div className="relative w-12 h-14 sm:w-14 sm:h-16 rounded-[12px] overflow-hidden bg-[#e7e1da] shrink-0 border border-[var(--border)]">
                                          <SafeImage
                                            src={creator.avatar}
                                            alt={creator.name}
                                            fill
                                            sizes="56px"
                                            className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                                            fallbackLabel={creator.initials}
                                          />
                                        </div>

                                        <div className="min-w-0">
                                          <div className="flex items-center gap-1.5">
                                            <span className="text-[15.5px] sm:text-[16.5px] font-medium tracking-[-0.02em] text-[var(--ink)] truncate">
                                              {creator.name}
                                            </span>
                                            {creator.verified && (
                                              <BadgeCheck
                                                size={14}
                                                className="text-emerald-700 shrink-0"
                                              />
                                            )}
                                          </div>
                                          <div className="text-[12px] text-[var(--ink-muted)] truncate mt-0.5">
                                            {creator.nicheLabel} · {creator.location}
                                          </div>
                                          <div className="flex items-center gap-2.5 text-[11.5px] text-[var(--ink-secondary)] tabular-nums mt-1 sm:hidden">
                                            <span>{creator.followers}</span>
                                            <span>·</span>
                                            <span>{creator.matchPercent}% match</span>
                                          </div>
                                        </div>
                                      </div>

                                      {/* Right compact metrics + instant confirm button */}
                                      <div className="flex items-center gap-4 sm:gap-5 shrink-0">
                                        <div className="hidden sm:flex flex-col items-end text-right tabular-nums">
                                          <span className="text-[13.5px] font-medium text-[var(--ink)]">
                                            {creator.matchPercent}% match
                                          </span>
                                          <span className="text-[11.5px] text-[var(--ink-muted)]">
                                            {creator.followers} · {creator.engagementRate}
                                          </span>
                                        </div>

                                        <motion.button
                                          type="button"
                                          whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            toggleConfirmCreator(creator.id);
                                          }}
                                          className={`inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                                            isConfirmed
                                              ? 'bg-[#eaf3ec] text-[#2f7a4a] border-[#b7c4a2]'
                                              : 'bg-[var(--surface)] text-[var(--ink)] border-[var(--border)] hover:border-[var(--ink)]'
                                          }`}
                                        >
                                          {isConfirmed && (
                                            <motion.span
                                              initial={
                                                prefersReducedMotion
                                                  ? false
                                                  : { scale: 0.4, opacity: 0 }
                                              }
                                              animate={{ scale: 1, opacity: 1 }}
                                              transition={{
                                                type: 'spring',
                                                stiffness: 460,
                                                damping: 20,
                                              }}
                                              className="inline-flex"
                                            >
                                              <Check size={12} />
                                            </motion.span>
                                          )}
                                          {isConfirmed ? 'Locked' : 'Lock spot'}
                                        </motion.button>
                                      </div>
                                    </div>
                                  </motion.div>
                                );
                              })}
                            </AnimatePresence>
                          </div>
                        )}
                      </div>

                      {/* Bottom campaign capacity & committed budget readout */}
                      <div className="flex flex-col gap-3 pt-1">
                        <div className="flex flex-wrap items-center justify-between gap-3 text-[12.5px]">
                          <span className="text-[var(--ink-secondary)] tabular-nums">
                            Campaign roster:{' '}
                            <strong className="font-medium text-[var(--ink)]">
                              {confirmedCount} / 15 spots filled
                            </strong>
                          </span>
                          <span className="text-[var(--ink-secondary)] tabular-nums">
                            Committed shortlist spend:{' '}
                            <AnimatePresence mode="popLayout" initial={false}>
                              <motion.strong
                                key={committedShortlistSpend}
                                initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                                transition={{ duration: 0.2, ease: EASE_OUT }}
                                className="inline-block font-medium text-[var(--ink)]"
                              >
                                {formatCurrency(committedShortlistSpend)}
                              </motion.strong>
                            </AnimatePresence>
                          </span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-[var(--border)]/80 overflow-hidden">
                          <motion.div
                            animate={{ scaleX: Math.min(1, confirmedCount / 15) }}
                            transition={{ duration: 0.45, ease: EASE_OUT }}
                            className="h-full w-full origin-left rounded-full"
                            style={{
                              background:
                                'linear-gradient(90deg, var(--rose) 0%, var(--rose-deep) 100%)',
                            }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Right: obsidian talent dossier comp card */}
                    <div className="lg:col-span-5 bg-[#141416] text-white p-6 sm:p-8 lg:p-9 flex flex-col justify-between gap-6 relative overflow-hidden">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-20 -right-16 h-64 w-64 rounded-full blur-3xl opacity-22"
                        style={{
                          background:
                            'radial-gradient(circle, var(--rose) 0%, transparent 70%)',
                        }}
                      />

                      {activeCreator ? (
                        <AnimatePresence mode="wait" initial={false}>
                          <motion.div
                            key={activeCreator.id}
                            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12 }}
                            transition={{ duration: 0.28, ease: EASE_OUT }}
                            className="relative z-10 flex flex-col justify-between h-full gap-6"
                          >
                            <div className="flex flex-col gap-5">
                              {/* Large talent editorial frame */}
                              <div className="relative aspect-[16/10] rounded-[20px] overflow-hidden bg-[#232224]">
                                <SafeImage
                                  src={activeCreator.avatar}
                                  alt={activeCreator.name}
                                  fill
                                  sizes="(max-width: 1024px) 92vw, 36vw"
                                  className="object-cover object-top"
                                  fallbackLabel={activeCreator.initials}
                                />
                                <div
                                  className="absolute inset-0 pointer-events-none"
                                  style={{
                                    background:
                                      'linear-gradient(180deg, rgba(16,14,13,0.08) 0%, rgba(16,14,13,0.72) 100%)',
                                  }}
                                />
                                <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full glass-surface-dark text-[11px] font-medium text-white tabular-nums">
                                  {activeCreator.matchPercent}% audience fit
                                </div>
                                <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-3">
                                  <div className="min-w-0">
                                    <div className="text-[22px] font-medium tracking-[-0.025em] leading-tight truncate">
                                      {activeCreator.name}
                                    </div>
                                    <div className="text-[12px] text-white/75 truncate">
                                      {activeCreator.platforms.join(' · ')}
                                    </div>
                                  </div>
                                  <span className="text-[11px] text-white/80 shrink-0">
                                    {activeCreator.location}
                                  </span>
                                </div>
                              </div>

                              <p
                                className="text-[13.5px] leading-[1.6] text-white/74"
                                style={{ margin: 0 }}
                              >
                                {activeCreator.bio}
                              </p>

                              {/* Crisp 3-column talent KPI strip */}
                              <div className="grid grid-cols-3 gap-3 py-4 border-t border-b border-white/12 tabular-nums">
                                <div>
                                  <div className="text-[18px] font-medium">
                                    {activeCreator.followers}
                                  </div>
                                  <div className="text-[11px] text-white/55">Reach</div>
                                </div>
                                <div>
                                  <div className="text-[18px] font-medium">
                                    {activeCreator.engagementRate}
                                  </div>
                                  <div className="text-[11px] text-white/55">Engagement</div>
                                </div>
                                <div>
                                  <div className="text-[18px] font-medium text-[var(--rose)]">
                                    {activeCreator.roas}
                                  </div>
                                  <div className="text-[11px] text-white/55">Avg. ROAS</div>
                                </div>
                              </div>

                              {/* Proposed package & flat rate */}
                              <div className="flex items-center justify-between gap-3 text-[13px]">
                                <span className="text-white/72 truncate">
                                  {activeCreator.deliverableSummary}
                                </span>
                                <span className="text-[19px] font-medium tabular-nums text-white shrink-0">
                                  {formatCurrency(activeCreator.startingRate)}
                                </span>
                              </div>
                            </div>

                            {/* Actions wired directly to real modals & state */}
                            <div className="flex items-center gap-2.5 pt-1">
                              <motion.button
                                type="button"
                                whileHover={prefersReducedMotion ? undefined : { y: -1, scale: 1.02 }}
                                whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                                onClick={() => setSelectedCreator(activeCreator)}
                                className="btn btn-rose flex-1 group"
                              >
                                Send brief
                                <ArrowRight
                                  size={15}
                                  className="transition-transform duration-200 group-hover:translate-x-1"
                                />
                              </motion.button>
                              <button
                                type="button"
                                onClick={() => toggleConfirmCreator(activeCreator.id)}
                                className={`btn ${
                                  activeConfirmed ? 'btn-light' : 'btn-ghost-dark'
                                } whitespace-nowrap`}
                              >
                                {activeConfirmed ? (
                                  <>
                                    <Check size={14} />
                                    Locked
                                  </>
                                ) : (
                                  'Lock spot'
                                )}
                              </button>
                            </div>
                          </motion.div>
                        </AnimatePresence>
                      ) : (
                        <div className="relative z-10 h-full min-h-[320px] flex flex-col items-center justify-center text-center gap-3 text-white/65">
                          <span className="text-[15px] font-medium text-white">
                            Select a creator to preview dossier
                          </span>
                          <p className="text-[13px] max-w-xs" style={{ margin: 0 }}>
                            Switch back to All creators to inspect live reach, engagement, and
                            deliverable rates.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })()}
            </motion.div>
          </div>
        </section>

        {/* BRAND OPERATING SYSTEM — unique expanding horizontal chapter accordion deck */}
        <section
          className="section"
          id="capabilities"
          style={{
            background: 'var(--surface)',
            borderTop: '1px solid var(--border)',
            borderBottom: '1px solid var(--border)',
          }}
        >
          <div className="wrap">
            <motion.div
              className="section-head"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, ease: EASE_OUT }}
            >
              <div className="section-head-copy">
                <div className="eyebrow">
                  <span className="eyebrow-dot" />
                  Brand Operating System
                </div>
                <h2 className="h-section">
                  Built for modern growth &amp; brand teams.
                </h2>
              </div>
              <p className="lead max-w-md">
                Replace manual outreach spreadsheets and fragmented agencies with one repeatable
                workflow from discovery to ROAS.
              </p>
            </motion.div>

            {/* Desktop: expanding horizontal editorial spines */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.22 }}
              transition={{ duration: 0.6, ease: EASE_OUT }}
              className="hidden lg:flex gap-3 h-[440px]"
            >
              {BRAND_PILLARS.map((pillar, idx) => {
                const isOpen = activeCap === idx;
                const Icon = pillar.icon;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setActiveCap(idx)}
                    aria-expanded={isOpen}
                    style={{
                      flex: isOpen ? 3.8 : 0.62,
                      background: pillar.bg,
                      transition: prefersReducedMotion
                        ? undefined
                        : 'flex 0.55s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease',
                    }}
                    className={`relative text-left overflow-hidden rounded-[28px] border cursor-pointer flex flex-col justify-between p-7 min-w-0 ${
                      pillar.dark
                        ? 'border-white/10 text-white shadow-[0_28px_56px_-32px_rgba(16,14,13,0.48)]'
                        : isOpen
                          ? 'border-[var(--border)] text-[var(--ink)] shadow-[0_24px_48px_-32px_rgba(32,20,14,0.2)]'
                          : 'border-[var(--border)] text-[var(--ink-secondary)] hover:border-[var(--ink)]/30'
                    }`}
                  >
                    {/* Top row: index + optional eyebrow when expanded */}
                    <div className="flex items-center justify-between gap-3 w-full">
                      <span
                        className="text-[12.5px] font-medium tabular-nums shrink-0"
                        style={{
                          color: isOpen
                            ? pillar.accent
                            : pillar.dark
                              ? 'rgba(255,255,255,0.55)'
                              : 'var(--ink-muted)',
                        }}
                      >
                        {pillar.num}
                      </span>
                      {isOpen && (
                        <motion.span
                          initial={prefersReducedMotion ? false : { opacity: 0, x: 8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.32, delay: 0.12, ease: EASE_OUT }}
                          className={`text-[12px] truncate ${
                            pillar.dark ? 'text-white/60' : 'text-[var(--ink-muted)]'
                          }`}
                        >
                          {pillar.eyebrow}
                        </motion.span>
                      )}
                    </div>

                    {/* Expanded content vs. vertical rotated spine */}
                    <AnimatePresence mode="wait" initial={false}>
                      {isOpen ? (
                        <motion.div
                          key={`${pillar.id}-open`}
                          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                          transition={{ duration: 0.32, delay: 0.1, ease: EASE_OUT }}
                          className="flex flex-col justify-between gap-6 flex-1 pt-6 min-w-0"
                        >
                          <div className="flex flex-col gap-3 max-w-lg">
                            <h3 className="text-[28px] xl:text-[31px] font-medium tracking-[-0.03em] leading-[1.12]">
                              {pillar.title}
                            </h3>
                            <p
                              className={`text-[14.5px] leading-[1.6] ${
                                pillar.dark ? 'text-white/74' : 'text-[var(--ink-secondary)]'
                              }`}
                              style={{ margin: 0 }}
                            >
                              {pillar.desc}
                            </p>
                          </div>

                          <div className="w-full">
                            <CapabilityVisual id={pillar.id} reduced={prefersReducedMotion} />
                          </div>
                        </motion.div>
                      ) : (
                        <motion.div
                          key={`${pillar.id}-spine`}
                          initial={prefersReducedMotion ? false : { opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="flex flex-col items-center justify-end gap-5 flex-1 pb-1"
                        >
                          <span
                            className={`text-[13.5px] font-medium tracking-[-0.01em] whitespace-nowrap ${
                              pillar.dark ? 'text-white/78' : 'text-[var(--ink)]'
                            }`}
                            style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                          >
                            {pillar.spine}
                          </span>
                          <Icon
                            size={17}
                            style={{
                              color: pillar.dark ? 'var(--rose)' : 'var(--ink-muted)',
                            }}
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                );
              })}
            </motion.div>

            {/* Desktop footer navigation strip */}
            <div className="hidden lg:flex items-center justify-between gap-6 pt-5">
              <div className="flex items-center gap-4 flex-1 max-w-md">
                <span className="text-[12.5px] tabular-nums text-[var(--ink-muted)] shrink-0">
                  {BRAND_PILLARS[activeCap].num} / {String(BRAND_PILLARS.length).padStart(2, '0')}
                </span>
                <div className="flex-1 h-[1.5px] bg-[var(--border)] overflow-hidden rounded-full">
                  <motion.div
                    animate={{ scaleX: (activeCap + 1) / BRAND_PILLARS.length }}
                    transition={{ duration: 0.4, ease: EASE_OUT }}
                    className="h-full w-full origin-left rounded-full"
                    style={{ background: 'var(--rose-deep)' }}
                  />
                </div>
                <span className="text-[12.5px] text-[var(--ink-secondary)] truncate">
                  {BRAND_PILLARS[activeCap].spine}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveCap((prev) => (prev - 1 + BRAND_PILLARS.length) % BRAND_PILLARS.length)
                  }
                  className="px-3.5 py-1.5 rounded-full border border-[var(--border)] text-[12px] font-medium text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:border-[var(--ink)] transition-colors cursor-pointer"
                >
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() => setActiveCap((prev) => (prev + 1) % BRAND_PILLARS.length)}
                  className="px-3.5 py-1.5 rounded-full border border-[var(--border)] text-[12px] font-medium text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:border-[var(--ink)] transition-colors cursor-pointer"
                >
                  Next
                </button>
              </div>
            </div>

            {/* Mobile/tablet stacked interactive accordion */}
            <div className="flex flex-col gap-3 lg:hidden">
              {BRAND_PILLARS.map((pillar, idx) => {
                const isOpen = activeCap === idx;
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.id}
                    style={{ background: pillar.bg }}
                    className={`rounded-[24px] border overflow-hidden ${
                      pillar.dark
                        ? 'border-white/10 text-white'
                        : 'border-[var(--border)] text-[var(--ink)]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveCap(idx)}
                      aria-expanded={isOpen}
                      className="w-full p-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className="text-[12px] font-medium tabular-nums shrink-0"
                          style={{ color: pillar.accent }}
                        >
                          {pillar.num}
                        </span>
                        <span className="text-[17px] font-medium tracking-[-0.02em] truncate">
                          {pillar.title}
                        </span>
                      </div>
                      <Icon
                        size={17}
                        className="shrink-0"
                        style={{ color: pillar.dark ? 'var(--rose)' : 'var(--ink-muted)' }}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
                          transition={{ duration: 0.28, ease: EASE_OUT }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-6 flex flex-col gap-5">
                            <p
                              className={`text-[14px] leading-[1.6] ${
                                pillar.dark ? 'text-white/75' : 'text-[var(--ink-secondary)]'
                              }`}
                              style={{ margin: 0 }}
                            >
                              {pillar.desc}
                            </p>
                            <CapabilityVisual id={pillar.id} reduced={prefersReducedMotion} />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3-PHASE INTERACTIVE LAUNCH RAIL */}
        <section className="section" id="workflow">
          <div className="wrap">
            <motion.div
              className="section-head"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, ease: EASE_OUT }}
            >
              <div className="section-head-copy">
                <div className="eyebrow">
                  <span className="eyebrow-dot" />
                  How It Works
                </div>
                <h2 className="h-section">From brief to attributed revenue.</h2>
              </div>
              <motion.div
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              >
                <button
                  type="button"
                  onClick={() => setLaunchOpen(true)}
                  className="btn btn-light group"
                >
                  Preview campaign brief
                  <ArrowRight
                    size={15}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </button>
              </motion.div>
            </motion.div>

            {/* Animated horizontal timeline track */}
            <div className="relative">
              <div className="hidden md:block relative h-[2px] w-full bg-[var(--border)] overflow-hidden rounded-full">
                <motion.div
                  animate={{ scaleX: (activeStep + 1) / BRAND_STEPS.length }}
                  transition={{ duration: 0.45, ease: EASE_OUT }}
                  className="h-full w-full origin-left rounded-full"
                  style={{
                    background:
                      'linear-gradient(90deg, var(--rose) 0%, var(--rose-deep) 60%, var(--sage) 100%)',
                  }}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10 pt-4 md:pt-8">
                {BRAND_STEPS.map((step, idx) => {
                  const selected = activeStep === idx;
                  const timingLabel =
                    idx === 0
                      ? 'Day 1 · 10 min setup'
                      : idx === 1
                        ? 'Under 48 hours'
                        : 'Days 3–14 · Live tracking';
                  return (
                    <button
                      key={step.index}
                      type="button"
                      onClick={() => setActiveStep(idx)}
                      onMouseEnter={() => setActiveStep(idx)}
                      className="text-left group flex flex-col gap-4 cursor-pointer outline-none"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className={`dg-num tabular-nums transition-colors duration-300 ${
                            selected
                              ? 'text-[var(--ink)]'
                              : 'text-[var(--ink-muted)]/60 group-hover:text-[var(--ink)]'
                          }`}
                          style={{ fontSize: 'clamp(36px, 3.6vw, 52px)' }}
                        >
                          {step.index}
                        </span>
                        <span
                          className={`text-[11.5px] font-medium transition-colors duration-300 ${
                            selected ? 'text-[var(--rose-deep)]' : 'text-[var(--ink-muted)]'
                          }`}
                        >
                          {timingLabel}
                        </span>
                      </div>

                      <div className="flex flex-col gap-2">
                        <h3
                          className={`text-[21px] sm:text-[22px] font-medium tracking-[-0.025em] transition-colors ${
                            selected ? 'text-[var(--ink)]' : 'text-[var(--ink-secondary)]'
                          }`}
                        >
                          {step.title}
                        </h3>
                        <p
                          className="text-[14.5px] leading-[1.6] text-[var(--ink-secondary)]"
                          style={{ margin: 0 }}
                        >
                          {step.desc}
                        </p>
                      </div>

                      <div className="h-[1.5px] w-full bg-[var(--border)]/70 relative overflow-hidden md:hidden">
                        {selected && (
                          <div
                            className="absolute inset-0"
                            style={{ background: 'var(--rose-deep)' }}
                          />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* INTERACTIVE CAMPAIGN RETURN STUDIO — open controls + obsidian forecast card */}
        <section
          className="section"
          id="roi"
          style={{
            background: 'var(--surface)',
            borderTop: '1px solid var(--border)',
            borderBottom: '1px solid var(--border)',
          }}
        >
          <div className="wrap">
            {(() => {
              const presets = [
                { id: 'pilot', label: 'Pilot · 5', count: 5, fee: 1800 },
                { id: 'growth', label: 'Growth · 12', count: 12, fee: 2400 },
                { id: 'launch', label: 'Launch · 25', count: 25, fee: 3000 },
              ];
              const activePreset = presets.find(
                (p) => p.count === creatorCount && p.fee === avgFee
              )?.id;
              const estReachK = creatorCount * 145;
              const netReturn = estRevenue - monthlyBudget;
              const countPct = ((creatorCount - 4) / (40 - 4)) * 100;
              const feePct = ((avgFee - 800) / (5000 - 800)) * 100;

              return (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                  {/* Left: calm open-canvas controls & animated spend-vs-return bars */}
                  <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.58, ease: EASE_OUT }}
                    className="lg:col-span-7 flex flex-col gap-8"
                  >
                    <div className="flex flex-col gap-3">
                      <div className="eyebrow">
                        <span className="eyebrow-dot" />
                        Campaign Return Studio
                      </div>
                      <h2 className="h-section">Model your next drop before spending a dollar.</h2>
                      <p className="lead max-w-xl">
                        Pick a starting playbook or dial in monthly creator volume based on our
                        4.6× average consumer brand benchmark.
                      </p>
                    </div>

                    {/* Interactive preset selector with sliding pill */}
                    <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-[var(--bg)] border border-[var(--border)] self-start">
                      {presets.map((preset) => {
                        const selected = activePreset === preset.id;
                        return (
                          <button
                            key={preset.id}
                            type="button"
                            onClick={() => {
                              setCreatorCount(preset.count);
                              setAvgFee(preset.fee);
                            }}
                            className={`relative px-4 py-2 rounded-full text-[12.5px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                              selected
                                ? 'text-white'
                                : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                            }`}
                          >
                            {selected && (
                              <motion.span
                                layoutId="roi-preset-pill"
                                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                                className="absolute inset-0 rounded-full bg-[var(--ink)]"
                              />
                            )}
                            <span className="relative z-10">{preset.label}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Custom hairline range controls */}
                    <div className="flex flex-col gap-6">
                      <div className="flex flex-col gap-2.5">
                        <div className="flex items-baseline justify-between gap-4">
                          <span className="text-[14px] font-medium text-[var(--ink)]">
                            Creators per month
                          </span>
                          <span className="text-[22px] font-medium tabular-nums tracking-[-0.03em] text-[var(--ink)]">
                            {creatorCount}
                          </span>
                        </div>
                        <div className="relative flex items-center h-6">
                          <div className="absolute inset-x-0 h-[3px] rounded-full bg-[var(--border)]" />
                          <div
                            className="absolute left-0 h-[3px] rounded-full"
                            style={{ width: `${countPct}%`, background: 'var(--rose-deep)' }}
                          />
                          <input
                            type="range"
                            aria-label="Creators per month"
                            min={4}
                            max={40}
                            step={1}
                            value={creatorCount}
                            onChange={(e) => setCreatorCount(Number(e.target.value))}
                            className="relative z-10 w-full opacity-0 cursor-pointer h-6"
                          />
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute h-4 w-4 -translate-x-1/2 rounded-full bg-[var(--ink)] ring-4 ring-[var(--surface)] shadow-sm"
                            style={{ left: `${countPct}%` }}
                          />
                        </div>
                        <div className="flex justify-between text-[11px] text-[var(--ink-muted)] tabular-nums">
                          <span>4 creators</span>
                          <span>40 creators</span>
                        </div>
                      </div>

                      <div className="flex flex-col gap-2.5">
                        <div className="flex items-baseline justify-between gap-4">
                          <span className="text-[14px] font-medium text-[var(--ink)]">
                            Average creator rate
                          </span>
                          <span className="text-[22px] font-medium tabular-nums tracking-[-0.03em] text-[var(--ink)]">
                            {formatCurrency(avgFee)}
                          </span>
                        </div>
                        <div className="relative flex items-center h-6">
                          <div className="absolute inset-x-0 h-[3px] rounded-full bg-[var(--border)]" />
                          <div
                            className="absolute left-0 h-[3px] rounded-full"
                            style={{ width: `${feePct}%`, background: 'var(--rose-deep)' }}
                          />
                          <input
                            type="range"
                            aria-label="Average creator rate"
                            min={800}
                            max={5000}
                            step={100}
                            value={avgFee}
                            onChange={(e) => setAvgFee(Number(e.target.value))}
                            className="relative z-10 w-full opacity-0 cursor-pointer h-6"
                          />
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute h-4 w-4 -translate-x-1/2 rounded-full bg-[var(--ink)] ring-4 ring-[var(--surface)] shadow-sm"
                            style={{ left: `${feePct}%` }}
                          />
                        </div>
                        <div className="flex justify-between text-[11px] text-[var(--ink-muted)] tabular-nums">
                          <span>$800</span>
                          <span>$5,000</span>
                        </div>
                      </div>
                    </div>

                    {/* Visual spend-vs-return bar comparison */}
                    <div className="pt-5 border-t border-[var(--border)] flex flex-col gap-3">
                      <div className="flex flex-col gap-1.5">
                        <div className="flex justify-between text-[12px] text-[var(--ink-secondary)] tabular-nums">
                          <span>Campaign spend</span>
                          <span>{formatCurrency(monthlyBudget)}</span>
                        </div>
                        <div className="h-2.5 rounded-full bg-[var(--bg)] overflow-hidden">
                          <motion.div
                            animate={{ scaleX: 1 / 4.6 }}
                            transition={{ duration: 0.4, ease: EASE_OUT }}
                            className="h-full w-full origin-left rounded-full bg-[var(--ink)]"
                          />
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <div className="flex justify-between text-[12px] font-medium text-[var(--ink)] tabular-nums">
                          <span>Projected attributed return (4.6×)</span>
                          <span className="text-[var(--rose-deep)]">
                            {formatCurrency(estRevenue)}
                          </span>
                        </div>
                        <div className="h-2.5 rounded-full bg-[var(--bg)] overflow-hidden">
                          <motion.div
                            initial={prefersReducedMotion ? false : { scaleX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true, amount: 0.4 }}
                            transition={{ duration: 0.8, ease: EASE_OUT }}
                            className="h-full w-full origin-left rounded-full"
                            style={{
                              background:
                                'linear-gradient(90deg, var(--rose) 0%, var(--rose-deep) 100%)',
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* Right: obsidian forecast receipt card */}
                  <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, x: 20, scale: 0.985 }}
                    whileInView={{ opacity: 1, x: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.6, delay: 0.08, ease: EASE_OUT }}
                    className="lg:col-span-5 relative overflow-hidden rounded-[30px] bg-[#141416] text-white p-7 sm:p-9 flex flex-col justify-between gap-7 shadow-[0_32px_68px_-34px_rgba(16,14,13,0.45)]"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-20 -right-16 h-60 w-60 rounded-full blur-3xl opacity-24"
                      style={{
                        background: 'radial-gradient(circle, var(--rose) 0%, transparent 70%)',
                      }}
                    />

                    <div className="relative z-10 flex flex-col gap-2">
                      <span className="text-[12px] text-white/60">
                        Projected monthly attributed revenue
                      </span>
                      <div className="overflow-hidden">
                        <AnimatePresence mode="popLayout" initial={false}>
                          <motion.div
                            key={estRevenue}
                            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12 }}
                            transition={{ duration: 0.22, ease: EASE_OUT }}
                            className="dg-num tabular-nums text-white"
                            style={{ fontSize: 'clamp(40px, 4.2vw, 54px)' }}
                          >
                            {formatCurrency(estRevenue)}
                          </motion.div>
                        </AnimatePresence>
                      </div>
                      <span className="text-[12.5px] text-[var(--rose)] tabular-nums">
                        +{formatCurrency(netReturn)} projected net revenue uplift
                      </span>
                    </div>

                    <div className="relative z-10 divide-y divide-white/12 border-t border-b border-white/12 text-[13.5px]">
                      <div className="py-3.5 flex items-center justify-between gap-3">
                        <span className="text-white/62">Monthly creator budget</span>
                        <span className="tabular-nums font-medium">
                          {formatCurrency(monthlyBudget)}
                        </span>
                      </div>
                      <div className="py-3.5 flex items-center justify-between gap-3">
                        <span className="text-white/62">Estimated verified reach</span>
                        <span className="tabular-nums font-medium">
                          {estReachK >= 1000
                            ? `${(estReachK / 1000).toFixed(1)}M views`
                            : `${estReachK}K views`}
                        </span>
                      </div>
                      <div className="py-3.5 flex items-center justify-between gap-3">
                        <span className="text-white/62">Team hours saved / mo</span>
                        <span className="tabular-nums font-medium">~{estHoursSaved} hrs</span>
                      </div>
                    </div>

                    <motion.button
                      type="button"
                      whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.02 }}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                      transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                      onClick={() => openJoinModal('brand')}
                      className="relative z-10 btn btn-rose btn-lg w-full group"
                    >
                      Book a custom demo
                      <ArrowRight
                        size={16}
                        className="transition-transform duration-200 group-hover:translate-x-1"
                      />
                    </motion.button>
                  </motion.div>
                </div>
              );
            })()}
          </div>
        </section>

        {/* BRAND FAQ */}
        <section className="section-sm" id="faq">
          <div className="wrap wrap-narrow">
            <motion.div
              className="flex flex-col items-center text-center gap-3.5 mb-10"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.5, ease: EASE_OUT }}
            >
              <div className="eyebrow justify-center">
                <span className="eyebrow-dot" />
                Questions
              </div>
              <h2 className="h-sub max-w-2xl text-center">Good to know before launching.</h2>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT }}
              className="rounded-[26px] border border-[var(--border)] bg-[var(--surface)] px-6 sm:px-8 divide-y divide-[var(--border)]"
            >
              {BRAND_FAQS.map((item, i) => {
                const open = openFaq === i;
                return (
                  <div key={item.q} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? -1 : i)}
                      aria-expanded={open}
                      className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="text-[16px] sm:text-[17px] font-medium tracking-[-0.015em] text-[var(--ink)]">
                        {item.q}
                      </span>
                      <Plus
                        size={18}
                        className={`shrink-0 text-[var(--ink-muted)] transition-transform duration-300 ${
                          open ? 'rotate-45 text-[var(--ink)]' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
                          transition={{ duration: 0.25, ease: EASE_OUT }}
                          className="overflow-hidden"
                        >
                          <p className="pt-3 text-[14.5px] leading-[1.6] text-[var(--ink-secondary)] max-w-2xl" style={{ margin: 0 }}>
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* FINAL BRAND CTA — centered with ambient glow orbs */}
        <section className="section">
          <div className="wrap">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 28, scale: 0.985 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease: EASE_OUT }}
              className="relative overflow-hidden rounded-[32px] border border-[var(--border)] bg-[var(--surface-warm)] px-6 py-16 sm:px-12 sm:py-24 shadow-[0_32px_70px_-40px_rgba(40,20,10,0.22)]"
            >
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -left-16 h-72 w-72 rounded-full blur-3xl opacity-40"
                style={{ background: 'radial-gradient(circle, var(--sage) 0%, transparent 70%)' }}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { x: [0, 32, -10, 0], y: [0, 22, 8, 0], scale: [1, 1.08, 0.95, 1] }
                }
                transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-28 right-[-3rem] h-80 w-80 rounded-full blur-3xl opacity-42"
                style={{ background: 'radial-gradient(circle, var(--rose) 0%, transparent 70%)' }}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { x: [0, -30, 14, 0], y: [0, -22, 10, 0], scale: [1, 0.94, 1.08, 1] }
                }
                transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
              />

              <div className="relative z-10 flex flex-col items-center justify-center text-center gap-6">
                <div className="eyebrow justify-center">
                  <span className="hero-pill-dot" />
                  Launch This Week
                </div>
                <h2 className="h-section max-w-3xl text-center">
                  Ready to launch your next high-ROI creator campaign?
                </h2>
                <p className="lead max-w-xl text-center">
                  Book a live brand walkthrough or publish your first structured brief to start
                  receiving curated matches in under 48 hours.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <motion.div
                    whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.03 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                  >
                    <button
                      type="button"
                      onClick={() => openJoinModal('brand')}
                      className="btn btn-dark btn-lg group"
                    >
                      Book a brand demo
                      <ArrowRight
                        size={16}
                        className="transition-transform duration-200 group-hover:translate-x-1"
                      />
                    </button>
                  </motion.div>
                  <Link href="/marketplace" className="btn btn-light btn-lg">
                    Browse marketplace
                  </Link>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 pt-2 text-[13px] text-[var(--ink-muted)]">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck size={14} className="text-emerald-700" />
                    Vetted real audiences
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <FileText size={14} className="text-emerald-700" />
                    Automated usage rights
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* FOOTER — matches Aurelle editorial dark shell */}
      <div className="footer-shell">
        <footer className="footer">
          <div className="wrap">
            <div className="footer-grid">
              <div className="footer-brand">
                <Link href="/" className="nav-logo" style={{ color: '#fff' }}>
                  collabs<span className="dot">.</span>
                </Link>
                <p>
                  Run vetted creator campaigns with automated contracts, product seeding, and live
                  ROAS attribution from one calm workspace.
                </p>
              </div>
              <div className="footer-col">
                <h5>Platform</h5>
                <ul>
                  <li>
                    <Link href="/">Home</Link>
                  </li>
                  <li>
                    <Link href="/marketplace">Marketplace</Link>
                  </li>
                  <li>
                    <Link href="/for-creators">For Creators</Link>
                  </li>
                  <li>
                    <Link href="/payouts">Payouts</Link>
                  </li>
                </ul>
              </div>
              <div className="footer-col">
                <h5>For Brands</h5>
                <ul>
                  <li>
                    <Link href="/hire-creators">Launch Campaign</Link>
                  </li>
                  <li>
                    <Link href="/brand-deals">Creator Ratings</Link>
                  </li>
                  <li>
                    <a href="#console">Campaign Console</a>
                  </li>
                  <li>
                    <a href="#roi">ROI Estimator</a>
                  </li>
                </ul>
              </div>
              <div className="footer-col">
                <h5>On This Page</h5>
                <ul>
                  <li>
                    <a href="#capabilities">Capabilities</a>
                  </li>
                  <li>
                    <a href="#workflow">How It Works</a>
                  </li>
                  <li>
                    <a href="#faq">FAQ</a>
                  </li>
                </ul>
              </div>
              <div className="footer-col">
                <h5>Account</h5>
                <ul>
                  <li>
                    <Link href="/auth?mode=login">Sign in</Link>
                  </li>
                  <li>
                    <Link href="/auth?mode=register">Join Collabs</Link>
                  </li>
                </ul>
              </div>
            </div>

            <motion.div
              className="mark"
              aria-label="Collabs"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.7, ease: EASE_OUT }}
            >
              <span>col</span>
              <span className="mark-portrait">
                <Image
                  src="/images/collabs-campaign-set.jpg"
                  alt=""
                  fill
                  sizes="16vw"
                  referrerPolicy="no-referrer"
                />
              </span>
              <span>abs</span>
            </motion.div>

            <div className="footer-bottom">
              <span>© {new Date().getFullYear()} Collabs. All rights reserved.</span>
              <span>Verified audiences, clear licensing, measurable ROI.</span>
            </div>
          </div>
        </footer>
      </div>

      <LaunchCampaignModal open={launchOpen} onClose={() => setLaunchOpen(false)} />
      <SendBriefModal
        creator={selectedCreator}
        onClose={() => setSelectedCreator(null)}
      />
    </>
  );
}
