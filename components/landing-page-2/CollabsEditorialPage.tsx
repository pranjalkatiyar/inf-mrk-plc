'use client';

/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileCheck2,
  Layers,
  Lock,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  Wallet,
} from 'lucide-react';
import { Footer } from '@/components/Footer';
import { useCollabs } from '@/components/CollabsProvider';

type NicheFilter = 'All' | 'Skincare' | 'Tech' | 'Lifestyle' | 'Fitness';

interface CreatorItem {
  id: string;
  name: string;
  handle: string;
  niche: Exclude<NicheFilter, 'All'>;
  engagement: string;
  reach: string;
  rate: string;
  image: string;
  highlight?: string;
}

const CREATORS: CreatorItem[] = [
  {
    id: 'aria',
    name: 'Aria Patel',
    handle: '@ariapatel.co',
    niche: 'Skincare',
    engagement: '6.8%',
    reach: '895K',
    rate: 'From $2,400',
    image: '/images/creator-aria-patel.jpg',
    highlight: 'Top rated',
  },
  {
    id: 'maya',
    name: 'Maya Lin',
    handle: '@mayalin',
    niche: 'Skincare',
    engagement: '6.2%',
    reach: '420K',
    rate: 'From $1,800',
    image: '/images/creator-maya-lin.jpg',
  },
  {
    id: 'devon',
    name: 'Devon Brooks',
    handle: '@devon.studios',
    niche: 'Tech',
    engagement: '5.5%',
    reach: '210K',
    rate: 'From $2,100',
    image: '/images/creator-devon-brooks.jpg',
    highlight: '5.4× ROAS',
  },
  {
    id: 'chloe',
    name: 'Chloe Park',
    handle: '@chloepark.ugc',
    niche: 'Lifestyle',
    engagement: '7.1%',
    reach: '310K',
    rate: 'From $1,250',
    image: '/images/creator-chloe-park.jpg',
  },
  {
    id: 'marcus',
    name: 'Marcus Vance',
    handle: '@marcusvance',
    niche: 'Fitness',
    engagement: '5.9%',
    reach: '540K',
    rate: 'From $2,200',
    image: '/images/creator-marcus-vance.jpg',
  },
  {
    id: 'tomas',
    name: 'Tomas Rivera',
    handle: '@tomas.frames',
    niche: 'Lifestyle',
    engagement: '5.4%',
    reach: '275K',
    rate: 'From $1,500',
    image: '/images/creator-tomas-rivera.jpg',
  },
];

const WORKFLOW_STEPS = [
  {
    id: 'brief',
    num: '01',
    title: 'Publish a structured brief',
    summary:
      'Set deliverables, creative direction, usage rights, and timelines in one clean template — zero messy PDF attachments.',
    meta: 'Avg. setup: 4 minutes',
    image: '/images/collabs-hero-studio.jpg',
    badge: 'Brief live',
    detailTitle: 'Autumn Botanical Serum Launch',
    detailRows: [
      { label: 'Deliverables', value: '2× Vertical Reels · 3× Stills' },
      { label: 'Usage rights', value: '90-day paid social license' },
      { label: 'Budget per creator', value: '$2,400 · Pre-funded' },
    ],
  },
  {
    id: 'escrow',
    num: '02',
    title: 'Lock milestone escrow',
    summary:
      'Brands fund the campaign upfront into protected escrow. Creators see verified capital before shooting a single frame.',
    meta: '0% creator payout fee',
    image: '/images/collabs-l2-product-flatlay.jpg',
    badge: 'Escrow protected',
    detailTitle: 'Milestone Funding Breakdown',
    detailRows: [
      { label: 'Milestone 1 · Draft cut', value: '$1,200 · Locked' },
      { label: 'Milestone 2 · Final publish', value: '$1,200 · Locked' },
      { label: 'Dispute window', value: '72-hour fair mediation' },
    ],
  },
  {
    id: 'match',
    num: '03',
    title: 'Match verified talent',
    summary:
      'Review live audience demographics, authentic engagement scores, and transparent rate cards side by side.',
    meta: '100% identity vetted',
    image: '/images/collabs-l2-director.jpg',
    badge: '3 shortlisted',
    detailTitle: 'Matched Creator Shortlist',
    detailRows: [
      { label: 'Aria Patel · Skincare', value: '6.8% Eng · 98% fit' },
      { label: 'Maya Lin · Wellness', value: '6.2% Eng · 95% fit' },
      { label: 'Chloe Park · UGC', value: '7.1% Eng · 92% fit' },
    ],
  },
  {
    id: 'payout',
    num: '04',
    title: 'Approve & release instantly',
    summary:
      'Sign off on final deliverables inside one thread and trigger instant bank transfers in under two minutes.',
    meta: 'Settled in < 2 min',
    image: '/images/collabs-campaign-set.jpg',
    badge: 'Paid out',
    detailTitle: 'Transfer Receipt · #ESC-8841',
    detailRows: [
      { label: 'Recipient', value: 'Aria Patel (Stripe Connect)' },
      { label: 'Released amount', value: '+$2,400.00' },
      { label: 'Settlement speed', value: '1m 38s after approval' },
    ],
  },
] as const;

