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
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Layers,
  Plus,
  ReceiptText,
  Scale,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import { useCollabs } from '@/components/CollabsProvider';

const CREATOR_NAV_LINKS = [
  { label: 'For Creators', href: '/for-creators' },
  { label: 'For Brands', href: '/for-brands' },
  { label: 'Marketplace', href: '/marketplace' },
  { label: 'Payouts', href: '/payouts' },
];

const CREATOR_STATS = [
  { value: '0%', label: 'Creator payout fee—keep 100% of every rate you quote.' },
  { value: '<2m', label: 'Typical payout release directly to your bank or card.' },
  { value: '1,400+', label: 'Active brand briefs with confirmed budgets before filming.' },
  { value: '98.4%', label: 'First-draft approval rate thanks to clear deliverables.' },
];

const CREATOR_FEATURES = [
  {
    icon: BadgeCheck,
    eyebrow: 'Media Kit',
    title: 'Live-synced media kit',
    desc: 'Connect Instagram, TikTok, and YouTube once. Reach, engagement, and past campaign ROI update automatically—no manual PDF decks.',
    meta: 'Updated hourly',
    href: '/media-kit-builder',
    linkLabel: 'Build media kit',
    tint: '#fbf1ef',
  },
  {
    icon: ReceiptText,
    eyebrow: 'Pricing',
    title: 'Standard rate packages',
    desc: 'Publish transparent rates for Reels, Stories, whitelisting, and raw footage so every brand inquiry begins aligned on your real value.',
    meta: 'Zero guesswork',
    href: '/media-kit-builder',
    linkLabel: 'Set packages',
    tint: '#faf7f5',
  },
  {
    icon: ClipboardCheck,
    eyebrow: 'Deal Flow',
    title: 'Pre-funded brand briefs',
    desc: 'Review exact shot lists, revision caps, timelines, and confirmed campaign budgets before you ever say yes to a shoot.',
    meta: '1,400+ open briefs',
    href: '/creator-deals',
    linkLabel: 'Browse briefs',
    tint: '#eef3ec',
  },
  {
    icon: Layers,
    eyebrow: 'Workspace',
    title: 'One calm collab thread',
    desc: 'Share draft cuts, handle timestamped notes, and track every milestone in one place instead of digging through DMs and email chains.',
    meta: 'Revision limits built in',
    href: '/collab-flow',
    linkLabel: 'Preview collab flow',
    tint: '#faf7f5',
  },
  {
    icon: Scale,
    eyebrow: 'Rights',
    title: 'Usage & licensing clarity',
    desc: 'Itemize paid-ad whitelisting, organic usage windows, and exclusivity terms clearly on every offer—extra rights are always priced fairly.',
    meta: 'Itemized terms',
    href: '/start-as-creator',
    linkLabel: 'See creator terms',
    tint: '#f8f5e6',
  },
  {
    icon: Wallet,
    eyebrow: 'Earnings',
    title: 'Instant payouts & 1099s',
    desc: 'Once your deliverable is approved or live, payouts release straight to your bank or debit card with receipts and tax forms archived.',
    meta: '0% payout fee',
    href: '/payouts',
    linkLabel: 'Explore payouts',
    tint: '#fbf1ef',
  },
];

const INTERACTIVE_PACKAGES = [
  {
    id: 'reel-set',
    title: '1× IG Reel + 2 Stories',
    details: '9:16 vertical edit · 30d organic usage · 2 revision rounds',
    price: 2400,
    tag: 'Core',
  },
  {
    id: 'tiktok-pack',
    title: '3× TikTok Launch Pack',
    details: 'Hook variations · native captions · product demo cut',
    price: 3800,
    tag: 'Popular',
  },
  {
    id: 'whitelisting',
    title: '30d Paid Usage & Whitelisting',
    details: 'Spark Ads & Meta paid social amplification license',
    price: 850,
    tag: 'Add-on',
  },
  {
    id: 'raw-files',
    title: 'Raw Footage & Stills Bundle',
    details: 'Unedited selects + 8 retouched product stills',
    price: 600,
    tag: 'Add-on',
  },
];

const CREATOR_STEPS = [
  {
    index: '01',
    title: 'Sync your live media kit',
    desc: 'Link your social channels once so verified follower demographics, engagement rate, and past brand ROI stay ready for discovery.',
    highlight: 'Takes under 2 minutes',
  },
  {
    index: '02',
    title: 'Accept clear, funded briefs',
    desc: 'Browse open deals or receive direct invites with exact deliverables, revision caps, licensing terms, and confirmed budgets upfront.',
    highlight: 'No vague email threads',
  },
  {
    index: '03',
    title: 'Submit drafts & get paid fast',
    desc: 'Upload your work in one shared thread. The moment your final deliverable is approved, 100% of your quoted rate hits your account.',
    highlight: '0% fee · <2 min release',
  },
];

const OPEN_BRIEFS = [
  {
    brand: 'Solstice Skincare',
    title: 'Spring Hydration Launch',
    deliverables: '2× Reels + 30d Usage',
    payout: '$3,400',
    niche: 'Skincare & Beauty',
    image: '/images/collabs-campaign-set.jpg',
    status: 'Budget confirmed',
  },
  {
    brand: 'Atelier Home',
    title: 'Calm Morning Table Set',
    deliverables: '1× Launch Video + 6 Stills',
    payout: '$2,800',
    niche: 'Home & Design',
    image: '/images/collabs-l2-product-flatlay.jpg',
    status: 'Accepting pitches',
  },
  {
    brand: 'Verve Wellness',
    title: 'Daily Ritual Unboxing',
    deliverables: '3× TikToks + Raw Files',
    payout: '$4,200',
    niche: 'Wellness & Lifestyle',
    image: '/images/collabs-l2-waitlist.jpg',
    status: 'Direct match',
  },
];

