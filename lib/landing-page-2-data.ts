export type LandingIconName =
  | 'check-circle'
  | 'file-text'
  | 'layers'
  | 'shield-check'
  | 'wallet'
  | 'badge-check';

export interface LandingNavLink {
  label: string;
  href: string;
}

export interface LandingCreatorItem {
  name: string;
  role: string;
  city: string;
  rate: string;
  image: string;
  badge: string;
}

export interface LandingWorkflowStep {
  index: string;
  title: string;
  desc: string;
  prompt: string;
  chip: string;
  image: string;
}

export interface LandingProofStat {
  prefix?: string;
  value: number;
  decimals?: number;
  suffix: string;
  label: string;
}

export interface LandingHubRow {
  icon: LandingIconName;
  label: string;
  value: string;
}

export interface LandingHubFeature {
  icon: LandingIconName;
  title: string;
  desc: string;
}

export interface LandingVariationItem {
  title: string;
  tag: string;
  image: string;
}

export interface LandingTrustPin {
  label: string;
  style: {
    top?: string;
    bottom?: string;
    left?: string;
    right?: string;
  };
}

export interface LandingTrustRow {
  icon: LandingIconName;
  title: string;
  desc: string;
}

export interface LandingNetworkPillar {
  icon: LandingIconName;
  iconBg: string;
  tint: string;
  title: string;
  subtitle: string;
  pill: string;
  metricValue: string;
  metricLabel: string;
}

export interface LandingNetworkDeal {
  name: string;
  detail: string;
  image: string;
  active?: boolean;
}

export interface LandingNetworkDeliverable {
  title: string;
  image: string;
  status: string;
  tone: 'approved' | 'review' | 'scheduled';
}

export interface LandingFooterColumn {
  heading: string;
  links: Array<{ label: string; href: string }>;
}

export interface LandingPageContent {
  brandName: string;
  navLinks: LandingNavLink[];
  navSignInLabel: string;
  navSignInHref: string;
  navCtaLabel: string;
  navCtaHref: string;
  hero: {
    pill: string;
    metaLabel: string;
    metaBadge: string;
    metaValue: string;
    metaSub: string;
    headlineLines: string[];
    description: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    sideNote: string;
    image: string;
    imageAlt: string;
  };
  proofStats: LandingProofStat[];
  creatorsSection: {
    eyebrow: string;
    heading: string;
    items: LandingCreatorItem[];
  };
  workflowSection: {
    eyebrow: string;
    heading: string;
    promptLabel: string;
    steps: LandingWorkflowStep[];
  };
  hubSection: {
    eyebrow: string;
    heading: string;
    lead: string;
    tabletTitle: string;
    tabletPill: string;
    tabletImage: string;
    tabletImageAlt: string;
    rows: LandingHubRow[];
    features: LandingHubFeature[];
  };
  variationsSection: {
    eyebrow: string;
    heading: string;
    shuffleLabel: string;
    items: LandingVariationItem[];
  };
  trustSection: {
    eyebrow: string;
    heading: string;
    image: string;
    imageAlt: string;
    pins: LandingTrustPin[];
    rows: LandingTrustRow[];
  };
  networkSection: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    cta: { label: string; href: string };
    pillars: LandingNetworkPillar[];
    featured: {
      name: string;
      subtitle: string;
      badge: string;
      image: string;
      imageAlt: string;
      stats: Array<{ value: string; label: string }>;
      tags: Array<{ label: string; bg: string; color: string }>;
      actionLabel: string;
    };
    dealsHeading: string;
    deals: LandingNetworkDeal[];
    trackerHeading: string;
    trackerCount: string;
    trackerCta: { label: string; href: string };
    deliverables: LandingNetworkDeliverable[];
  };
  finalSection: {
    eyebrow: string;
    heading: string;
    lead: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    cards: Array<{ image: string; alt: string }>;
  };
  brandDemoSection: {
    eyebrow: string;
    heading: string;
    description: string;
    image: string;
    imageAlt: string;
    emailPlaceholder?: string;
    organizationPlaceholder?: string;
    submitLabel: string;
    creatorNote: { text: string; linkLabel: string; href: string };
    campaignVolumeOptions: Array<{ value: string; label: string }>;
    successHeading: string;
    successBody: string;
  };
  footer: {
    tagline: string;
    columns: LandingFooterColumn[];
    markLeft: string;
    markRight: string;
    markImage: string;
    bottomNote: string;
  };
}

