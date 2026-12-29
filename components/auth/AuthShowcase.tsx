'use client';

import { AnimatePresence, motion } from 'motion/react';
import { BadgeCheck, Lock, ShieldCheck, Zap } from 'lucide-react';
import { SafeImage } from '@/components/SafeImage';
import { PREMIUM_EASE } from '@/components/motion/MotionPrimitives';

type AuthMode = 'register' | 'login';
type UserRole = 'creator' | 'brand';

interface ShowcaseContent {
  eyebrow: string;
  heading: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  badge: string;
  stat: string;
  quote: string;
  author: string;
  authorRole: string;
  steps: {
    marker?: string;
    icon?: React.ComponentType<{ className?: string }>;
    title: string;
    description: string;
  }[];
}

const SHOWCASE_MAP: Record<string, ShowcaseContent> = {
  'register-creator': {
    eyebrow: 'Creator Onboarding',
    heading: 'Start landing paid brand deals',
    subtitle:
      'Free forever for creators. Sync your social channels in 60 seconds and pitch pre-funded campaigns with 0% payout fees.',
    image: '/images/creator-maya-lin.jpg',
    imageAlt: 'Creator studio portrait',
    badge: 'Protected Payouts',
    stat: '0% Payout Fee',
    quote:
      '“I booked 6 recurring skincare retainers in my first month—milestone payouts release right after approval.”',
    author: 'Maya Lin',
    authorRole: '@mayalin · 184K followers',
    steps: [
      { marker: '01', title: 'Claim handle', description: 'Set niche & rates' },
      { marker: '02', title: 'Sync metrics', description: 'Live media kit' },
      { marker: '03', title: 'Get paid', description: 'Fast milestones' },
    ],
  },
  'register-brand': {
    eyebrow: 'Brand Onboarding',
    heading: 'Hire vetted creators with confidence',
    subtitle:
      'Verify your brand workspace in 60 seconds, browse transparent creator rates, and manage milestone-gated briefs.',
    image: '/images/collabs-campaign-set.jpg',
    imageAlt: 'Solstice Skincare campaign studio',
    badge: 'Milestone Gated',
    stat: '4.9 ★ Brand Rating',
    quote:
      '“We sourced 12 vetted UGC creators in 48 hours and only released payouts once final cuts were approved.”',
    author: 'Claire Vance',
    authorRole: 'Head of Growth, Solstice Skincare',
    steps: [
      { marker: '01', title: 'Verify brand', description: 'Domain & profile' },
      { marker: '02', title: 'Browse talent', description: 'Verified analytics' },
      { marker: '03', title: 'Approve work', description: 'Release on delivery' },
    ],
  },
  login: {
    eyebrow: 'Account Access',
    heading: 'Welcome back to your workspace',
    subtitle:
      'Pick up right where you left off—review active briefs, approve deliverables, and track fast creator payouts.',
    image: '/images/collabs-hero-studio.jpg',
    imageAlt: 'Collabs studio workspace',
    badge: 'Stripe Identity & SSO',
    stat: '99.9% Uptime',
    quote:
      '“Every brief, revision, and payment milestone lives in one calm workspace—we cut campaign turnaround in half.”',
    author: 'Solstice Skincare × Maya Lin',
    authorRole: 'Verified Partnership · 24 deliverables',
    steps: [
      { icon: ShieldCheck, title: 'Milestone safe', description: 'Approval gated' },
      { icon: Zap, title: 'Fast replies', description: 'Invites & briefs' },
      { icon: Lock, title: 'Stripe SSO', description: '30-day trusted' },
    ],
  },
};

const AVATAR_STACK = [
  { src: '/images/creator-aria-patel.jpg', alt: 'Creator Aria', label: 'AP' },
  { src: '/images/creator-devon-brooks.jpg', alt: 'Creator Devon', label: 'DB' },
  { src: '/images/creator-chloe-park.jpg', alt: 'Creator Chloe', label: 'CP' },
];

export function AuthShowcase({ mode, role }: { mode: AuthMode; role: UserRole }) {
  const key = mode === 'login' ? 'login' : `register-${role}`;
  const content = SHOWCASE_MAP[key];

  return (
    <div className="lg:col-span-5 flex flex-col justify-between gap-7 pt-2">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={`header-${key}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.24, ease: PREMIUM_EASE }}
          className="space-y-4"
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider bg-panel border border-hairline text-ink px-3 py-1.5 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-700" />
            <span>{content.eyebrow}</span>
          </span>
          <h1 className="font-display text-4xl lg:text-[46px] font-semibold tracking-[-0.03em] leading-[1.08] text-ink headline-balance">
            {content.heading}
          </h1>
          <p className="text-base leading-relaxed text-ink-muted">{content.subtitle}</p>
        </motion.div>
      </AnimatePresence>

      {/* Editorial Photo & Social Proof Card */}
      <div className="relative rounded-3xl overflow-hidden border border-hairline bg-ink text-white shadow-sm group h-[320px]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`img-${key}`}
            initial={{ opacity: 0.3, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.3 }}
            transition={{ duration: 0.4, ease: PREMIUM_EASE }}
            className="absolute inset-0"
          >
            <SafeImage
              src={content.image}
              alt={content.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover object-center opacity-90 transition-transform duration-700 group-hover:scale-[1.02]"
              fallbackLabel="CL"
            />
          </motion.div>
        </AnimatePresence>

        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/15" />

        <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 z-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-xs font-medium text-white">
            <BadgeCheck className="w-3.5 h-3.5 shrink-0" />
            <span>{content.badge}</span>
          </span>
          <span className="font-tabular text-xs font-semibold px-3 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/15 text-white">
            {content.stat}
          </span>
        </div>

        <div className="absolute bottom-0 inset-x-0 p-6 space-y-4 z-10">
          <p className="text-[15px] leading-snug font-medium text-white">{content.quote}</p>
          <div className="flex items-center justify-between gap-3 pt-2 border-t border-white/15">
            <div className="min-w-0">
              <div className="text-xs font-semibold text-white truncate">{content.author}</div>
              <div className="font-tabular text-[11px] text-white/75 truncate">
                {content.authorRole}
              </div>
            </div>
            <div className="flex items-center -space-x-2 shrink-0">
              {AVATAR_STACK.map((item) => (
                <div
                  key={item.src}
                  className="relative w-7 h-7 rounded-full overflow-hidden ring-2 ring-black/60 bg-zinc-800"
                >
                  <SafeImage
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="28px"
                    className="object-cover object-top"
                    fallbackLabel={item.label}
                  />
                </div>
              ))}
              <span className="w-7 h-7 rounded-full bg-white text-ink font-tabular text-[10px] font-semibold flex items-center justify-center ring-2 ring-black/60">
                +18k
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Compact 3-Step Strip */}
      <div className="grid grid-cols-3 gap-3 pt-1">
        {content.steps.map((step) => {
          const Icon = step.icon;
          return (
            <div
              key={step.title}
              className="bg-card border border-hairline rounded-2xl p-3.5"
            >
              {Icon ? (
                <Icon className="w-4 h-4 text-ink mb-1.5" />
              ) : (
                <div className="font-tabular text-[11px] font-semibold text-ink-muted mb-1">
                  {step.marker}
                </div>
              )}
              <div className="text-xs font-semibold text-ink">{step.title}</div>
              <div className="text-[11px] text-ink-muted mt-0.5 leading-snug">
                {step.description}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
