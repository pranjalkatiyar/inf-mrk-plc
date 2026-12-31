'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import {
  Activity,
  ArrowRight,
  BadgeCheck,
  Check,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Film,
  IdCard,
  Layers,
  Leaf,
  Lock,
  Megaphone,
  Mountain,
  Play,
  ReceiptText,
  Scale,
  Sparkles,
  Store,
  Sun,
  User,
  Wallet,
  Zap,
} from 'lucide-react';
import { SafeImage } from './SafeImage';
import {
  MagneticButton,
  PREMIUM_EASE,
  ParallaxFrame,
  Reveal,
  SPRING_SNAPPY,
  StaggerGroup,
  StaggerItem,
} from './motion/MotionPrimitives';

type HeroModeKey = 'creator' | 'brand' | 'escrow';

interface HeroModeData {
  title: string;
  subtitle: string;
  amount: string;
  tag: string;
  metric: string;
  caption: string;
  leftEyebrow: string;
  leftBadge: string;
  leftTitle: string;
  leftSub: string;
  leftInitials: string;
  rightEyebrow: string;
  rightValue: string;
  rightStatus: string;
  rightSub: string;
  href: string;
}

const HERO_MODES: Record<HeroModeKey, HeroModeData> = {
  creator: {
    title: 'Solstice Spring Reel Brief',
    subtitle: '2× IG Reels + 30d Whitelisting',
    amount: '$3,400',
    tag: 'Live Collab Flow',
    metric: '320K Views',
    caption: 'Watch creator reels & inspect collab flow',
    leftEyebrow: 'Verified Match',
    leftBadge: '98% Fit',
    leftTitle: '@mayalin',
    leftSub: '6.8% Eng · Skincare',
    leftInitials: 'ML',
    rightEyebrow: 'Escrow Payout',
    rightValue: '+$4,200.00',
    rightStatus: 'Released',
    rightSub: 'Settled in 1m 42s via Stripe',
    href: '/collab-flow',
  },
  brand: {
    title: 'Atelier Summer Campaign',
    subtitle: '12 Vetted Creators · 24 Deliverables',
    amount: '4.8× ROAS',
    tag: 'Brand Console',
    metric: '1.4M Reach',
    caption: 'Compare creator ratings & attribution',
    leftEyebrow: 'Top Performer',
    leftBadge: '5.4× ROAS',
    leftTitle: '@devon.studios',
    leftSub: '210K Followers · Tech',
    leftInitials: 'DB',
    rightEyebrow: 'Attributed Sales',
    rightValue: '$48,920',
    rightStatus: '+312%',
    rightSub: 'Tracked across IG & TikTok',
    href: '/brand-deals',
  },
  escrow: {
    title: 'Milestone #2 Auto-Release',
    subtitle: 'Draft Approved · Instant Transfer',
    amount: '0% Fee',
    tag: 'Escrow Vault',
    metric: '< 2 min',
    caption: 'Inspect milestone escrow & payout flow',
    leftEyebrow: 'Escrow Status',
    leftBadge: 'Funded',
    leftTitle: 'Solstice Inc.',
    leftSub: 'Verified Brand Wallet',
    leftInitials: 'SS',
    rightEyebrow: 'Instant Payout',
    rightValue: '+$2,800.00',
    rightStatus: 'Paid',
    rightSub: 'Direct to Chase ···· 4821',
    href: '/payouts',
  },
};

const FEATURE_PILLS: Array<{ id: string; label: string; mode: HeroModeKey }> = [
  { id: 'briefs', label: 'Active Briefs', mode: 'creator' },
  { id: 'kits', label: 'Media Kits', mode: 'creator' },
  { id: 'payouts', label: 'Instant Payouts', mode: 'escrow' },
  { id: 'discovery', label: 'Brand Discovery', mode: 'brand' },
  { id: 'roi', label: 'ROI Attribution', mode: 'brand' },
];

const MARQUEE_BRANDS = [
  { name: 'Verve', icon: Zap },
  { name: 'Solstice', icon: Sun },
  { name: 'Atelier', icon: Sparkles },
  { name: 'Forma', icon: Layers },
  { name: 'Kinetix', icon: Activity },
  { name: 'Norden', icon: Mountain },
  { name: 'Botanica', icon: Leaf },
];

const ESCROW_BARS = [25, 40, 65, 55, 85, 95, 70, 45, 60, 30, 50, 20, 35, 18];