const CREATOR_FAQS = [
  {
    q: 'Does Collabs take a fee from my creator payout?',
    a: 'No. Collabs charges a 0% creator payout fee—you keep 100% of the rate you quote for deliverables, usage rights, and raw files.',
  },
  {
    q: 'How do I know a brand will pay on time?',
    a: 'Brands confirm campaign funding upfront before you begin filming. Once your draft is approved or live, payment releases automatically to your bank or debit card.',
  },
  {
    q: 'Do I need a huge following to get booked?',
    a: 'Not at all. Consumer brands actively book micro, mid-tier, and macro creators who bring authentic engagement and crisp storytelling across skincare, tech, apparel, home, and wellness.',
  },
  {
    q: 'Can I charge extra for paid-ad usage and exclusivity?',
    a: 'Yes. Every package and brief separates organic deliverables from optional add-ons like 30–90 day whitelisting, raw selects, and category exclusivity.',
  },
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

function AnimatedStatValue({ value, reduced }: { value: string; reduced: boolean }) {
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
    const hasComma = numStr.includes(',');
    const decimals = hasDecimal ? (numStr.split('.')[1]?.length ?? 0) : 0;

    let frame = 0;
    const duration = 900;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = target * eased;
      const formatted = hasDecimal
        ? current.toFixed(decimals)
        : hasComma
          ? Math.round(current).toLocaleString('en-US')
          : String(Math.round(current));
      setDisplay(`${prefix}${formatted}${suffix}`);
      if (t < 1) frame = requestAnimationFrame(tick);
      else setDisplay(value);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduced, value]);

  return (
    <div ref={ref} className="proof-num dg-num tabular-nums">
      {reduced ? value : display}
    </div>
  );
}

function ToolkitPreviewVisual({ index, reduced }: { index: number; reduced: boolean }) {
  const ease = EASE_OUT;

  if (index === 0) {
    const channels = [
      { name: 'Instagram', reach: '214K', pct: 86 },
      { name: 'TikTok', reach: '148K', pct: 64 },
      { name: 'YouTube', reach: '58K', pct: 34 },
    ];
    return (
      <div className="flex flex-col gap-3.5 pt-2">
        {channels.map((ch, i) => (
          <div key={ch.name} className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-[12.5px]">
              <span className="font-medium text-[var(--ink)]">{ch.name}</span>
              <span className="tabular-nums text-[var(--ink-secondary)]">{ch.reach}</span>
            </div>
            <div className="h-1.5 rounded-full bg-[var(--border)]/70 overflow-hidden">
              <motion.div
                initial={reduced ? false : { scaleX: 0 }}
                animate={{ scaleX: ch.pct / 100 }}
                transition={{ duration: 0.6, delay: 0.08 + i * 0.08, ease }}
                className="h-full w-full origin-left rounded-full"
                style={{
                  background: i === 0 ? 'var(--rose-deep)' : i === 1 ? 'var(--ink)' : 'var(--sage)',
                }}
              />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (index === 1) {
    const rows = [
      { label: '1× IG Reel + 2 Stories', meta: '30d organic', price: '$2,400' },
      { label: 'Paid usage & whitelisting', meta: 'Optional add-on', price: '+$850' },
      { label: 'Raw selects & 8 stills', meta: 'Optional add-on', price: '+$600' },
    ];
    return (
      <div className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
        {rows.map((row, i) => (
          <motion.div
            key={row.label}
            initial={reduced ? false : { opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35, delay: 0.06 + i * 0.06, ease }}
            className="py-3 flex items-center justify-between gap-4 text-[13px]"
          >
            <div>
              <div className="font-medium text-[var(--ink)]">{row.label}</div>
              <div className="text-[11.5px] text-[var(--ink-muted)]">{row.meta}</div>
            </div>
            <span className="tabular-nums font-medium text-[var(--ink)] shrink-0">{row.price}</span>
          </motion.div>
        ))}
      </div>
    );
  }

  if (index === 2) {
    return (
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease }}
        className="border-t border-b border-[var(--border)] py-4 flex flex-col gap-3"
      >
        <div className="flex items-center justify-between gap-3 text-[12px] text-[var(--ink-muted)]">
          <span>Solstice Skincare · Beauty</span>
          <span className="text-emerald-800 font-medium">Budget confirmed</span>
        </div>
        <div className="flex items-baseline justify-between gap-4">
          <div>
            <div className="text-[16px] font-medium text-[var(--ink)]">Spring Hydration Launch</div>
            <div className="text-[12.5px] text-[var(--ink-secondary)]">2× Reels · 2 revision rounds · 14d turnaround</div>
          </div>
          <div className="text-[22px] font-medium tabular-nums tracking-[-0.03em] text-[var(--ink)] shrink-0">
            $3,400
          </div>
        </div>
      </motion.div>
    );
  }

  if (index === 3) {
    const stages = [
      { label: 'Brief & terms accepted', time: 'Day 1' },
      { label: 'Draft v1 shared with notes', time: 'Day 5' },
      { label: 'Final cut approved', time: 'Day 7' },
    ];
    return (
      <div className="relative pl-5 flex flex-col gap-3.5">
        <motion.div
          initial={reduced ? false : { scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.55, ease }}
          className="absolute left-[5px] top-1.5 bottom-1.5 w-[1.5px] origin-top bg-[var(--border)]"
        />
        {stages.map((st, i) => (
          <motion.div
            key={st.label}
            initial={reduced ? false : { opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35, delay: 0.1 + i * 0.08, ease }}
            className="relative flex items-center justify-between gap-3 text-[13px]"
          >
            <span
              className="absolute -left-5 h-2.5 w-2.5 rounded-full border-2 border-[var(--surface)]"
              style={{ background: i === 2 ? 'var(--rose-deep)' : 'var(--ink)' }}
            />
            <span className="font-medium text-[var(--ink)]">{st.label}</span>
            <span className="tabular-nums text-[11.5px] text-[var(--ink-muted)] shrink-0">{st.time}</span>
          </motion.div>
        ))}
      </div>
    );
  }

  if (index === 4) {
    const terms = [
      { k: 'Organic usage', v: '30 days included' },
      { k: 'Paid whitelisting', v: 'Itemized +$850 / mo' },
      { k: 'Exclusivity', v: 'Skincare category · 30d' },
    ];
    return (
      <div className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
        {terms.map((t, i) => (
          <motion.div
            key={t.k}
            initial={reduced ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, delay: 0.06 + i * 0.06, ease }}
            className="py-3 flex items-center justify-between gap-4 text-[13px]"
          >
            <span className="text-[var(--ink-muted)]">{t.k}</span>
            <span className="font-medium text-[var(--ink)] text-right">{t.v}</span>
          </motion.div>
        ))}
      </div>
    );
  }

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease }}
      className="border-t border-b border-[var(--border)] py-4 flex items-center justify-between gap-4"
    >
      <div>
        <div className="text-[12px] text-[var(--ink-muted)]">Direct bank deposit · 0% fee</div>
        <div className="text-[14px] font-medium text-[var(--ink)]">Released on draft approval</div>
      </div>
      <div className="text-right">
        <div className="text-[24px] font-medium tabular-nums tracking-[-0.03em] text-[var(--ink)]">
          $3,400
        </div>
        <div className="text-[11.5px] text-emerald-800 font-medium">100% kept</div>
      </div>
    </motion.div>
  );
}