const FORMAT_TILES = [
  {
    label: 'Reels & Shorts',
    caption: 'Vertical 9:16 hooks built for retention',
    image: '/images/creator-chloe-park.jpg',
    span: 'md:col-span-4 md:row-span-2 min-h-[340px]',
    pos: 'object-[center_15%]',
  },
  {
    label: 'Campaign Launches',
    caption: 'Multi-creator studio shoots & editorial cuts',
    image: '/images/collabs-l2-campaign-wide.jpg',
    span: 'md:col-span-8 min-h-[220px]',
    pos: 'object-center',
  },
  {
    label: 'PDP Product Stills',
    caption: 'Clean flatlays ready for storefronts',
    image: '/images/collabs-l2-product-flatlay.jpg',
    span: 'md:col-span-4 min-h-[210px]',
    pos: 'object-center',
  },
  {
    label: 'Seeding & Unboxing',
    caption: 'First-impression stories & mailer drops',
    image: '/images/collabs-l2-waitlist.jpg',
    span: 'md:col-span-4 min-h-[210px]',
    pos: 'object-center',
  },
  {
    label: 'Paid Meta Creative',
    caption: 'Whitelisted ad variants with clean rights',
    image: '/images/collabs-campaign-set.jpg',
    span: 'md:col-span-5 min-h-[220px]',
    pos: 'object-center',
  },
  {
    label: 'Editorial Lifestyle',
    caption: 'Authentic everyday product integration',
    image: '/images/creator-tomas-rivera.jpg',
    span: 'md:col-span-7 min-h-[220px]',
    pos: 'object-[center_18%]',
  },
] as const;