export const COLLABS_LANDING_CONTENT: LandingPageContent = {
  brandName: 'collabs',
  navLinks: [
    { label: 'For Creators', href: '/for-creators' },
    { label: 'For Brands', href: '/for-brands' },
    { label: 'Marketplace', href: '/marketplace' },
    { label: 'Payouts', href: '/payouts' },
  ],
  navSignInLabel: 'Sign in',
  navSignInHref: '/auth?mode=login',
  navCtaLabel: 'Join Collabs',
  navCtaHref: '/auth?mode=register',

  hero: {
    pill: 'Built for both creators & brands',
    metaLabel: 'Trusted community',
    metaBadge: 'Live',
    metaValue: '40,000+',
    metaSub: 'Creators & consumer brands',
    headlineLines: ['Brand deals', 'that pay creators', 'on time.'],
    description:
      'Connect with vetted brands, agree on clear briefs, and get instant milestone payouts—while brands discover, manage, and measure high-converting creator campaigns in one place.',
    primaryCta: { label: 'Start as Creator', href: '/start-as-creator' },
    secondaryCta: { label: 'Hire Creators', href: '/hire-creators' },
    sideNote: 'The creator economy, built for both sides.',
    image: '/images/collabs-l2-hero.jpg',
    imageAlt: 'Brand team and creator collaborating during a sunlit studio campaign shoot',
  },

  proofStats: [
    {
      value: 98.4,
      decimals: 1,
      suffix: '%',
      label: 'First-draft approval rate across active creator and brand collaborations.',
    },
    {
      value: 4.6,
      decimals: 1,
      suffix: '×',
      label: 'Average campaign ROAS tracked across Instagram, TikTok, and YouTube.',
    },
    {
      value: 0,
      suffix: '%',
      label: 'Late invoices—brands confirm campaign funding before production starts.',
    },
    {
      prefix: '<',
      value: 2,
      suffix: ' min',
      label: 'Typical payout speed directly to creators after draft approval.',
    },
  ],

  creatorsSection: {
    eyebrow: 'Two sides, one shared marketplace',
    heading: 'Creators land better deals. Brands scale what converts.',
    items: [
      {
        name: 'Maya Lin',
        role: 'Beauty & Skincare',
        city: 'Los Angeles',
        rate: '$3,200',
        image: '/images/creator-maya-lin.jpg',
        badge: '4.9× ROAS',
      },
      {
        name: 'Marcus Vance',
        role: 'Menswear & Editorial',
        city: 'New York',
        rate: '$4,100',
        image: '/images/creator-marcus-vance.jpg',
        badge: 'Top Rated',
      },
      {
        name: 'Aria Patel',
        role: 'Wellness & Lifestyle',
        city: 'Austin',
        rate: '$2,600',
        image: '/images/creator-aria-patel.jpg',
        badge: 'Verified Kit',
      },
      {
        name: 'Devon Brooks',
        role: 'Tech & Studio Film',
        city: 'Chicago',
        rate: '$3,800',
        image: '/images/creator-devon-brooks.jpg',
        badge: '5.4× ROAS',
      },
      {
        name: 'Chloe Park',
        role: 'Home & Ceramics',
        city: 'Seattle',
        rate: '$2,950',
        image: '/images/creator-chloe-park.jpg',
        badge: 'Verified Creator',
      },
      {
        name: 'Tomas Rivera',
        role: 'Outdoor & Apparel',
        city: 'Denver',
        rate: '$3,400',
        image: '/images/creator-tomas-rivera.jpg',
        badge: 'Repeat Partner',
      },
    ],
  },

  workflowSection: {
    eyebrow: 'How Collabs works',
    heading: 'From verified brief to fast payout.',
    promptLabel: 'Live campaign update',
    steps: [
      {
        index: '01',
        title: 'Verified Media Kits',
        desc: 'Live audience demographics, engagement authenticity, and past campaign ROI synced automatically so creators stand out and brands book confidently.',
        prompt: '@mayalin · 420K Followers · 6.8% Eng. Rate · 4.9× ROAS',
        chip: 'Auto-Synced',
        image: '/images/collabs-hero-studio.jpg',
      },
      {
        index: '02',
        title: 'Smart Campaign Briefs',
        desc: 'Set deliverables, exclusivity, whitelisting terms, and milestone timelines upfront—with zero awkward back-and-forth for either side.',
        prompt: 'Spring Hydration Launch — 2× Reels · 30d Usage · $3,400 funded',
        chip: 'Confirmed',
        image: '/images/collabs-l2-product-flatlay.jpg',
      },
      {
        index: '03',
        title: 'Direct Brief & Negotiation',
        desc: 'Pitch brands directly or invite matched creators, align on rates, and review draft edits and raw files together in one thread.',
        prompt: 'Love the line—rate is $2,800 with 30-day whitelisting included.',
        chip: 'In review',
        image: '/images/collabs-campaign-set.jpg',
      },
      {
        index: '04',
        title: 'Instant Payouts & ROI Tracking',
        desc: 'Once a draft is approved, funds release straight to the creator while brands track UTM clicks, promo codes, and creator-level ROAS.',
        prompt: 'Draft Approved · $2,800 Paid · +312% ROAS attributed',
        chip: 'Paid out',
        image: '/images/collabs-l2-campaign-wide.jpg',
      },
    ],
  },

  hubSection: {
    eyebrow: 'Shared Workspace',
    heading: 'Two sides, one shared marketplace.',
    lead: 'Creators get transparent briefs, verified rates, and same-day payouts. Brands get vetted talent, automated contracts, and real-time campaign attribution.',
    tabletTitle: 'Solstice Spring Launch · 3 Reels · 2 Stories',
    tabletPill: 'Draft Approved',
    tabletImage: '/images/collabs-l2-campaign-wide.jpg',
    tabletImageAlt: 'Solstice Spring Launch campaign workspace preview',
    rows: [
      { icon: 'badge-check', label: 'Verified media kit & rates', value: 'Auto-Synced' },
      { icon: 'layers', label: 'Smart brief · 2× Reels + 30d usage', value: 'Confirmed' },
      { icon: 'wallet', label: 'Released to creator on approval', value: '$4,200.00' },
    ],
    features: [
      {
        icon: 'file-text',
        title: 'Rate & Brief Builder',
        desc: 'Set deliverables, exclusivity, and whitelisting terms upfront with zero awkward back-and-forth.',
      },
      {
        icon: 'shield-check',
        title: 'Protected Milestones',
        desc: 'Brands fund milestones before you film. Funds release directly to your bank or card in minutes.',
      },
      {
        icon: 'layers',
        title: 'Live ROI & Reach',
        desc: 'Track UTM clicks, promo code redemptions, and creator-level ROAS across every social channel.',
      },
      {
        icon: 'wallet',
        title: 'Usage Rights & 1099s',
        desc: 'Clear licensing terms, automated receipts, and downloadable tax summaries for every collab.',
      },
    ],
  },

  variationsSection: {
    eyebrow: 'Campaign Formats',
    heading: 'Every deliverable type, organized cleanly.',
    shuffleLabel: 'Shuffle grid',
    items: [
      { title: 'Editorial Portrait', tag: '4:5 Feed', image: '/images/creator-maya-lin.jpg' },
      { title: 'Studio Flatlay', tag: 'Product Set', image: '/images/collabs-l2-product-flatlay.jpg' },
      { title: 'Campaign Film', tag: '9:16 Reel', image: '/images/collabs-campaign-set.jpg' },
      { title: 'Lookbook Wide', tag: '16:9 Banner', image: '/images/collabs-l2-campaign-wide.jpg' },
      { title: 'Director Cut', tag: 'Brand Story', image: '/images/collabs-l2-director.jpg' },
      { title: 'Lifestyle Still', tag: 'Paid Social', image: '/images/creator-chloe-park.jpg' },
      { title: 'Streetwear Look', tag: 'Launch Drop', image: '/images/creator-marcus-vance.jpg' },
      { title: 'Hero Set', tag: 'Landing Page', image: '/images/collabs-hero-studio.jpg' },
    ],
  },

  trustSection: {
    eyebrow: 'For Creators & Brands',
    heading: 'Built on verified data, fair terms, and real results.',
    image: '/images/collabs-l2-annotated.jpg',
    imageAlt: 'Creator portrait highlighted with verified Collabs partnership markers',
    pins: [
      { label: 'Verified Media Kit', style: { top: '14%', left: '8%' } },
      { label: 'Usage Rights Attached', style: { top: '48%', right: '8%' } },
      { label: '0% Late Invoices', style: { bottom: '12%', left: '12%' } },
    ],
    rows: [
      {
        icon: 'badge-check',
        title: 'Live audience authenticity',
        desc: 'Every creator media kit syncs demographics, engagement rates, and past campaign ROI automatically.',
      },
      {
        icon: 'file-text',
        title: 'Clear scope & licensing',
        desc: 'Deliverables, revision windows, and whitelisting rights are agreed on before filming begins.',
      },
      {
        icon: 'wallet',
        title: 'Fast payouts & live attribution',
        desc: 'Creators get paid in minutes on approval while brands measure every click, code, and sale.',
      },
    ],
  },

  networkSection: {
    eyebrow: 'Connected Workspace',
    heading: 'One connected hub for creators & brands.',
    subtitle:
      'Sync verified media kits, smart campaign briefs, direct negotiation, and on-time payouts—so both sides move from pitch to ROI in one place.',
    cta: { label: 'Explore Marketplace', href: '/marketplace' },
    pillars: [
      {
        icon: 'badge-check',
        iconBg: '#1d1d1f',
        tint: '#fbf1ef',
        title: 'Verified Media Kits',
        subtitle: 'Live stats & past ROI',
        pill: 'Auto-Synced',
        metricValue: '6.8%',
        metricLabel: 'Eng. rate',
      },
      {
        icon: 'file-text',
        iconBg: '#4c6d52',
        tint: '#eaf3ec',
        title: 'Smart Briefs',
        subtitle: 'Scope, rates & usage rights',
        pill: 'Confirmed',
        metricValue: '2×',
        metricLabel: 'Faster',
      },
      {
        icon: 'wallet',
        iconBg: '#b86a64',
        tint: '#faf7f5',
        title: 'On-Time Payouts',
        subtitle: 'Funded before production',
        pill: 'Ready',
        metricValue: '0%',
        metricLabel: 'Late',
      },
    ],
    featured: {
      name: 'Maya Lin',
      subtitle: '420K Followers · Skincare',
      badge: 'Active brand deal',
      image: '/images/creator-maya-lin.jpg',
      imageAlt: 'Maya Lin, verified Collabs creator',
      stats: [
        { value: '6.8%', label: 'Eng. Rate' },
        { value: '4.9×', label: 'ROAS' },
        { value: '0%', label: 'Late pay' },
      ],
      tags: [
        { label: 'Skincare', bg: '#f6e3e0', color: '#a55d54' },
        { label: 'Reels', bg: '#eaf3ec', color: '#2f7a4a' },
      ],
      actionLabel: 'Deal matched',
    },
    dealsHeading: 'Active collaborations',
    deals: [
      {
        name: 'Maya Lin',
        detail: 'Draft approved · $2,800',
        image: '/images/creator-maya-lin.jpg',
        active: true,
      },
      {
        name: 'Aria Patel',
        detail: 'Spring Launch · $3,400',
        image: '/images/creator-aria-patel.jpg',
      },
      {
        name: 'Devon Brooks',
        detail: '5.4× ROAS · $3,800',
        image: '/images/creator-devon-brooks.jpg',
      },
    ],
    trackerHeading: 'Deliverable tracker',
    trackerCount: '6 assets',
    trackerCta: { label: '+ Hire Creators', href: '/hire-creators' },
    deliverables: [
      {
        title: 'Morning serum flatlay',
        image: '/images/collabs-l2-product-flatlay.jpg',
        status: 'Approved',
        tone: 'approved',
      },
      {
        title: 'Solstice Spring Reels',
        image: '/images/collabs-campaign-set.jpg',
        status: 'In review',
        tone: 'review',
      },
      {
        title: 'Mailer unboxing cut',
        image: '/images/collabs-l2-waitlist.jpg',
        status: 'Scheduled',
        tone: 'scheduled',
      },
    ],
  },

  finalSection: {
    eyebrow: 'Ready when you are',
    heading: 'The creator economy, built for both sides.',
    lead: 'Join 40,000+ creators landing paid brand deals and consumer brands scaling high-converting campaigns.',
    primaryCta: { label: 'Start as Creator', href: '/start-as-creator' },
    secondaryCta: { label: 'Book a brand demo', href: '#brand-demo' },
    cards: [
      { image: '/images/creator-aria-patel.jpg', alt: 'Creator Aria Patel' },
      { image: '/images/creator-marcus-vance.jpg', alt: 'Creator Marcus Vance' },
      { image: '/images/collabs-l2-director.jpg', alt: 'Creative director on set' },
      { image: '/images/creator-tomas-rivera.jpg', alt: 'Creator Tomas Rivera' },
      { image: '/images/creator-devon-brooks.jpg', alt: 'Creator Devon Brooks' },
    ],
  },

  brandDemoSection: {
    eyebrow: 'For Brands',
    heading: 'Book a live brand demo.',
    description:
      'See how modern consumer brands discover vetted creators, send smart briefs, and track real-time ROI across TikTok, Instagram, and YouTube.',
    image: '/images/collabs-l2-waitlist.jpg',
    imageAlt: 'Brand team studio desk preparing a creator collaboration brief',
    submitLabel: 'Book a brand demo',
    creatorNote: {
      text: 'Are you a creator?',
      linkLabel: 'Start as Creator →',
      href: '/start-as-creator',
    },
    campaignVolumeOptions: [
      { value: '1-5', label: '1–5 creator campaigns / month' },
      { value: '5-15', label: '5–15 creator campaigns / month' },
      { value: '15+', label: '15+ campaigns / month (Agency)' },
    ],
    successHeading: 'Demo request received.',
    successBody:
      'Thanks for reaching out—our brand partnerships team will email you shortly with times for a personalized walkthrough.',
  },

  footer: {
    tagline:
      'Two sides, one shared marketplace where creators land paid brand deals and brands scale what converts.',
    columns: [
      {
        heading: 'Platform',
        links: [
          { label: 'Marketplace', href: '/marketplace' },
          { label: 'How It Works', href: '#workflow' },
          { label: 'Shared Workspace', href: '#hub' },
          { label: 'Brand Demo', href: '#brand-demo' },
        ],
      },
      {
        heading: 'For Creators',
        links: [
          { label: 'Start as Creator', href: '/start-as-creator' },
          { label: 'Media Kit Builder', href: '/media-kit-builder' },
          { label: 'Active Collab Flow', href: '/collab-flow' },
          { label: 'Payouts', href: '/payouts' },
        ],
      },
      {
        heading: 'For Brands',
        links: [
          { label: 'Hire Creators', href: '/hire-creators' },
          { label: 'For Brands', href: '/for-brands' },
          { label: 'Book a Demo', href: '#brand-demo' },
        ],
      },
      {
        heading: 'Account',
        links: [
          { label: 'Sign in', href: '/auth' },
          { label: 'Admin', href: '/admin' },
        ],
      },
    ],
    markLeft: 'col',
    markRight: 'abs',
    markImage: '/images/creator-maya-lin.jpg',
    bottomNote: 'Brand deals that pay creators on time.',
  },
};