export function ForCreatorsPageView() {
  const { joinedProfile } = useCollabs();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [scrolled, setScrolled] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>(['reel-set', 'whitelisting']);
  const [activeFeature, setActiveFeature] = useState<number>(0);
  const [openFaq, setOpenFaq] = useState<number>(0);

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
  const mainPhotoY = useTransform(heroScroll, [0, 1], ['0%', '8%']);
  const sideCardY = useTransform(heroScroll, [0, 1], ['0%', '-18%']);
  const dealCardY = useTransform(heroScroll, [0, 1], ['0%', '-24%']);
  const heroCopyY = useTransform(heroScroll, [0, 1], ['0%', '6%']);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const totalTakeHome = useMemo(
    () =>
      INTERACTIVE_PACKAGES.filter((pkg) => selectedIds.includes(pkg.id)).reduce(
        (sum, pkg) => sum + pkg.price,
        0
      ),
    [selectedIds]
  );

  const togglePackage = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((item) => item !== id)
          : prev
        : [...prev, id]
    );
  };

  return (
    <>
      {/* NAV — mirrors main landing page when signed out */}
      {!joinedProfile && (
        <header className={`nav${scrolled ? ' scrolled' : ''}`}>
          <Link href="/" className="nav-logo">
            collabs<span className="dot">.</span>
          </Link>
          <nav className="nav-links" aria-label="Primary navigation">
            {CREATOR_NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                style={item.href === '/for-creators' ? { color: 'var(--ink)', fontWeight: 500 } : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="nav-actions">
            <Link href="/auth?mode=login" className="nav-signin">
              Sign in
            </Link>
            <Link href="/auth?mode=register" className="btn btn-dark btn-sm">
              Join Collabs
            </Link>
          </div>
        </header>
      )}

      {/* Subtle page scroll progress hairline */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2.5px] z-[120] origin-left pointer-events-none"
        style={{
          scaleX: prefersReducedMotion ? 0 : smoothProgress,
          background: 'linear-gradient(90deg, var(--rose) 0%, var(--rose-deep) 60%, var(--sage) 100%)',
        }}
      />

      <main>
        {/* HERO — distinct bright asymmetric editorial split layout with layered scroll parallax */}
        <section
          id="top"
          ref={heroRef}
          className="relative overflow-x-clip pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20"
        >
          {/* Subtle ambient pastel warmth scoped inside the hero */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-[8%] h-[420px] w-[420px] rounded-full blur-3xl opacity-35"
            style={{ background: 'radial-gradient(circle, var(--rose) 0%, transparent 68%)' }}
            animate={
              prefersReducedMotion
                ? undefined
                : { x: [0, -24, 10, 0], y: [0, 18, -8, 0], scale: [1, 1.06, 0.96, 1] }
            }
            transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute top-[38%] -left-24 h-[360px] w-[360px] rounded-full blur-3xl opacity-30"
            style={{ background: 'radial-gradient(circle, var(--sage) 0%, transparent 70%)' }}
            animate={
              prefersReducedMotion
                ? undefined
                : { x: [0, 26, -8, 0], y: [0, -14, 10, 0], scale: [1, 0.95, 1.08, 1] }
            }
            transition={{ duration: 17, repeat: Infinity, ease: 'easeInOut' }}
          />

          <div className="wrap relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              {/* Left column: editorial copy on bright canvas */}
              <motion.div
                style={prefersReducedMotion ? undefined : { y: heroCopyY }}
                className="lg:col-span-6 flex flex-col items-start gap-6"
              >
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: EASE_OUT }}
                  className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-[var(--surface)]/85 border border-[var(--border)] backdrop-blur-md text-[12.5px] font-medium text-[var(--ink-secondary)] shadow-[0_6px_18px_-12px_rgba(29,29,31,0.18)]"
                >
                  <span className="hero-pill-dot" />
                  For Creators · Keep 100% of your rate
                </motion.div>

                <motion.h1
                  className="h-display text-balance"
                  style={{ fontSize: 'clamp(42px, 5.4vw, 74px)', lineHeight: 1.0 }}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.08, ease: EASE_OUT }}
                >
                  Turn brand deals
                  <br />
                  into your{' '}
                  <span style={{ color: 'var(--rose-deep)' }}>calmest</span>
                  <br />
                  income stream.
                </motion.h1>

                <motion.p
                  className="lead max-w-lg"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.16, ease: EASE_OUT }}
                >
                  Pitch pre-funded consumer brands with a live-synced media kit, clear deliverable
                  packages, itemized usage rights, and fast payouts straight to your bank.
                </motion.p>

                <motion.div
                  className="flex flex-wrap items-center gap-3 pt-1"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.24, ease: EASE_OUT }}
                >
                  <motion.div
                    whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.02 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                  >
                    <Link href="/start-as-creator" className="btn btn-dark btn-lg group">
                      Create free creator account
                      <ArrowRight
                        size={16}
                        className="transition-transform duration-200 group-hover:translate-x-1"
                      />
                    </Link>
                  </motion.div>
                  <motion.div
                    whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                  >
                    <Link href="/creator-deals" className="btn btn-light btn-lg">
                      Browse open briefs
                    </Link>
                  </motion.div>
                </motion.div>

                {/* Quiet inline typographic proof row */}
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.34, ease: EASE_OUT }}
                  className="pt-4 border-t border-[var(--border)] w-full max-w-lg flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-[var(--ink-secondary)]"
                >
                  <span className="tabular-nums font-medium text-[var(--ink)]">
                    1,400+ open briefs
                  </span>
                  <span aria-hidden="true" className="text-[var(--ink-muted)]">
                    ·
                  </span>
                  <span className="tabular-nums">0% creator fee</span>
                  <span aria-hidden="true" className="text-[var(--ink-muted)]">
                    ·
                  </span>
                  <span>Confirmed budgets upfront</span>
                </motion.div>
              </motion.div>

              {/* Right column: layered creator studio collage with independent parallax */}
              <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
                <div className="relative w-full max-w-[560px] pt-4 pb-8 sm:pt-6 sm:pb-10 lg:pl-8 lg:pr-10">
                  {/* Primary framed creator portrait */}
                  <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 28, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.75, delay: 0.1, ease: EASE_OUT }}
                    style={prefersReducedMotion ? undefined : { y: mainPhotoY }}
                    className="relative aspect-[4/4.6] w-full rounded-[30px] overflow-hidden border border-[var(--border)] bg-[#e8e3de] shadow-[0_34px_80px_-34px_rgba(32,20,14,0.32)]"
                  >
                    <Image
                      src="/images/collabs-l2-director.jpg"
                      alt="Creator filming a sunlit brand collaboration campaign in a minimalist studio"
                      fill
                      priority
                      sizes="(max-width: 1024px) 92vw, 44vw"
                      className="object-cover"
                      style={{ objectPosition: 'center 20%' }}
                      referrerPolicy="no-referrer"
                    />
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(16,14,13,0.12) 0%, rgba(16,14,13,0) 42%, rgba(16,14,13,0.68) 100%)',
                      }}
                    />

                    {/* Subtle top-left creator avatar cluster */}
                    <div className="absolute top-4 left-4 inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full glass-surface-dark text-white">
                      <div className="flex -space-x-2">
                        {[
                          '/images/creator-maya-lin.jpg',
                          '/images/creator-chloe-park.jpg',
                          '/images/creator-devon-brooks.jpg',
                        ].map((src, idx) => (
                          <span
                            key={src}
                            className="relative h-6 w-6 rounded-full overflow-hidden ring-2 ring-white/40"
                            style={{ zIndex: 3 - idx }}
                          >
                            <Image
                              src={src}
                              alt=""
                              fill
                              sizes="24px"
                              className="object-cover"
                              referrerPolicy="no-referrer"
                            />
                          </span>
                        ))}
                      </div>
                      <span className="text-[11.5px] font-medium whitespace-nowrap">
                        2,800+ active creators
                      </span>
                    </div>

                    {/* Bottom portrait editorial caption */}
                    <div className="absolute right-5 bottom-5 left-5 sm:left-auto sm:right-5 sm:text-right text-white">
                      <div className="text-[12px] text-white/75">Creator Studio</div>
                      <div className="text-[16px] font-medium tracking-[-0.02em]">
                        Ready for Q2 launches
                      </div>
                    </div>
                  </motion.div>

                  {/* Overlapping secondary campaign flatlay card (top-right) */}
                  <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, x: 24, y: -12 }}
                    animate={{ opacity: 1, x: 0, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.28, ease: EASE_OUT }}
                    style={prefersReducedMotion ? undefined : { y: sideCardY }}
                    whileHover={prefersReducedMotion ? undefined : { y: -4, rotate: 1.5 }}
                    className="hidden sm:block absolute -top-2 right-0 w-[164px] rounded-[22px] bg-[var(--surface)] p-2 border border-[var(--border)] shadow-[0_24px_48px_-24px_rgba(29,29,31,0.28)]"
                  >
                    <div className="relative aspect-[4/3.6] rounded-[15px] overflow-hidden bg-[#eae5df]">
                      <Image
                        src="/images/collabs-l2-product-flatlay.jpg"
                        alt="Minimalist product campaign flatlay prepared by a creator"
                        fill
                        sizes="164px"
                        className="object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="px-1.5 pt-2 pb-1 flex items-center justify-between gap-2 text-[11.5px]">
                      <span className="font-medium text-[var(--ink)] truncate">Draft approved</span>
                      <CheckCircle2 size={13} className="text-emerald-700 shrink-0" />
                    </div>
                  </motion.div>

                  {/* Overlapping floating glass deal card (bottom-left) */}
                  <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, x: -24, y: 18 }}
                    animate={{ opacity: 1, x: 0, y: 0 }}
                    transition={{ duration: 0.72, delay: 0.36, ease: EASE_OUT }}
                    style={prefersReducedMotion ? undefined : { y: dealCardY }}
                    className="relative sm:absolute sm:bottom-2 sm:left-0 mt-4 sm:mt-0 w-full sm:w-[276px] rounded-[22px] glass-surface-light p-4"
                  >
                    <motion.div
                      animate={
                        prefersReducedMotion ? undefined : { y: [0, -4, 0] }
                      }
                      transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                      className="flex flex-col gap-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-[var(--ink-secondary)]">
                          <TrendingUp size={13} className="text-[var(--rose-deep)]" />
                          New confirmed invite
                        </span>
                        <span className="text-[11px] font-medium text-emerald-800">
                          Budget locked
                        </span>
                      </div>
                      <div className="flex items-baseline justify-between gap-3">
                        <div className="min-w-0">
                          <div className="text-[15px] font-medium tracking-[-0.015em] text-[var(--ink)] truncate">
                            Solstice Skincare
                          </div>
                          <div className="text-[12px] text-[var(--ink-muted)] truncate">
                            2× Reels · 30d Organic Usage
                          </div>
                        </div>
                        <div className="text-[20px] font-medium tracking-[-0.03em] tabular-nums text-[var(--ink)] shrink-0">
                          $3,400
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* VALUE STATS STRIP */}
        <section className="section-sm">
          <div className="wrap">
            <div className="proof-grid">
              {CREATOR_STATS.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  className="proof-card transition-shadow duration-300 hover:shadow-[0_22px_44px_-28px_rgba(29,29,31,0.2)]"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.55, delay: idx * 0.06, ease: EASE_OUT }}
                >
                  <AnimatedStatValue value={stat.value} reduced={prefersReducedMotion} />
                  <div className="proof-label">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CREATOR TOOLKIT — calm interactive hairline index + sticky animated preview stage */}
        <section className="section" id="features">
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
                  Creator Toolkit
                </div>
                <h2 className="h-section">
                  Every tool you need to run brand deals like a studio.
                </h2>
              </div>
              <motion.div
                whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.02 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              >
                <Link href="/start-as-creator" className="btn btn-dark">
                  Join free as creator
                  <ArrowRight size={15} />
                </Link>
              </motion.div>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              {/* Left: minimal hairline-ruled interactive index (no card clutter) */}
              <div className="lg:col-span-6 border-t border-[var(--border)]">
                {CREATOR_FEATURES.map((feat, idx) => {
                  const active = activeFeature === idx;
                  const num = String(idx + 1).padStart(2, '0');
                  return (
                    <div key={feat.title} className="relative border-b border-[var(--border)]">
                      {active && (
                        <motion.div
                          layoutId="toolkit-active-surface"
                          aria-hidden="true"
                          transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                          className="absolute inset-0 bg-[var(--surface)] -mx-3 sm:-mx-4 px-3 sm:px-4 rounded-[16px] pointer-events-none"
                          style={{
                            boxShadow: '0 14px 34px -26px rgba(29, 29, 31, 0.25)',
                          }}
                        />
                      )}

                      <button
                        type="button"
                        onClick={() => setActiveFeature(idx)}
                        onMouseEnter={() => setActiveFeature(idx)}
                        aria-expanded={active}
                        className="relative z-10 w-full text-left py-5 sm:py-6 flex items-center justify-between gap-4 cursor-pointer group"
                      >
                        <div className="flex items-baseline gap-4 sm:gap-5 min-w-0">
                          <span
                            className={`text-[12.5px] font-medium tabular-nums shrink-0 transition-colors duration-200 ${
                              active ? 'text-[var(--rose-deep)]' : 'text-[var(--ink-muted)]'
                            }`}
                          >
                            {num}
                          </span>
                          <div className="min-w-0">
                            <div
                              className={`text-[18px] sm:text-[21px] font-medium tracking-[-0.025em] transition-colors duration-200 ${
                                active
                                  ? 'text-[var(--ink)]'
                                  : 'text-[var(--ink-secondary)] group-hover:text-[var(--ink)]'
                              }`}
                            >
                              {feat.title}
                            </div>
                            <div className="text-[12.5px] text-[var(--ink-muted)] mt-0.5">
                              {feat.eyebrow} · {feat.meta}
                            </div>
                          </div>
                        </div>

                        <motion.span
                          animate={
                            prefersReducedMotion
                              ? undefined
                              : { x: active ? 2 : 0, opacity: active ? 1 : 0.4 }
                          }
                          transition={{ duration: 0.22, ease: EASE_OUT }}
                          className={`shrink-0 transition-colors ${
                            active ? 'text-[var(--rose-deep)]' : 'text-[var(--ink-muted)]'
                          }`}
                        >
                          <ArrowRight size={17} />
                        </motion.span>
                      </button>

                      {/* Inline mobile/tablet reveal so small screens never miss details */}
                      <AnimatePresence initial={false}>
                        {active && (
                          <motion.div
                            initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
                            transition={{ duration: 0.26, ease: EASE_OUT }}
                            className="relative z-10 overflow-hidden lg:hidden"
                          >
                            <div className="pl-8 sm:pl-9 pb-5 flex flex-col gap-4">
                              <p className="text-[14px] leading-[1.6] text-[var(--ink-secondary)]">
                                {feat.desc}
                              </p>
                              <ToolkitPreviewVisual index={idx} reduced={prefersReducedMotion} />
                              <Link
                                href={feat.href}
                                className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[var(--ink)] hover:text-[var(--rose-deep)] transition-colors w-fit"
                              >
                                {feat.linkLabel}
                                <ArrowRight size={14} />
                              </Link>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>

              {/* Right: calm sticky animated preview stage (desktop) */}
              <div className="hidden lg:block lg:col-span-6 lg:sticky lg:top-24">
                {(() => {
                  const current = CREATOR_FEATURES[activeFeature];
                  const CurrentIcon = current.icon;
                  const num = String(activeFeature + 1).padStart(2, '0');
                  return (
                    <motion.div
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.6, ease: EASE_OUT }}
                      className="relative overflow-hidden rounded-[28px] border border-[var(--border)] bg-[var(--surface)] p-9 min-h-[420px] flex flex-col justify-between shadow-[0_28px_64px_-38px_rgba(32,20,14,0.22)]"
                    >
                      {/* Soft tint wash that cross-fades per active feature */}
                      <motion.div
                        aria-hidden="true"
                        animate={{
                          background: `radial-gradient(circle at 88% 12%, ${current.tint} 0%, transparent 62%)`,
                        }}
                        transition={{ duration: 0.55, ease: EASE_OUT }}
                        className="pointer-events-none absolute inset-0"
                      />

                      <div className="relative z-10 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <span
                            className="w-10 h-10 rounded-[12px] border border-[var(--border)] inline-flex items-center justify-center text-[var(--ink)] transition-colors duration-300"
                            style={{ background: current.tint }}
                          >
                            <CurrentIcon size={18} />
                          </span>
                          <div className="text-[12.5px] text-[var(--ink-muted)] tabular-nums">
                            {num} / {String(CREATOR_FEATURES.length).padStart(2, '0')} ·{' '}
                            <span className="text-[var(--ink-secondary)]">{current.eyebrow}</span>
                          </div>
                        </div>

                        <span className="text-[12px] text-[var(--ink-muted)]">{current.meta}</span>
                      </div>

                      <AnimatePresence mode="wait" initial={false}>
                        <motion.div
                          key={current.title}
                          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12 }}
                          transition={{ duration: 0.3, ease: EASE_OUT }}
                          className="relative z-10 flex flex-col gap-5 py-7"
                        >
                          <div className="flex flex-col gap-2.5">
                            <h3 className="text-[28px] font-medium tracking-[-0.03em] leading-[1.14] text-[var(--ink)]">
                              {current.title}
                            </h3>
                            <p className="text-[15px] leading-[1.6] text-[var(--ink-secondary)] max-w-md">
                              {current.desc}
                            </p>
                          </div>

                          <ToolkitPreviewVisual
                            index={activeFeature}
                            reduced={prefersReducedMotion}
                          />
                        </motion.div>
                      </AnimatePresence>

                      {/* Bottom action + clean stepped progress bar */}
                      <div className="relative z-10 flex flex-col gap-4">
                        <div className="h-[1.5px] w-full bg-[var(--border)]/70 overflow-hidden rounded-full">
                          <motion.div
                            animate={{
                              scaleX: (activeFeature + 1) / CREATOR_FEATURES.length,
                            }}
                            transition={{ duration: 0.38, ease: EASE_OUT }}
                            className="h-full w-full origin-left rounded-full"
                            style={{ background: 'var(--rose-deep)' }}
                          />
                        </div>

                        <div className="flex items-center justify-between gap-4">
                          <Link
                            href={current.href}
                            className="group inline-flex items-center gap-2 text-[14px] font-medium text-[var(--ink)] hover:text-[var(--rose-deep)] transition-colors"
                          >
                            {current.linkLabel}
                            <ArrowRight
                              size={15}
                              className="transition-transform duration-200 group-hover:translate-x-1"
                            />
                          </Link>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              aria-label="Previous feature"
                              onClick={() =>
                                setActiveFeature(
                                  (prev) =>
                                    (prev - 1 + CREATOR_FEATURES.length) % CREATOR_FEATURES.length
                                )
                              }
                              className="px-3 py-1.5 rounded-full border border-[var(--border)] text-[12px] font-medium text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:border-[var(--ink)] transition-colors cursor-pointer"
                            >
                              Prev
                            </button>
                            <button
                              type="button"
                              aria-label="Next feature"
                              onClick={() =>
                                setActiveFeature((prev) => (prev + 1) % CREATOR_FEATURES.length)
                              }
                              className="px-3 py-1.5 rounded-full border border-[var(--border)] text-[12px] font-medium text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:border-[var(--ink)] transition-colors cursor-pointer"
                            >
                              Next
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })()}
              </div>
            </div>
          </div>
        </section>

        {/* INTERACTIVE LIVE MEDIA KIT & EARNINGS CALCULATOR */}
        <section
          className="section"
          id="packages"
          style={{
            background: 'var(--surface)',
            borderTop: '1px solid var(--border)',
            borderBottom: '1px solid var(--border)',
          }}
        >
          <div className="wrap">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Left: Verified Creator Storefront Preview */}
              <motion.div
                className="lg:col-span-5"
                initial={prefersReducedMotion ? false : { opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.22 }}
                transition={{ duration: 0.6, ease: EASE_OUT }}
              >
                <div className="flex flex-col gap-4 mb-7">
                  <div className="eyebrow">
                    <span className="eyebrow-dot" />
                    Live Media Kit Preview
                  </div>
                  <h2 className="h-sub">
                    One verified link replaces outdated PDF decks.
                  </h2>
                  <p className="lead">
                    Brands immediately see your live audience reach, past ROAS, and standard packages
                    so you spend less time negotiating and more time creating.
                  </p>
                </div>

                <motion.div
                  whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                  className="group rounded-[26px] border border-[var(--border)] bg-[var(--surface-warm)] p-3.5 shadow-[0_24px_60px_-34px_rgba(40,20,10,0.22)]"
                >
                  <div className="relative aspect-[4/3.6] rounded-[18px] overflow-hidden bg-[#e8e3de] mb-4">
                    <Image
                      src="/images/creator-maya-lin.jpg"
                      alt="Maya Lin verified creator profile"
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      style={{ objectPosition: 'center 18%' }}
                      referrerPolicy="no-referrer"
                    />
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          'linear-gradient(0deg, rgba(16,14,13,0.62) 0%, rgba(16,14,13,0) 48%)',
                      }}
                    />
                    <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-surface-light text-[11.5px] font-medium text-[var(--ink)]">
                      <BadgeCheck size={13} className="text-emerald-700" />
                      Auto-synced hourly
                    </div>
                    <div className="absolute left-4 right-4 bottom-3.5 text-white">
                      <div className="text-[22px] font-medium tracking-[-0.02em] leading-tight">
                        Maya Lin
                      </div>
                      <div className="text-[12.5px] text-white/85">
                        Beauty &amp; Skincare · Los Angeles
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center px-1 pb-1">
                    <div className="rounded-[14px] bg-[var(--surface)] border border-[var(--border)] py-3">
                      <div className="text-[17px] font-medium tabular-nums text-[var(--ink)]">
                        420K
                      </div>
                      <div className="text-[11px] text-[var(--ink-muted)]">Total Reach</div>
                    </div>
                    <div className="rounded-[14px] bg-[var(--surface)] border border-[var(--border)] py-3">
                      <div className="text-[17px] font-medium tabular-nums text-[var(--ink)]">
                        6.8%
                      </div>
                      <div className="text-[11px] text-[var(--ink-muted)]">Avg. Eng.</div>
                    </div>
                    <div className="rounded-[14px] bg-[var(--surface)] border border-[var(--border)] py-3">
                      <div className="text-[17px] font-medium tabular-nums text-[var(--ink)]">
                        4.9×
                      </div>
                      <div className="text-[11px] text-[var(--ink-muted)]">Brand ROAS</div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              {/* Right: Interactive Deliverable Packages & 0%-Fee Calculator */}
              <motion.div
                className="lg:col-span-7"
                initial={prefersReducedMotion ? false : { opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.22 }}
                transition={{ duration: 0.6, delay: 0.08, ease: EASE_OUT }}
              >
                <div className="rounded-[28px] border border-[var(--border)] bg-[var(--bg)] p-5 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[var(--border)] mb-5">
                    <div>
                      <h3 className="text-[18px] font-medium tracking-[-0.02em] text-[var(--ink)]">
                        Interactive package builder
                      </h3>
                      <p className="text-[13px] text-[var(--ink-muted)] mt-0.5">
                        Toggle deliverables to preview what a brand books—and what you keep.
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#eaf3ec] text-[#2f7a4a] text-[11.5px] font-medium">
                      <Sparkles size={12} />
                      0% creator fee
                    </span>
                  </div>

                  <div className="flex flex-col gap-3">
                    {INTERACTIVE_PACKAGES.map((pkg) => {
                      const active = selectedIds.includes(pkg.id);
                      return (
                        <motion.button
                          key={pkg.id}
                          type="button"
                          onClick={() => togglePackage(pkg.id)}
                          aria-pressed={active}
                          whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
                          className={`w-full text-left flex items-center justify-between gap-4 p-4 sm:p-5 rounded-[18px] border transition-all duration-200 cursor-pointer ${
                            active
                              ? 'bg-[var(--surface)] border-[var(--rose-deep)] shadow-[0_12px_28px_-18px_rgba(184,106,100,0.42)]'
                              : 'bg-[var(--surface)]/70 border-[var(--border)] hover:border-[var(--ink)]/30'
                          }`}
                        >
                          <div className="flex items-start gap-3.5 min-w-0">
                            <motion.span
                              animate={active && !prefersReducedMotion ? { scale: [1, 1.18, 1] } : { scale: 1 }}
                              transition={{ duration: 0.25 }}
                              className={`mt-0.5 w-5 h-5 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                                active
                                  ? 'bg-[var(--ink)] border-[var(--ink)] text-white'
                                  : 'border-[var(--border)] bg-[var(--surface)]'
                              }`}
                            >
                              {active && <Check size={12} />}
                            </motion.span>
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-[15px] font-medium text-[var(--ink)]">
                                  {pkg.title}
                                </span>
                                <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[var(--surface-warm)] border border-[var(--border)] text-[var(--ink-secondary)]">
                                  {pkg.tag}
                                </span>
                              </div>
                              <div className="text-[12.5px] text-[var(--ink-muted)] mt-1">
                                {pkg.details}
                              </div>
                            </div>
                          </div>

                          <div className="text-[15px] font-medium tabular-nums text-[var(--ink)] shrink-0">
                            {pkg.tag === 'Add-on' ? '+' : ''}${pkg.price.toLocaleString()}
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>

                  <div className="mt-6 rounded-[20px] bg-[var(--ink)] text-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="text-[11.5px] uppercase tracking-[0.08em] text-white/60">
                        Your take-home payout
                      </div>
                      <div className="flex items-baseline gap-2.5 mt-1 overflow-hidden">
                        <AnimatePresence mode="popLayout" initial={false}>
                          <motion.span
                            key={totalTakeHome}
                            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                            transition={{ duration: 0.22, ease: EASE_OUT }}
                            className="inline-block text-[32px] font-medium tracking-[-0.04em] tabular-nums leading-none"
                          >
                            ${totalTakeHome.toLocaleString()}
                          </motion.span>
                        </AnimatePresence>
                        <span className="text-[12.5px] text-[#f3e0dd]">
                          {selectedIds.length} selected · $0 fee
                        </span>
                      </div>
                    </div>
                    <motion.div
                      whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.03 }}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                      transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                    >
                      <Link href="/media-kit-builder" className="btn btn-rose btn-lg whitespace-nowrap group">
                        Build my media kit
                        <ArrowRight
                          size={15}
                          className="transition-transform duration-200 group-hover:translate-x-1"
                        />
                      </Link>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 3-STEP CREATOR WORKFLOW */}
        <section className="section" id="how-it-works">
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
                <h2 className="h-section">From pitch to payout in three steps.</h2>
              </div>
              <p className="lead max-w-md">
                Run your entire creator business in one place—no spreadsheets, no unpaid revisions,
                and no waiting 90 days for a wire.
              </p>
            </motion.div>

            {/* Animated horizontal progress connector on desktop */}
            <div className="relative">
              <motion.div
                aria-hidden="true"
                initial={prefersReducedMotion ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.9, delay: 0.15, ease: EASE_OUT }}
                className="hidden md:block absolute top-11 left-12 right-12 h-[1px] origin-left pointer-events-none"
                style={{
                  background:
                    'linear-gradient(90deg, var(--rose) 0%, var(--rose-deep) 50%, var(--sage) 100%)',
                }}
              />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 relative z-10">
                {CREATOR_STEPS.map((step, i) => (
                  <motion.div
                    key={step.index}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.55, delay: i * 0.1, ease: EASE_OUT }}
                    className="rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-7 sm:p-8 flex flex-col justify-between min-h-[260px] transition-shadow duration-300 hover:shadow-[0_24px_48px_-30px_rgba(29,29,31,0.2)]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[13px] font-medium tabular-nums text-[var(--rose-deep)] bg-[var(--surface)] pr-2">
                        {step.index}
                      </span>
                      <span className="text-[11.5px] font-medium px-3 py-1 rounded-full bg-[var(--surface-warm)] border border-[var(--border)] text-[var(--ink-secondary)]">
                        {step.highlight}
                      </span>
                    </div>
                    <div className="mt-10">
                      <h3 className="text-[22px] font-medium tracking-[-0.025em] text-[var(--ink)] mb-2.5">
                        {step.title}
                      </h3>
                      <p className="text-[14px] leading-[1.6] text-[var(--ink-secondary)]">
                        {step.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* OPEN BRAND BRIEFS PREVIEW */}
        <section
          className="section"
          id="briefs"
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
                  Live Opportunities
                </div>
                <h2 className="h-section">Pre-funded briefs open right now.</h2>
              </div>
              <motion.div
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              >
                <Link href="/creator-deals" className="btn btn-light group">
                  Browse all open briefs
                  <ArrowRight
                    size={15}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </Link>
              </motion.div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {OPEN_BRIEFS.map((brief, idx) => (
                <motion.article
                  key={brief.title}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  whileHover={prefersReducedMotion ? undefined : { y: -5 }}
                  viewport={{ once: true, amount: 0.22 }}
                  transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE_OUT }}
                  className="group rounded-[24px] overflow-hidden border border-[var(--border)] bg-[var(--bg)] flex flex-col transition-shadow duration-300 hover:shadow-[0_24px_48px_-30px_rgba(29,29,31,0.24)]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#e5e0db]">
                    <Image
                      src={brief.image}
                      alt={`${brief.brand} — ${brief.title}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-surface-light text-[11px] font-medium text-[var(--ink)]">
                      <CheckCircle2 size={12} className="text-emerald-700" />
                      {brief.status}
                    </span>
                  </div>
                  <div className="p-5 sm:p-6 flex flex-col gap-3 flex-1 justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[12px] text-[var(--ink-muted)] mb-1">
                        <span>{brief.brand}</span>
                        <span>{brief.niche}</span>
                      </div>
                      <h3 className="text-[18px] font-medium tracking-[-0.02em] text-[var(--ink)]">
                        {brief.title}
                      </h3>
                      <p className="text-[13px] text-[var(--ink-secondary)] mt-1">
                        {brief.deliverables}
                      </p>
                    </div>
                    <div className="pt-4 border-t border-[var(--border)] flex items-center justify-between gap-3">
                      <div>
                        <div className="text-[11px] text-[var(--ink-muted)]">Creator payout</div>
                        <div className="text-[18px] font-medium tabular-nums text-[var(--ink)]">
                          {brief.payout}
                        </div>
                      </div>
                      <motion.div
                        whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
                        whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                        transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                      >
                        <Link href="/creator-deals" className="btn btn-dark btn-sm">
                          View brief
                        </Link>
                      </motion.div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* CREATOR FAQ */}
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
              <h2 className="h-sub max-w-2xl text-center">Good to know before you join.</h2>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT }}
              className="rounded-[26px] border border-[var(--border)] bg-[var(--surface)] px-6 sm:px-8 divide-y divide-[var(--border)]"
            >
              {CREATOR_FAQS.map((item, i) => {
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
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pt-3 text-[14.5px] leading-[1.6] text-[var(--ink-secondary)] max-w-2xl">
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

        {/* FINAL CREATOR CTA */}
        <section className="section">
          <div className="wrap">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 28, scale: 0.985 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden rounded-[32px] border border-[var(--border)] bg-[var(--surface-warm)] px-6 py-16 sm:px-12 sm:py-24 shadow-[0_32px_70px_-40px_rgba(40,20,10,0.22)]"
            >
              {/* Soft ambient drifting backdrop orbs */}
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -left-16 h-72 w-72 rounded-full blur-3xl opacity-45"
                style={{ background: 'radial-gradient(circle, var(--rose) 0%, transparent 70%)' }}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { x: [0, 36, -12, 0], y: [0, 24, 8, 0], scale: [1, 1.08, 0.96, 1] }
                }
                transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-28 right-[-3rem] h-80 w-80 rounded-full blur-3xl opacity-40"
                style={{ background: 'radial-gradient(circle, var(--sage) 0%, transparent 70%)' }}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { x: [0, -32, 16, 0], y: [0, -22, 10, 0], scale: [1, 0.94, 1.08, 1] }
                }
                transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl opacity-35"
                style={{ background: 'radial-gradient(circle, var(--butter) 0%, transparent 72%)' }}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { scale: [0.95, 1.14, 0.95], opacity: [0.24, 0.42, 0.24] }
                }
                transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
              />

              {/* Centered content stack — uses flex + gap to bypass unlayered margin resets */}
              <div className="relative z-10 flex flex-col items-center justify-center text-center gap-6">
                <motion.div
                  className="eyebrow justify-center"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="hero-pill-dot" />
                  Join Collabs
                </motion.div>

                <motion.h2
                  className="h-section max-w-3xl text-center"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                >
                  Ready to turn your audience into predictable revenue?
                </motion.h2>

                <motion.p
                  className="lead max-w-xl text-center"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                >
                  Create your free creator account, publish your live media kit, and start pitching
                  vetted consumer brands directly.
                </motion.p>

                <motion.div
                  className="flex items-center justify-center pt-2"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  <motion.div
                    whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.03 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                  >
                    <Link href="/start-as-creator" className="btn btn-rose btn-lg group">
                      Create free creator account
                      <ArrowRight
                        size={16}
                        className="transition-transform duration-200 group-hover:translate-x-1"
                      />
                    </Link>
                  </motion.div>
                </motion.div>

                <motion.div
                  className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 pt-2 text-[13px] text-[var(--ink-muted)]"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck size={14} className="text-emerald-700" />
                    Confirmed budgets upfront
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <FileText size={14} className="text-emerald-700" />
                    Automated licensing terms
                  </span>
                </motion.div>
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
                  Keep 100% of your creator rate with live media kits, clear contracts, and fast
                  payouts on every brand deal.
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
                    <Link href="/for-brands">For Brands</Link>
                  </li>
                  <li>
                    <Link href="/payouts">Payouts</Link>
                  </li>
                </ul>
              </div>
              <div className="footer-col">
                <h5>For Creators</h5>
                <ul>
                  <li>
                    <Link href="/start-as-creator">Start as Creator</Link>
                  </li>
                  <li>
                    <Link href="/media-kit-builder">Media Kit Builder</Link>
                  </li>
                  <li>
                    <Link href="/creator-deals">Open Briefs</Link>
                  </li>
                  <li>
                    <Link href="/collab-flow">Collab Flow</Link>
                  </li>
                </ul>
              </div>
              <div className="footer-col">
                <h5>On This Page</h5>
                <ul>
                  <li>
                    <a href="#features">Creator Toolkit</a>
                  </li>
                  <li>
                    <a href="#packages">Package Builder</a>
                  </li>
                  <li>
                    <a href="#briefs">Open Briefs</a>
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
                  src="/images/creator-maya-lin.jpg"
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
              <span>0% creator payout fees on every collaboration.</span>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