export function CollabsEditorialPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [niche, setNiche] = useState<NicheFilter>('All');
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [creatorCount, setCreatorCount] = useState(4);
  const [deliverablesPerCreator, setDeliverablesPerCreator] = useState(3);
  const [scrolled, setScrolled] = useState(false);

  // Early access form state
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [roleType, setRoleType] = useState<'brand' | 'creator' | 'agency'>('brand');
  const [formError, setFormError] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const { joinedProfile } = useCollabs();

  const filteredCreators = useMemo(
    () => (niche === 'All' ? CREATORS : CREATORS.filter((c) => c.niche === niche)),
    [niche]
  );

  const totalAssets = creatorCount * deliverablesPerCreator;
  const estBudget = creatorCount * (1100 + deliverablesPerCreator * 350);
  const estReach = Math.round(creatorCount * 165);
  const activeStep = WORKFLOW_STEPS[activeStepIndex];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    gsap.registerPlugin(ScrollTrigger);

    let lenis: Lenis | null = null;
    const onTick = (time: number) => lenis?.raf(time * 1000);

    if (!reduce) {
      lenis = new Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(onTick);
      gsap.ticker.lagSmoothing(0);
    }

    const scrollLinks = Array.from(root.querySelectorAll<HTMLAnchorElement>('a[data-jump]'));
    const onJump = (e: Event) => {
      const a = e.currentTarget as HTMLAnchorElement;
      const href = a.getAttribute('href');
      if (!href || !href.startsWith('#')) return;
      const target = href === '#top' ? null : root.querySelector(href);
      e.preventDefault();
      if (lenis) {
        lenis.scrollTo(href === '#top' ? 0 : (target as HTMLElement), {
          offset: href === '#top' ? 0 : -68,
          duration: 1.15,
        });
      } else if (href === '#top') {
        window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
      } else {
        target?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
      }
    };
    scrollLinks.forEach((a) => a.addEventListener('click', onJump));

    const ctx = reduce
      ? null
      : gsap.context(() => {
          gsap.from('.ed-hero-stagger', {
            y: 26,
            opacity: 0,
            duration: 0.9,
            stagger: 0.08,
            ease: 'power3.out',
          });

          gsap.to('.ed-hero-photo', {
            yPercent: 7,
            ease: 'none',
            scrollTrigger: {
              trigger: '.ed-hero-frame',
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });

          gsap.utils.toArray<HTMLElement>('.ed-reveal').forEach((el) => {
            gsap.from(el, {
              y: 28,
              opacity: 0,
              duration: 0.85,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 86%',
                once: true,
              },
            });
          });
        }, root);

    return () => {
      scrollLinks.forEach((a) => a.removeEventListener('click', onJump));
      ctx?.revert();
      if (lenis) {
        gsap.ticker.remove(onTick);
        lenis.destroy();
      }
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormError('Please enter a valid work email address.');
      return;
    }
    if (!company.trim()) {
      setFormError('Please enter your brand, creator, or agency name.');
      return;
    }
    setFormError('');
    setFormSubmitted(true);
  };

  return (
    <div ref={rootRef} className="min-h-screen bg-canvas text-ink overflow-x-clip">
      {/* Minimal Sticky Navigation */}
      {!joinedProfile && (
        <header
          id="top"
          className={`sticky top-0 z-50 h-[56px] backdrop-blur-[20px] border-b transition-colors duration-300 ${
            scrolled
              ? 'bg-white/92 border-black/[0.06]'
              : 'bg-white/82 border-transparent'
          }`}
        >
          <div className="max-w-[1440px] mx-auto px-[clamp(20px,5.56vw,80px)] h-full flex items-center justify-between gap-6 relative">
            <Link
              href="/"
              className="font-display text-[24px] leading-[28px] font-medium tracking-[-0.02em] text-ink whitespace-nowrap shrink-0 flex items-baseline"
            >
              <span>collabs</span>
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-rose-accent ml-0.5" aria-hidden="true" />
            </Link>

            <nav
              aria-label="Section navigation"
              className="hidden md:flex items-center gap-7 lg:absolute lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 text-[14px]"
            >
              <a href="#creators" data-jump className="text-ink-muted hover:text-ink nav-link-underline">
                Creators
              </a>
              <a href="#workflow" data-jump className="text-ink-muted hover:text-ink nav-link-underline">
                Escrow flow
              </a>
              <a href="#calculator" data-jump className="text-ink-muted hover:text-ink nav-link-underline">
                Estimator
              </a>
              <a href="#formats" data-jump className="text-ink-muted hover:text-ink nav-link-underline">
                Formats
              </a>
            </nav>

            <div className="flex items-center gap-3 shrink-0">
              <Link
                href="/auth?mode=login"
                className="hidden sm:inline-flex items-center justify-center px-3 py-1.5 text-[14px] font-medium text-ink-muted hover:text-ink transition-colors"
              >
                Sign in
              </Link>
              <Link
                href="/auth?mode=register"
                className="inline-flex items-center justify-center h-9 px-5 rounded-full bg-ink text-white text-[14px] font-medium hover:bg-[#2c2c2e] btn-press whitespace-nowrap"
              >
                Start a brief
              </Link>
            </div>
          </div>
        </header>
      )}

      <main>
        {/* 1. Asymmetric Editorial Split Hero */}
        <section className="ed-hero-frame bg-canvas pt-10 pb-16 sm:pt-14 sm:pb-24">
          <div className="max-w-[1440px] mx-auto px-[clamp(20px,5.56vw,80px)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-between gap-10 py-2 lg:py-6">
                <div className="space-y-6">
                  <div className="ed-hero-stagger inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-border text-[12px] font-medium uppercase tracking-[0.04em] text-ink-muted">
                    <ShieldCheck className="w-3.5 h-3.5 text-success" />
                    <span>Escrow-backed creator marketplace</span>
                  </div>

                  <h1 className="ed-hero-stagger font-display text-[clamp(38px,4.5vw,64px)] leading-[1.05] font-medium tracking-[-0.025em] text-ink headline-balance">
                    Creator partnerships built on clarity, not guesswork.
                  </h1>

                  <p className="ed-hero-stagger text-[16px] sm:text-[18px] leading-[1.5] text-ink-muted max-w-xl">
                    Discover identity-verified creators, lock deliverables and usage rights inside a single brief, and release milestone payouts in under two minutes.
                  </p>

                  <div className="ed-hero-stagger flex flex-wrap items-center gap-3 pt-2">
                    <Link
                      href="/auth?mode=register"
                      className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-rose-accent text-white text-[14px] font-medium hover:bg-rose-hover hover:shadow-[0_10px_24px_-10px_rgba(223,159,154,0.9)] btn-press"
                    >
                      <span>Launch your first brief</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      href="/marketplace"
                      className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-border text-ink text-[14px] font-medium hover:bg-[#dad5cf] btn-press"
                    >
                      <span>Browse creators</span>
                    </Link>
                  </div>
                </div>

                {/* Grounded proof strip */}
                <div className="ed-hero-stagger grid grid-cols-3 gap-4 pt-6 border-t border-border">
                  <div>
                    <div className="font-display text-[26px] sm:text-[32px] font-medium tracking-[-0.02em] text-ink font-tabular">
                      &lt; 2m
                    </div>
                    <p className="text-[12px] uppercase tracking-[0.02em] text-text-muted mt-0.5">
                      Payout release
                    </p>
                  </div>
                  <div>
                    <div className="font-display text-[26px] sm:text-[32px] font-medium tracking-[-0.02em] text-ink font-tabular">
                      0%
                    </div>
                    <p className="text-[12px] uppercase tracking-[0.02em] text-text-muted mt-0.5">
                      Creator fee
                    </p>
                  </div>
                  <div>
                    <div className="font-display text-[26px] sm:text-[32px] font-medium tracking-[-0.02em] text-ink font-tabular">
                      4.9/5
                    </div>
                    <p className="text-[12px] uppercase tracking-[0.02em] text-text-muted mt-0.5">
                      Brand rating
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 relative min-h-[380px] sm:min-h-[480px] lg:min-h-[560px] rounded-[24px] overflow-hidden bg-panel border border-border">
                <img
                  src="/images/collabs-l2-hero.jpg"
                  alt="Creators collaborating on a sunlit brand shoot"
                  fetchPriority="high"
                  className="ed-hero-photo absolute inset-0 w-full h-full object-cover object-[center_20%] scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <div className="ed-hero-stagger absolute left-4 right-4 sm:right-auto sm:left-6 bottom-6 max-w-[340px] rounded-[20px] p-4 l2-glass border border-white/60">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.03em] text-success">
                      <Lock className="w-3.5 h-3.5" />
                      Escrow funded
                    </span>
                    <span className="font-mono text-[11px] text-ink-muted">Brief #402</span>
                  </div>
                  <div className="mt-2 flex items-baseline justify-between gap-4">
                    <div className="text-[15px] font-medium text-ink truncate">
                      Solstice Serum Drop
                    </div>
                    <div className="font-mono text-[15px] font-semibold text-ink shrink-0">
                      $8,400
                    </div>
                  </div>
                  <div className="mt-2.5 h-1.5 w-full rounded-full bg-black/10 overflow-hidden">
                    <div className="h-full w-2/3 rounded-full bg-sage" />
                  </div>
                  <div className="mt-1.5 flex items-center justify-between text-[11px] text-ink-muted">
                    <span>2 of 3 milestones approved</span>
                    <span>Instant transfer</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Original 3-Stage Process Strip */}
        <section className="bg-white border-y border-border-subtle py-12 sm:py-16">
          <div className="max-w-[1440px] mx-auto px-[clamp(20px,5.56vw,80px)]">
            <div className="ed-reveal grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              {[
                {
                  step: '01',
                  icon: ClipboardCheck,
                  title: 'Brief & rate lock',
                  desc: 'Align deliverables, timelines, and paid usage rights upfront inside one shared scope.',
                  tint: 'bg-blush-soft text-ink',
                },
                {
                  step: '02',
                  icon: Lock,
                  title: 'Protected escrow',
                  desc: 'Budgets are verified and held securely before production starts — no unpaid revisions.',
                  tint: 'bg-sage-soft text-ink',
                },
                {
                  step: '03',
                  icon: Wallet,
                  title: 'Instant release',
                  desc: 'Approve finished cuts with one click to send funds straight to connected creator accounts.',
                  tint: 'bg-butter-soft text-ink',
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="flex items-start gap-4 p-5 rounded-[20px] bg-surface-dim border border-border-subtle"
                  >
                    <div
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${item.tint}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[11px] text-text-muted">{item.step}</span>
                        <h2 className="text-[17px] font-medium tracking-[-0.01em] text-ink">
                          {item.title}
                        </h2>
                      </div>
                      <p className="text-[14px] leading-[1.5] text-ink-muted">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. Filterable Verified Creator Roster */}
        <section id="creators" className="bg-canvas py-20 sm:py-28">
          <div className="max-w-[1440px] mx-auto px-[clamp(20px,5.56vw,80px)]">
            <div className="ed-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="space-y-3 max-w-xl">
                <p className="l2-label">Verified Roster</p>
                <h2 className="font-display text-[clamp(32px,3.6vw,52px)] leading-[1.07] font-medium tracking-[-0.02em] text-ink">
                  Real creators with verified metrics.
                </h2>
              </div>

              <div
                role="group"
                aria-label="Filter creators by niche"
                className="flex flex-wrap items-center gap-2"
              >
                {(['All', 'Skincare', 'Tech', 'Lifestyle', 'Fitness'] as const).map((cat) => {
                  const active = niche === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setNiche(cat)}
                      className={`h-9 px-4 rounded-full text-[13px] font-medium transition-colors cursor-pointer ${
                        active
                          ? 'bg-ink text-white'
                          : 'bg-white border border-border text-ink-muted hover:text-ink'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCreators.map((creator) => (
                <article
                  key={creator.id}
                  className="bg-white border border-border rounded-[24px] overflow-hidden flex flex-col card-hover-lift group"
                >
                  <div className="relative aspect-[4/3] bg-panel overflow-hidden">
                    <img
                      src={creator.image}
                      alt={`${creator.name}, verified ${creator.niche.toLowerCase()} creator`}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover object-[center_16%] transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    {creator.highlight && (
                      <span className="absolute top-4 left-4 px-3 py-1 rounded-full l2-glass text-[11px] font-medium uppercase tracking-[0.02em] text-ink">
                        {creator.highlight}
                      </span>
                    )}
                    <span className="absolute bottom-4 right-4 px-3 py-1 rounded-full bg-white/90 text-[12px] font-medium text-ink">
                      {creator.niche}
                    </span>
                  </div>

                  <div className="p-5 flex flex-col gap-4 flex-1 justify-between">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <h3 className="text-[18px] font-medium tracking-[-0.01em] text-ink truncate">
                            {creator.name}
                          </h3>
                          <BadgeCheck className="w-4 h-4 text-success shrink-0" />
                        </div>
                        <p className="text-[13px] text-text-muted truncate">{creator.handle}</p>
                      </div>
                      <span className="font-mono text-[13px] font-medium text-ink shrink-0">
                        {creator.rate}
                      </span>
                    </div>

                    <div className="pt-3.5 border-t border-border-subtle flex items-center justify-between text-[13px]">
                      <div className="flex items-center gap-4">
                        <span className="text-ink-muted">
                          <strong className="font-medium text-ink font-tabular">
                            {creator.reach}
                          </strong>{' '}
                          reach
                        </span>
                        <span className="text-ink-muted">
                          <strong className="font-medium text-ink font-tabular">
                            {creator.engagement}
                          </strong>{' '}
                          eng
                        </span>
                      </div>
                      <Link
                        href="/marketplace"
                        className="inline-flex items-center gap-1 text-ink font-medium hover:text-rose-hover transition-colors"
                      >
                        <span>View kit</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Interactive Escrow Workflow Studio */}
        <section id="workflow" className="bg-white border-y border-border-subtle py-20 sm:py-28">
          <div className="max-w-[1440px] mx-auto px-[clamp(20px,5.56vw,80px)]">
            <div className="ed-reveal max-w-2xl space-y-3 mb-12">
              <p className="l2-label">How Escrow Flow Works</p>
              <h2 className="font-display text-[clamp(32px,3.6vw,52px)] leading-[1.07] font-medium tracking-[-0.02em] text-ink">
                Every brief, revision, and payout in one calm thread.
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left step selector */}
              <div className="lg:col-span-5 flex flex-col gap-3">
                {WORKFLOW_STEPS.map((step, idx) => {
                  const isActive = idx === activeStepIndex;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => setActiveStepIndex(idx)}
                      className={`text-left p-5 rounded-[20px] border transition-all cursor-pointer ${
                        isActive
                          ? 'bg-surface-dim border-rose-accent shadow-[0_8px_24px_rgba(40,20,10,0.06)]'
                          : 'bg-white border-border-subtle hover:border-border'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3 mb-1.5">
                        <span className="font-mono text-[11px] uppercase tracking-[0.04em] text-text-muted">
                          Step {step.num}
                        </span>
                        <span className="text-[11px] font-medium text-ink-muted">
                          {step.meta}
                        </span>
                      </div>
                      <h3 className="text-[19px] font-medium tracking-[-0.015em] text-ink">
                        {step.title}
                      </h3>
                      <p className="text-[14px] leading-[1.5] text-ink-muted mt-1.5">
                        {step.summary}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Right live stage preview */}
              <div className="lg:col-span-7 bg-surface-dim border border-border rounded-[24px] p-5 sm:p-7 flex flex-col gap-6">
                <div className="relative aspect-[16/10] rounded-[18px] overflow-hidden bg-panel">
                  <img
                    src={activeStep.image}
                    alt={activeStep.title}
                    className="absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500"
                  />
                  <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full l2-glass text-[12px] font-medium text-ink">
                    <CheckCircle2 className="w-3.5 h-3.5 text-success" />
                    {activeStep.badge}
                  </span>
                </div>

                <div className="bg-white rounded-[18px] border border-border-subtle p-5 space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <h4 className="text-[16px] font-medium text-ink">
                      {activeStep.detailTitle}
                    </h4>
                    <span className="font-mono text-[11px] uppercase text-text-muted">
                      Live preview
                    </span>
                  </div>
                  <div className="divide-y divide-border-subtle">
                    {activeStep.detailRows.map((row) => (
                      <div
                        key={row.label}
                        className="py-2.5 flex items-center justify-between gap-4 text-[14px]"
                      >
                        <span className="text-ink-muted">{row.label}</span>
                        <span className="font-medium text-ink font-tabular text-right">
                          {row.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Original Interactive Campaign Scope Estimator */}
        <section id="calculator" className="bg-canvas py-20 sm:py-28">
          <div className="max-w-[1440px] mx-auto px-[clamp(20px,5.56vw,80px)]">
            <div className="ed-reveal rounded-[28px] bg-white border border-border p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-6">
                <div className="space-y-3">
                  <p className="l2-label">Campaign Scope Estimator</p>
                  <h2 className="font-display text-[clamp(30px,3.2vw,44px)] leading-[1.09] font-medium tracking-[-0.02em] text-ink">
                    Plan deliverables and escrow before you launch.
                  </h2>
                  <p className="text-[15px] leading-[1.55] text-ink-muted">
                    Adjust your roster size and deliverable count to estimate total licensed content and upfront escrow protection.
                  </p>
                </div>

                <div className="space-y-5 pt-2">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-[14px]">
                      <label htmlFor="creator-slider" className="font-medium text-ink flex items-center gap-2">
                        <Users className="w-4 h-4 text-ink-muted" />
                        Verified creators
                      </label>
                      <span className="font-mono font-medium text-ink">{creatorCount}</span>
                    </div>
                    <input
                      id="creator-slider"
                      type="range"
                      min={1}
                      max={12}
                      value={creatorCount}
                      onChange={(e) => setCreatorCount(Number(e.target.value))}
                      className="w-full accent-[#df9f9a] cursor-pointer"
                    />
                  </div>

                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-[14px]">
                      <label htmlFor="deliverable-slider" className="font-medium text-ink flex items-center gap-2">
                        <Layers className="w-4 h-4 text-ink-muted" />
                        Deliverables per creator
                      </label>
                      <span className="font-mono font-medium text-ink">
                        {deliverablesPerCreator}
                      </span>
                    </div>
                    <input
                      id="deliverable-slider"
                      type="range"
                      min={1}
                      max={6}
                      value={deliverablesPerCreator}
                      onChange={(e) => setDeliverablesPerCreator(Number(e.target.value))}
                      className="w-full accent-[#df9f9a] cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-[20px] bg-blush-soft border border-[#e9b9b1]/40 p-6 flex flex-col justify-between gap-4">
                  <Sparkles className="w-5 h-5 text-ink" />
                  <div>
                    <div className="font-display text-[44px] leading-none font-medium tracking-[-0.03em] text-ink font-tabular">
                      {totalAssets}
                    </div>
                    <p className="text-[13px] text-ink-muted mt-1.5">
                      Licensed campaign assets delivered
                    </p>
                  </div>
                </div>

                <div className="rounded-[20px] bg-sage-soft border border-sage/50 p-6 flex flex-col justify-between gap-4">
                  <Lock className="w-5 h-5 text-ink" />
                  <div>
                    <div className="font-display text-[40px] leading-none font-medium tracking-[-0.03em] text-ink font-tabular">
                      ${estBudget.toLocaleString()}
                    </div>
                    <p className="text-[13px] text-ink-muted mt-1.5">
                      Estimated escrow allocation
                    </p>
                  </div>
                </div>

                <div className="rounded-[20px] bg-butter-soft border border-butter/80 p-6 flex flex-col justify-between gap-4">
                  <TrendingUp className="w-5 h-5 text-ink" />
                  <div>
                    <div className="font-display text-[36px] leading-none font-medium tracking-[-0.03em] text-ink font-tabular">
                      {estReach}K+
                    </div>
                    <p className="text-[13px] text-ink-muted mt-1.5">
                      Projected organic impressions
                    </p>
                  </div>
                </div>

                <div className="rounded-[20px] bg-[#0a0a0a] text-white p-6 flex flex-col justify-between gap-4">
                  <Clock className="w-5 h-5 text-rose-accent" />
                  <div>
                    <div className="font-display text-[36px] leading-none font-medium tracking-[-0.03em] font-tabular">
                      90 days
                    </div>
                    <p className="text-[13px] text-[#d2d2d7] mt-1.5">
                      Standard paid social usage rights
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Dual-Sided Promise Band */}
        <section className="bg-white border-y border-border-subtle py-20 sm:py-28">
          <div className="max-w-[1440px] mx-auto px-[clamp(20px,5.56vw,80px)]">
            <div className="ed-reveal grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-4 rounded-[24px] bg-surface-dim border border-border p-7 sm:p-8 flex flex-col justify-between gap-8">
                <div className="space-y-4">
                  <p className="l2-label">For Creators</p>
                  <h3 className="font-display text-[28px] leading-[1.12] font-medium tracking-[-0.02em] text-ink">
                    Get booked by vetted brands and paid on time.
                  </h3>
                  <ul className="space-y-2.5 text-[14px] text-ink-muted pt-2">
                    {[
                      'Verified media kits with live metrics',
                      'Zero platform fees on creator payouts',
                      'Capital locked in escrow before filming',
                      'Clear scope and revision boundaries',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-success shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href="/start-as-creator"
                  className="inline-flex items-center gap-2 self-start h-10 px-5 rounded-full bg-white border border-border text-[14px] font-medium text-ink hover:border-ink btn-press"
                >
                  <span>Start as creator</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="lg:col-span-4 relative min-h-[340px] rounded-[24px] overflow-hidden bg-panel border border-border">
                <img
                  src="/images/collabs-l2-annotated.jpg"
                  alt="Verified creator holding a skincare bottle during a Collabs campaign"
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />
                <div className="absolute bottom-4 left-4 right-4 rounded-[16px] p-3.5 l2-glass border border-white/60 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-[13px] font-medium text-ink">Identity &amp; metrics verified</div>
                    <div className="text-[11px] text-ink-muted">Audited before brief approval</div>
                  </div>
                  <FileCheck2 className="w-5 h-5 text-success shrink-0" />
                </div>
              </div>

              <div className="lg:col-span-4 rounded-[24px] bg-[#0a0a0a] text-white p-7 sm:p-8 flex flex-col justify-between gap-8">
                <div className="space-y-4">
                  <p className="text-[12px] leading-[16px] font-medium uppercase tracking-[0.02em] text-[#86868b]">
                    For Brands
                  </p>
                  <h3 className="font-display text-[28px] leading-[1.12] font-medium tracking-[-0.02em]">
                    Scale authentic creator output without agency drag.
                  </h3>
                  <ul className="space-y-2.5 text-[14px] text-[#d2d2d7] pt-2">
                    {[
                      'Transparent deliverable pricing upfront',
                      'Automated contracts & usage licenses',
                      'Real-time campaign attribution ledger',
                      '72-hour fair dispute mediation built in',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-sage shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href="/hire-creators"
                  className="inline-flex items-center gap-2 self-start h-10 px-5 rounded-full bg-rose-accent text-white text-[14px] font-medium hover:bg-rose-hover btn-press"
                >
                  <span>Hire creators</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Deliverable Formats Asymmetric Bento Grid */}
        <section id="formats" className="bg-canvas py-20 sm:py-28">
          <div className="max-w-[1440px] mx-auto px-[clamp(20px,5.56vw,80px)]">
            <div className="ed-reveal flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div className="space-y-3">
                <p className="l2-label">Deliverable Formats</p>
                <h2 className="font-display text-[clamp(32px,3.6vw,52px)] leading-[1.07] font-medium tracking-[-0.02em] text-ink">
                  One workspace. Every channel format.
                </h2>
              </div>
              <Link
                href="/marketplace"
                className="inline-flex items-center gap-1.5 text-[14px] font-medium text-ink hover:text-rose-hover transition-colors"
              >
                <span>Explore live campaigns</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="ed-reveal grid grid-cols-1 md:grid-cols-12 gap-4">
              {FORMAT_TILES.map((tile) => (
                <div
                  key={tile.label}
                  className={`relative rounded-[24px] overflow-hidden bg-panel border border-border group ${tile.span}`}
                >
                  <img
                    src={tile.image}
                    alt={tile.label}
                    loading="lazy"
                    className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04] ${tile.pos}`}
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="relative h-full p-5 flex flex-col justify-end text-white">
                    <div className="text-[18px] font-medium tracking-[-0.01em]">{tile.label}</div>
                    <p className="text-[13px] text-white/80 mt-0.5">{tile.caption}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Request Access Split Card */}
        <section id="start" className="bg-white border-t border-border-subtle py-20 sm:py-24">
          <div className="max-w-[1440px] mx-auto px-[clamp(20px,5.56vw,80px)]">
            <div className="ed-reveal grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-6 relative min-h-[320px] sm:min-h-[420px] rounded-[24px] overflow-hidden bg-panel border border-border">
                <img
                  src="/images/collabs-l2-waitlist.jpg"
                  alt="Creator opening a Collabs campaign seeding mailer"
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />
              </div>

              <div className="lg:col-span-6 rounded-[24px] bg-surface-dim border border-border p-7 sm:p-11 flex flex-col justify-center">
                {formSubmitted ? (
                  <div className="text-center space-y-5 py-8">
                    <div className="w-12 h-12 rounded-full bg-blush-soft text-rose-hover flex items-center justify-center mx-auto">
                      <Check className="w-6 h-6" />
                    </div>
                    <h2 className="font-display text-[32px] font-medium tracking-[-0.02em] text-ink">
                      You’re on the list.
                    </h2>
                    <p className="text-[15px] text-ink-muted max-w-sm mx-auto">
                      Thanks for requesting access for <strong className="text-ink font-medium">{company}</strong>. We’ll follow up shortly with onboarding details.
                    </p>
                    <Link
                      href="/auth?mode=register"
                      className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-ink text-white text-[14px] font-medium hover:bg-[#2c2c2e] btn-press"
                    >
                      <span>Create account now</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                    <div className="space-y-2">
                      <p className="l2-label">Early Access</p>
                      <h2 className="font-display text-[clamp(28px,2.8vw,38px)] leading-[1.1] font-medium tracking-[-0.02em] text-ink">
                        Ready for smoother collaborations?
                      </h2>
                      <p className="text-[15px] text-ink-muted">
                        Request a guided invite or jump straight into your workspace.
                      </p>
                    </div>

                    <div className="space-y-3">
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Work email"
                        aria-label="Work email"
                        className="w-full h-11 px-4 rounded-[10px] bg-white border border-border text-[14px] text-ink placeholder:text-text-muted focus:border-[#e9b9b1] focus:ring-[3px] focus:ring-[#e9b9b1]/25 focus:outline-none"
                      />
                      <input
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Brand, creator, or agency name"
                        aria-label="Brand, creator, or agency name"
                        className="w-full h-11 px-4 rounded-[10px] bg-white border border-border text-[14px] text-ink placeholder:text-text-muted focus:border-[#e9b9b1] focus:ring-[3px] focus:ring-[#e9b9b1]/25 focus:outline-none"
                      />
                      <div className="grid grid-cols-3 gap-2 pt-1">
                        {(
                          [
                            { id: 'brand', label: 'Brand' },
                            { id: 'creator', label: 'Creator' },
                            { id: 'agency', label: 'Agency' },
                          ] as const
                        ).map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setRoleType(opt.id)}
                            className={`h-10 rounded-full text-[13px] font-medium transition-colors cursor-pointer ${
                              roleType === opt.id
                                ? 'bg-ink text-white'
                                : 'bg-white border border-border text-ink-muted hover:text-ink'
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {formError && (
                      <p role="alert" className="text-[13px] text-error font-medium">
                        {formError}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="w-full h-11 rounded-full bg-rose-accent text-white text-[14px] font-medium hover:bg-rose-hover hover:shadow-[0_10px_24px_-10px_rgba(223,159,154,0.9)] btn-press cursor-pointer"
                    >
                      Request early access
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