export function HomeView() {
  const [heroMode, setHeroMode] = useState<HeroModeKey>('creator');
  const [activePill, setActivePill] = useState<string>('briefs');
  const modeData = HERO_MODES[heroMode];

  const heroPanelRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroPanelRef,
    offset: ['start end', 'end start'],
  });
  const orbParallaxY = useTransform(heroScroll, [0, 1], [-26, 26]);
  const leftCardY = useTransform(heroScroll, [0, 1], [14, -18]);
  const rightCardY = useTransform(heroScroll, [0, 1], [-12, 16]);

  const handleSelectMode = (mode: HeroModeKey) => {
    setHeroMode(mode);
    const matchingPill = FEATURE_PILLS.find((p) => p.mode === mode);
    if (matchingPill) setActivePill(matchingPill.id);
  };

  return (
    <div className="pt-14 sm:pt-20 pb-12 overflow-x-hidden">
      {/* HERO SECTION */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 mb-20 sm:mb-28">
        <StaggerGroup
          immediate
          stagger={0.08}
          delayChildren={0.04}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          <div className="lg:col-span-7 flex flex-col gap-6">
            <StaggerItem y={22}>
              <h1 className="font-display text-display-lg-mobile md:text-display-lg font-medium tracking-[-0.02em] text-text-primary headline-balance">
                Brand deals that pay creators on time
              </h1>
            </StaggerItem>
            <StaggerItem y={16}>
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1">
                <MagneticButton strength={0.18}>
                  <Link
                    href="/start-as-creator"
                    className="inline-flex items-center justify-center bg-rose-accent text-white px-6 h-11 rounded-full text-body-sm font-medium hover:bg-rose-hover hover:shadow-[0_10px_24px_-10px_rgba(223,159,154,0.9)] btn-press whitespace-nowrap"
                  >
                    Start as a creator
                  </Link>
                </MagneticButton>
                <Link
                  href="/hire-creators"
                  className="inline-flex items-center justify-center bg-border text-ink px-6 h-11 rounded-full text-body-sm font-medium hover:bg-[#dad5cf] btn-press whitespace-nowrap"
                >
                  Hire creators
                </Link>
              </div>
            </StaggerItem>
          </div>

          <StaggerItem y={18} className="lg:col-span-4 lg:col-start-9 flex lg:justify-end">
            <p className="text-body-sm md:text-body-md leading-[1.6] text-text-secondary max-w-sm lg:pt-2">
              Connect with vetted brands, agree on clear briefs, and get instant milestone
              payouts—while brands discover, manage, and measure high-converting creator campaigns
              in one place.
            </p>
          </StaggerItem>
        </StaggerGroup>
      </section>

      {/* HERO PRODUCT PANEL */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 mb-20 sm:mb-28">
        <Reveal immediate delay={0.16} duration={0.68} y={24} scale={0.985}>
          <div
            ref={heroPanelRef}
            className="bg-surface-dim rounded-[24px] p-4 sm:p-6 md:p-8 flex flex-col relative overflow-hidden border border-border min-h-[560px] sm:min-h-[620px] justify-between shadow-[0_8px_24px_rgba(40,20,10,0.06)]"
          >
            {/* Top Tabs */}
            <div className="flex flex-wrap justify-between items-center gap-3 sm:gap-4 z-10">
              <div
                role="tablist"
                aria-label="Hero product preview modes"
                className="flex flex-nowrap overflow-x-auto no-scrollbar max-w-full w-full sm:w-auto bg-card p-1 rounded-full border border-hairline shadow-sm"
              >
                {(
                  [
                    { id: 'creator', label: 'Creator Hub' },
                    { id: 'brand', label: 'Brand Console' },
                    { id: 'escrow', label: 'Escrow & Payouts' },
                  ] as const
                ).map((tab) => {
                  const active = heroMode === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => handleSelectMode(tab.id)}
                      className={`relative flex-1 sm:flex-initial text-center px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                        active ? 'text-white' : 'text-ink-muted hover:text-ink'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="hero-mode-tab"
                          transition={SPRING_SNAPPY}
                          className="absolute inset-0 rounded-full bg-ink shadow-sm"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <Link
                href="/marketplace"
                className="bg-card px-4 py-2 rounded-full border border-hairline flex items-center justify-center gap-2 shadow-sm text-xs sm:text-sm font-medium text-ink hover:bg-canvas btn-press whitespace-nowrap w-full sm:w-auto"
              >
                <span>Live Marketplace</span>
              </Link>
            </div>

            {/* Ambient Gradient Orbs with subtle scroll parallax */}
            <motion.div
              aria-hidden="true"
              style={{ y: orbParallaxY }}
              className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-85 will-change-transform"
            >
              <div className="w-[320px] h-[320px] rounded-full bg-gradient-to-tr from-[#efd2cd]/85 to-[#df9f9a]/55 blur-3xl absolute -ml-48 -mt-12 animate-float-slow" />
              <div className="w-[420px] h-[420px] rounded-full bg-gradient-to-tr from-[#f1e6a6]/75 to-[#efd2cd]/65 blur-3xl absolute animate-float-reverse" />
              <div className="w-[280px] h-[280px] rounded-full bg-gradient-to-tr from-[#b7c4a2]/75 to-[#d7e1c8]/65 blur-3xl absolute ml-48 mt-24 animate-float-slow" />
              <div className="w-[340px] h-[340px] rounded-full bg-gradient-to-tr from-[#f1e6a6]/60 to-[#fbf1ef]/80 blur-3xl absolute ml-72 -mt-24 animate-float-reverse" />
            </motion.div>

            {/* Interactive Layered Showcase Centerpiece */}
            <div className="z-10 self-center my-auto py-8 w-full max-w-4xl relative flex items-center justify-center">
              {/* Left Floating Micro-Card */}
              <motion.div
                style={{ y: leftCardY }}
                className="hidden md:flex flex-col gap-2 bg-white/88 backdrop-blur-xl border border-white rounded-2xl p-4 shadow-xl w-56 absolute -left-2 lg:left-4 top-6 will-change-transform"
              >
                <div className="animate-float-card flex flex-col gap-2">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`left-${heroMode}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22, ease: PREMIUM_EASE }}
                      className="flex flex-col gap-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold text-ink-muted">
                          {modeData.leftEyebrow}
                        </span>
                        <span className="text-[11px] font-semibold text-emerald-700">
                          {modeData.leftBadge}
                        </span>
                      </div>
                      <div className="flex items-center gap-2.5 mt-1">
                        <div className="w-8 h-8 rounded-full bg-ink text-white flex items-center justify-center text-[11px] font-bold shrink-0">
                          {modeData.leftInitials}
                        </div>
                        <div className="flex flex-col min-w-0">
                          <span className="text-xs font-semibold text-ink truncate">
                            {modeData.leftTitle}
                          </span>
                          <span className="text-[11px] text-ink-muted truncate">
                            {modeData.leftSub}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </motion.div>

              {/* Central Glassmorphic Showcase Card */}
              <div className="bg-white/85 backdrop-blur-2xl border border-white/80 rounded-3xl p-5 sm:p-6 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.16)] w-full max-w-md transition-shadow duration-300 hover:shadow-[0_36px_72px_-18px_rgba(0,0,0,0.2)]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={heroMode}
                    initial={{ opacity: 0, y: 8, scale: 0.99 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.99 }}
                    transition={{ duration: 0.24, ease: PREMIUM_EASE }}
                  >
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="w-9 h-9 rounded-xl bg-ink text-white flex items-center justify-center shrink-0">
                          {heroMode === 'creator' ? (
                            <Film className="w-4 h-4" />
                          ) : heroMode === 'brand' ? (
                            <Megaphone className="w-4 h-4" />
                          ) : (
                            <Wallet className="w-4 h-4" />
                          )}
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-ink truncate">{modeData.title}</p>
                          <p className="text-[11px] text-ink-muted truncate">{modeData.subtitle}</p>
                        </div>
                      </div>
                      <span className="text-xs font-tabular font-bold bg-panel px-2.5 py-1 rounded-full border border-hairline shrink-0">
                        {modeData.amount}
                      </span>
                    </div>

                    <Link
                      href={modeData.href}
                      className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-zinc-900 via-zinc-800 to-neutral-900 h-44 flex items-center justify-center group block"
                    >
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(244,114,182,0.35),transparent_55%),radial-gradient(circle_at_80%_80%,rgba(52,211,153,0.3),transparent_50%)] animate-gradient-drift" />
                      <div className="absolute top-3 left-3 text-white text-[11px] font-medium bg-black/45 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/15">
                        {modeData.tag}
                      </div>
                      <div className="absolute top-3 right-3 text-white/90 text-[11px] font-tabular bg-black/45 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/15">
                        {modeData.metric}
                      </div>
                      <span className="w-16 h-16 bg-white/95 rounded-full flex items-center justify-center shadow-xl transition-transform duration-300 group-hover:scale-110 group-active:scale-95 z-10">
                        <Play className="w-6 h-6 text-ink fill-ink ml-0.5 group-hover:text-emerald-700 group-hover:fill-emerald-700 transition-colors" />
                      </span>
                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] text-white/90">
                        <span className="font-medium truncate">{modeData.caption}</span>
                        <ArrowRight className="w-3.5 h-3.5 opacity-80 group-hover:translate-x-1 transition-transform shrink-0" />
                      </div>
                    </Link>

                    <div className="mt-4 flex items-center justify-between text-[11px] text-ink-muted">
                      <span className="flex items-center gap-1.5 text-ink font-medium">
                        <BadgeCheck className="w-3.5 h-3.5 text-emerald-700" />
                        Escrow Funded
                      </span>
                      <span>Draft Review</span>
                      <span>Instant Release</span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Right Floating Micro-Card */}
              <motion.div
                style={{ y: rightCardY }}
                className="hidden md:flex flex-col gap-1.5 bg-white/88 backdrop-blur-xl border border-white rounded-2xl p-4 shadow-xl w-56 absolute -right-2 lg:right-4 bottom-6 will-change-transform"
              >
                <div className="animate-float-card-delayed flex flex-col gap-1.5">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`right-${heroMode}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22, ease: PREMIUM_EASE }}
                      className="flex flex-col gap-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold text-ink-muted">
                          {modeData.rightEyebrow}
                        </span>
                        <Zap className="w-3.5 h-3.5 text-emerald-700" />
                      </div>
                      <div className="flex items-baseline gap-1.5 mt-0.5">
                        <span className="text-lg font-bold text-ink font-tabular">
                          {modeData.rightValue}
                        </span>
                        <span className="text-[11px] font-semibold text-emerald-700">
                          {modeData.rightStatus}
                        </span>
                      </div>
                      <span className="text-[11px] text-ink-muted">{modeData.rightSub}</span>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </motion.div>
            </div>

            {/* Bottom Bar */}
            <div className="flex flex-wrap justify-between items-center gap-4 z-10 bg-card/90 backdrop-blur-md p-3.5 rounded-2xl border border-hairline shadow-sm">
              <div className="flex gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar">
                {FEATURE_PILLS.map((pill) => {
                  const isSelected = activePill === pill.id;
                  return (
                    <button
                      key={pill.id}
                      type="button"
                      onClick={() => {
                        setActivePill(pill.id);
                        setHeroMode(pill.mode);
                      }}
                      className={`relative text-sm font-medium px-3.5 py-1.5 rounded-full transition-colors whitespace-nowrap shrink-0 ${
                        isSelected ? 'text-ink' : 'text-ink-muted hover:text-ink'
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="hero-feature-pill"
                          transition={SPRING_SNAPPY}
                          className="absolute inset-0 rounded-full bg-panel border border-hairline/70"
                        />
                      )}
                      <span className="relative z-10">{pill.label}</span>
                    </button>
                  );
                })}
              </div>
              <Link
                href="/marketplace"
                className="bg-ink text-white px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap hover:bg-ink/90 btn-press"
              >
                Explore Marketplace
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* TRUST STRIP & LOGO MARQUEE */}
      <Reveal className="max-w-[1280px] mx-auto px-6 sm:px-8 text-center mb-8" y={12}>
        <p className="text-xs font-semibold tracking-[0.08em] text-ink-muted">
          Trusted by 40,000+ creators and modern consumer brands
        </p>
      </Reveal>

      <section
        className="w-full overflow-hidden mb-16 sm:mb-28 md:mb-36 py-2 sm:py-4 marquee-mask"
        aria-label="Partner brands"
      >
        <div className="flex whitespace-nowrap overflow-hidden group">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              aria-hidden={dup === 1}
              className="flex items-center gap-10 sm:gap-20 md:gap-24 pr-10 sm:pr-20 md:pr-24 animate-collabs-marquee"
            >
              {MARQUEE_BRANDS.map((brand) => {
                const Icon = brand.icon;
                return (
                  <div
                    key={`${dup}-${brand.name}`}
                    className="flex items-center gap-2 sm:gap-2.5 text-ink/25 hover:text-ink/55 transition-colors duration-300 font-display font-bold text-base sm:text-xl tracking-tight shrink-0"
                  >
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" strokeWidth={1.75} />
                    <span>{brand.name}</span>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </section>

      {/* PLATFORM OVERVIEW */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 mb-20 sm:mb-28" id="marketplace">
        <Reveal className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-display text-headline-sm md:text-[44px] font-medium tracking-[-0.02em] leading-[1.09] text-text-primary headline-balance mb-4">
            Two sides, one shared marketplace
          </h2>
          <p className="text-body-sm md:text-body-md text-text-secondary leading-[1.6]">
            Creators get transparent briefs, verified rates, and same-day payouts. Brands get
            vetted talent, automated contracts, and real-time campaign attribution.
          </p>
        </Reveal>

        <StaggerGroup
          stagger={0.1}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-10"
        >
          {/* Verified Media Kits */}
          <StaggerItem>
            <Link
              href="/media-kit-builder"
              className="bg-card rounded-[24px] p-5 sm:p-7 border border-hairline min-h-[260px] sm:min-h-[290px] flex flex-col justify-between gap-5 relative overflow-hidden group card-hover-lift"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#fbf1ef]/90 to-[#efd2cd]/35 opacity-60 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              <div className="flex justify-between items-center gap-3 z-10">
                <BadgeCheck className="w-5 h-5 shrink-0 text-ink-muted transition-transform duration-300 group-hover:scale-110 group-hover:text-ink" />
                <span className="text-xs font-medium text-ink-muted whitespace-nowrap">
                  Auto-Synced
                </span>
              </div>

              <div className="z-10 my-auto bg-white/90 backdrop-blur-md border border-hairline rounded-xl p-3.5 sm:p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-transform duration-300 group-hover:-translate-y-0.5">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="relative w-10 h-10 rounded-full overflow-hidden border border-hairline bg-panel shrink-0">
                    <SafeImage
                      src="/images/creator-maya-lin.jpg"
                      alt="Maya Lin"
                      fill
                      sizes="40px"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      fallbackLabel="ML"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1">
                      <span className="text-xs font-semibold text-ink truncate">@mayalin</span>
                      <BadgeCheck className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                    </div>
                    <span className="text-[11px] text-ink-muted block truncate">
                      420K Followers · Skincare
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-2.5 border-t border-hairline sm:pt-0 sm:border-t-0">
                  <div className="text-left sm:text-right">
                    <p className="text-xs font-tabular font-bold text-ink">6.8%</p>
                    <p className="text-[10px] text-ink-muted">Eng. Rate</p>
                  </div>
                  <div className="text-xs font-tabular font-semibold text-emerald-800 whitespace-nowrap">
                    4.9× ROAS
                  </div>
                </div>
              </div>

              <div className="z-10">
                <h3 className="font-display text-xl font-semibold text-ink mb-1.5">
                  Verified Media Kits
                </h3>
                <p className="text-sm text-ink-muted">
                  Live audience demographics, engagement authenticity, and past campaign ROI synced
                  automatically.
                </p>
              </div>
            </Link>
          </StaggerItem>

          {/* Smart Campaign Briefs */}
          <StaggerItem>
            <Link
              href="/creator-deals"
              className="bg-card rounded-[24px] p-6 sm:p-7 border border-hairline min-h-[290px] flex flex-col justify-between relative overflow-hidden group card-hover-lift"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#f4f6f1]/95 to-[#b7c4a2]/25 opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="flex justify-between items-start z-10">
                <ClipboardCheck className="w-5 h-5 text-ink-muted transition-transform duration-300 group-hover:scale-110 group-hover:text-ink" />
                <span className="text-xs font-semibold text-emerald-700">Escrow Locked</span>
              </div>

              <div className="z-10 my-auto bg-white/90 backdrop-blur-md border border-hairline rounded-xl p-4 shadow-sm flex items-center justify-between gap-3 transition-transform duration-300 group-hover:-translate-y-0.5">
                <div className="flex flex-col gap-1 min-w-0">
                  <span className="text-xs font-semibold text-ink truncate">
                    Spring Hydration Launch
                  </span>
                  <span className="text-[11px] text-ink-muted">2× Reels · 30d Usage</span>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-sm font-tabular font-bold text-ink">$3,400</span>
                  <p className="text-[10px] font-medium text-emerald-700 flex items-center justify-end gap-1">
                    <Lock className="w-3 h-3" /> Funded
                  </p>
                </div>
              </div>

              <div className="z-10">
                <h3 className="font-display text-xl font-semibold text-ink mb-1.5">
                  Smart Campaign Briefs
                </h3>
                <p className="text-sm text-ink-muted">
                  Clear deliverables, usage rights, and milestone timelines locked in before
                  production begins.
                </p>
              </div>
            </Link>
          </StaggerItem>
        </StaggerGroup>

        {/* Full-Width Backdrop with Escrow Approval Glassmorphic Card */}
        <Reveal scale={0.985} y={24}>
          <div className="w-full min-h-[360px] sm:min-h-0 sm:aspect-[16/9] py-7 px-3.5 sm:p-8 bg-panel rounded-2xl sm:rounded-3xl border border-hairline flex items-center justify-center overflow-hidden relative group">
            <ParallaxFrame offset={24} className="absolute -inset-y-8 inset-x-0">
              <div className="relative w-full h-full">
                <SafeImage
                  src="/images/collabs-hero-studio.jpg"
                  alt="Collabs minimalist studio workspace"
                  fill
                  sizes="(max-width: 640px) 100vw, 1280px"
                  className="object-cover object-center opacity-80 group-hover:scale-[1.03] transition-transform duration-700"
                  fallbackLabel="Collabs Studio"
                />
              </div>
            </ParallaxFrame>
            <div className="absolute inset-0 bg-black/15" aria-hidden="true" />
            <div className="relative z-10 w-full max-w-[440px] sm:max-w-[92%] bg-white/90 sm:bg-white/88 backdrop-blur-2xl border border-white/80 rounded-2xl sm:rounded-[2rem] p-4 sm:p-8 shadow-[0_32px_64px_-20px_rgba(0,0,0,0.24)] sm:shadow-[0_48px_96px_-24px_rgba(0,0,0,0.28)] flex flex-col gap-4 sm:gap-7 transition-transform duration-500 group-hover:-translate-y-1">
              <div className="flex flex-wrap sm:flex-nowrap items-start justify-between gap-1.5 sm:gap-3">
                <div className="min-w-0">
                  <div className="text-[11px] sm:text-xs font-medium text-ink-muted mb-0.5">
                    Collabs Escrow
                  </div>
                  <div className="text-[13px] sm:text-sm font-semibold text-ink">
                    Campaign Milestone Approved
                  </div>
                </div>
                <span className="text-[11px] sm:text-xs font-semibold text-emerald-800 whitespace-nowrap shrink-0">
                  Instant Payout
                </span>
              </div>

              <div className="flex items-end justify-between h-14 sm:h-20 gap-1 sm:gap-1.5" aria-hidden="true">
                {ESCROW_BARS.map((height, idx) => (
                  <div
                    key={idx}
                    style={{ height: `${height}%`, animationDelay: `${idx * 0.12}s` }}
                    className={`w-full rounded-full animate-bar-pulse ${
                      idx >= 4 && idx <= 6
                        ? 'bg-gradient-to-t from-[#df9f9a]/55 to-[#df9f9a]'
                        : 'bg-gradient-to-t from-[#b7c4a2]/45 to-[#8ea175]'
                    }`}
                  />
                ))}
              </div>

              <div className="grid grid-cols-3 gap-2 sm:gap-4 py-0.5 sm:py-1">
                <div className="min-w-0">
                  <div className="text-[10px] sm:text-[11px] text-ink-muted font-medium truncate">
                    Payout Speed
                  </div>
                  <div className="text-[15px] sm:text-xl font-tabular font-bold text-ink mt-0.5 whitespace-nowrap">
                    &lt; 2 <span className="text-[10px] sm:text-xs font-medium text-ink-muted">min</span>
                  </div>
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] sm:text-[11px] text-ink-muted font-medium truncate">
                    Approval
                  </div>
                  <div className="text-[15px] sm:text-xl font-tabular font-bold text-ink mt-0.5 whitespace-nowrap">
                    98.4<span className="text-[10px] sm:text-xs font-medium text-ink-muted">%</span>
                  </div>
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] sm:text-[11px] text-ink-muted font-medium truncate">
                    Avg. ROAS
                  </div>
                  <div className="text-[15px] sm:text-xl font-tabular font-bold text-ink mt-0.5 whitespace-nowrap">
                    4.6<span className="text-[10px] sm:text-xs font-medium text-ink-muted">×</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2.5 sm:gap-3 border-t border-black/10 pt-4 sm:pt-5">
                <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 bg-ink text-white rounded-full flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-ink truncate">
                      Solstice Spring Launch
                    </div>
                    <div className="text-[11px] text-ink-muted truncate">3 Reels · 2 Stories</div>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-xs font-tabular font-bold text-ink">$4,200.00</div>
                  <div className="text-[10px] font-semibold text-emerald-700 whitespace-nowrap">
                    Released to Creator
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* FOR CREATORS MODULE */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 mb-20 sm:mb-28" id="for-creators">
        <Reveal y={12} className="flex items-center gap-4 mb-8">
          <span className="text-label-sm font-semibold tracking-[0.08em] text-text-primary">For Creators</span>
          <div className="h-px bg-border flex-grow" />
        </Reveal>

        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 mb-10">
          <div className="lg:col-span-5">
            <h2 className="font-display text-headline-sm md:text-headline-lg font-bold tracking-[-0.02em] text-text-primary headline-balance">
              Land better brand deals, get paid without chasing
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 flex items-end">
            <p className="text-body-sm md:text-body-md text-text-secondary leading-[1.6]">
              Pitch brands directly, manage every deliverable in one workspace, and receive
              guaranteed escrow payouts the moment your content goes live.
            </p>
          </div>
        </Reveal>

        <StaggerGroup stagger={0.09} className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <StaggerItem>
            <div className="bg-card rounded-2xl p-6 sm:p-7 border border-hairline min-h-[290px] flex flex-col justify-between card-hover-lift">
              <div className="flex justify-between items-start">
                <ReceiptText className="w-5 h-5 text-ink-muted" />
                <span className="text-xs font-tabular font-semibold text-ink">Total: $2,800</span>
              </div>
              <div className="my-auto py-4 flex flex-wrap gap-2">
                <span className="bg-panel border border-hairline px-3 py-1.5 rounded-xl text-xs font-medium text-ink transition-transform hover:-translate-y-0.5">
                  1× Reel · $1,800
                </span>
                <span className="bg-panel border border-hairline px-3 py-1.5 rounded-xl text-xs font-medium text-ink transition-transform hover:-translate-y-0.5">
                  Whitelisting · +$600
                </span>
                <span className="bg-panel border border-hairline px-3 py-1.5 rounded-xl text-xs font-medium text-ink-muted transition-transform hover:-translate-y-0.5">
                  Raw Files · +$400
                </span>
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-ink mb-1.5">
                  Automated Rate &amp; Brief Builder
                </h3>
                <p className="text-sm text-ink-muted">
                  Set your deliverables, exclusivity, and whitelisting terms upfront with zero awkward
                  back-and-forth.
                </p>
              </div>
            </div>
          </StaggerItem>

          <StaggerItem>
            <div className="bg-card rounded-2xl p-6 sm:p-7 border border-hairline min-h-[290px] flex flex-col justify-between card-hover-lift">
              <div className="flex justify-between items-start">
                <Wallet className="w-5 h-5 text-ink-muted" />
                <span className="text-xs font-semibold text-emerald-700">0% Late Invoices</span>
              </div>
              <div className="my-auto py-4">
                <div className="bg-panel border border-hairline rounded-xl p-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs font-medium text-ink shrink-0">
                    <Check className="w-4 h-4 text-emerald-700" />
                    <span>Draft Approved</span>
                  </div>
                  <div className="h-px flex-grow bg-emerald-500/40" />
                  <div className="text-xs font-tabular font-semibold text-emerald-700 shrink-0">
                    $2,800 Paid
                  </div>
                </div>
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-ink mb-1.5">
                  Guaranteed Escrow Payouts
                </h3>
                <p className="text-sm text-ink-muted">
                  Brands fund milestones before you film. Funds release directly to your bank or card
                  in minutes.
                </p>
              </div>
            </div>
          </StaggerItem>
        </StaggerGroup>

        <StaggerGroup stagger={0.06} className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          <StaggerItem>
            <Link
              href="/media-kit-builder"
              className="bg-panel rounded-xl p-5 border border-hairline flex flex-col gap-3 items-start hover:bg-surface-variant/60 card-hover-lift group"
            >
              <IdCard className="w-5 h-5 text-ink transition-transform duration-300 group-hover:scale-110" />
              <span className="font-medium text-sm text-ink">Media Kits</span>
            </Link>
          </StaggerItem>
          <StaggerItem>
            <Link
              href="/collab-flow"
              className="bg-panel rounded-xl p-5 border border-hairline flex flex-col gap-3 items-start hover:bg-surface-variant/60 card-hover-lift group"
            >
              <FileText className="w-5 h-5 text-ink transition-transform duration-300 group-hover:scale-110" />
              <span className="font-medium text-sm text-ink">Active Collab Flow</span>
            </Link>
          </StaggerItem>
          <StaggerItem>
            <Link
              href="/for-creators"
              className="bg-panel rounded-xl p-5 border border-hairline flex flex-col gap-3 items-start hover:bg-surface-variant/60 card-hover-lift group"
            >
              <Scale className="w-5 h-5 text-ink transition-transform duration-300 group-hover:scale-110" />
              <span className="font-medium text-sm text-ink">Usage Rights</span>
            </Link>
          </StaggerItem>
          <StaggerItem>
            <Link
              href="/payouts"
              className="bg-panel rounded-xl p-5 border border-hairline flex flex-col gap-3 items-start hover:bg-surface-variant/60 card-hover-lift group"
            >
              <ReceiptText className="w-5 h-5 text-ink transition-transform duration-300 group-hover:scale-110" />
              <span className="font-medium text-sm text-ink">Tax &amp; 1099s</span>
            </Link>
          </StaggerItem>
        </StaggerGroup>
      </section>

      {/* FOR BRANDS MODULE */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 mb-20 sm:mb-28" id="for-brands">
        <Reveal y={12} className="flex items-center gap-4 mb-8">
          <span className="text-label-sm font-semibold tracking-[0.08em] text-text-primary">For Brands</span>
          <div className="h-px bg-border flex-grow" />
        </Reveal>

        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 mb-10">
          <div className="lg:col-span-6">
            <h2 className="font-display text-headline-sm md:text-[44px] font-medium tracking-[-0.02em] leading-[1.09] text-text-primary headline-balance">
              Discover vetted creators and scale what converts
            </h2>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 flex items-end">
            <p className="text-body-sm md:text-body-md text-text-secondary leading-[1.6]">
              Filter by audience authenticity, past conversion data, and niche—then launch briefs,
              approve drafts, and track revenue in real time.
            </p>
          </div>
        </Reveal>

        <StaggerGroup stagger={0.1} className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {/* Direct Brief & Negotiation */}
          <StaggerItem>
            <div className="bg-card rounded-2xl sm:rounded-3xl p-5 sm:p-8 border border-hairline min-h-0 md:min-h-[420px] flex flex-col justify-between gap-5 sm:gap-10 relative overflow-hidden card-hover-lift">
              <div className="text-xs font-semibold text-ink-muted md:mb-auto z-10">
                Direct Brief &amp; Negotiation
              </div>
              <StaggerGroup
                stagger={0.12}
                className="z-10 bg-panel/90 p-3.5 sm:p-6 rounded-2xl border border-hairline flex flex-col gap-3 sm:gap-4"
              >
                <StaggerItem y={10}>
                  <div className="flex gap-2.5 sm:gap-3 items-start sm:items-center">
                    <div className="w-8 h-8 sm:w-9 sm:h-9 bg-ink text-white rounded-full flex items-center justify-center shrink-0">
                      <Store className="w-4 h-4" />
                    </div>
                    <div className="bg-card border border-hairline px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-2xl rounded-tl-sm text-[13px] sm:text-sm leading-snug text-ink">
                      Hi Maya! We&apos;d love 2 TikToks for our spring skincare launch.
                    </div>
                  </div>
                </StaggerItem>
                <StaggerItem y={10}>
                  <div className="flex gap-2.5 sm:gap-3 items-start sm:items-center flex-row-reverse">
                    <div className="w-8 h-8 sm:w-9 sm:h-9 bg-surface-variant text-ink rounded-full flex items-center justify-center shrink-0">
                      <User className="w-4 h-4" />
                    </div>
                    <div className="bg-ink text-white px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-2xl rounded-tr-sm text-[13px] sm:text-sm leading-snug">
                      Love the line—rate is $2,800 with 30-day whitelisting included.
                    </div>
                  </div>
                </StaggerItem>
              </StaggerGroup>
            </div>
          </StaggerItem>

          {/* Campaign Attribution */}
          <StaggerItem>
            <div className="bg-card rounded-3xl p-7 sm:p-8 border border-hairline min-h-[420px] flex flex-col justify-between relative overflow-hidden group card-hover-lift">
              <div className="text-xs font-semibold text-ink-muted z-10">Campaign Attribution</div>

              <div className="flex items-end gap-3 h-40 w-full px-2 sm:px-6 mt-10 mb-6">
                <div className="w-full bg-surface-variant rounded-t-md h-[32%] group-hover:h-[40%] transition-all duration-500 ease-out" />
                <div className="w-full bg-surface-variant rounded-t-md h-[52%] group-hover:h-[62%] transition-all duration-500 ease-out delay-[40ms]" />
                <div className="w-full bg-ink/20 rounded-t-md h-[82%] group-hover:h-[92%] transition-all duration-500 ease-out delay-[80ms] relative">
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-ink text-white text-[10px] font-tabular font-bold px-2.5 py-1 rounded-full whitespace-nowrap transition-transform duration-300 group-hover:-translate-y-0.5">
                    +312% ROAS
                  </span>
                </div>
                <div className="w-full bg-surface-variant rounded-t-md h-[62%] group-hover:h-[70%] transition-all duration-500 ease-out delay-[120ms]" />
                <div className="w-full bg-surface-variant rounded-t-md h-[42%] group-hover:h-[50%] transition-all duration-500 ease-out delay-[160ms]" />
              </div>

              <div className="z-10 bg-panel/90 p-5 sm:p-6 rounded-2xl border border-hairline">
                <h3 className="font-display text-xl font-semibold text-ink mb-1.5">
                  Live ROI &amp; Reach
                </h3>
                <p className="text-sm text-ink-muted">
                  Track UTM clicks, promo code redemptions, and creator-level ROAS across TikTok,
                  Instagram, and YouTube.
                </p>
              </div>
            </div>
          </StaggerItem>
        </StaggerGroup>
      </section>

      {/* SIGN OFF */}
      <Reveal className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center flex flex-col items-center">
        <h2 className="font-display text-headline-sm md:text-[44px] font-medium tracking-[-0.02em] leading-[1.09] text-text-primary max-w-2xl headline-balance mb-8">
          The creator economy, built for both sides
        </h2>
        <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-4">
          <MagneticButton strength={0.18}>
            <Link
              href="/start-as-creator"
              className="inline-flex items-center justify-center bg-rose-accent text-white px-6 h-11 rounded-full text-body-sm font-medium hover:bg-rose-hover hover:shadow-[0_10px_24px_-10px_rgba(223,159,154,0.9)] btn-press whitespace-nowrap"
            >
              Start as a creator
            </Link>
          </MagneticButton>
          <Link
            href="/hire-creators"
            className="inline-flex items-center justify-center bg-border text-ink px-6 h-11 rounded-full text-body-sm font-medium hover:bg-[#dad5cf] btn-press whitespace-nowrap"
          >
            Book a brand demo
          </Link>
        </div>
      </Reveal>
    </div>
  );
}
