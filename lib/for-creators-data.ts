import type { LandingPageContent } from './landing-page-2-data';

export const FOR_CREATORS_LANDING_CONTENT: LandingPageContent = {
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
    pill: 'For Creators · 0% creator payout fee',
    metaLabel: 'Open brand briefs',
    metaBadge: 'Live',
    metaValue: '1,400+',
    metaSub: 'Pre-funded creator partnerships',
    headlineLines: ['Get booked', 'by brands you', 'actually love.'],
    description:
      'Keep 100% of your creator rate. Collabs automates contracts, confirms campaign funding before you film, and pays out directly to your bank in minutes.',
    primaryCta: { label: 'Build your media kit', href: '/media-kit-builder' },
    secondaryCta: { label: 'Browse open briefs', href: '/creator-deals' },
    sideNote: 'No spreadsheets, no manual PDF decks, and zero chasing late invoices.',
    image: '/images/collabs-l2-director.jpg',
    imageAlt: 'Creator filming a sunlit brand collaboration campaign in a minimalist studio',
  },

  proofStats: [
    {
      value: 0,
      suffix: '%',
      label: 'Creator payout fee—keep 100% of every approved brand collaboration.',
    },
    {
      prefix: '<',
      value: 2,
      suffix: ' min',
      label: 'Typical payout release straight to your bank or debit card on approval.',
    },
    {
      value: 1400,
      suffix: '+',
      label: 'Active, pre-funded brand briefs ready for creator pitches this month.',
    },
    {
      value: 98.4,
      decimals: 1,
      suffix: '%',
      label: 'First-draft approval rate thanks to clear deliverables and revision caps.',
    },
  ],

  creatorsSection: {
    eyebrow: 'Creator Showcase',
    heading: 'Creators turning reach into predictable brand deals.',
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
        badge: 'Live Kit',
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
    eyebrow: 'Creator Workflow',
    heading: 'From pitch to payout in clear steps.',
    promptLabel: 'Live creator status',
    steps: [
      {
        index: '01',
        title: 'Sync your media kit',
        desc: 'Connect TikTok, Instagram, and YouTube once. Your follower growth, demographics, and top-performing posts stay live for brands—no manual PDF decks.',
        prompt: '@mayalin · 420K reach · 6.8% avg. eng. · Updated hourly',
        chip: 'Live kit',
        image: '/images/collabs-hero-studio.jpg',
      },
      {
        index: '02',
        title: 'Publish standard packages',
        desc: 'List transparent pricing for Reels, Stories, whitelisting, and raw files upfront so every inquiry starts aligned on your real rate.',
        prompt: 'Package live: 1× IG Reel + 2 Stories + 30d Usage · $2,800',
        chip: 'Rate locked',
        image: '/images/collabs-l2-product-flatlay.jpg',
      },
      {
        index: '03',
        title: 'Lock in clear deliverables',
        desc: 'Review pre-funded briefs with exact shot lists, revision caps, and licensing windows before accepting—no vague email threads.',
        prompt: 'Brief accepted · 2 revisions max · 60-day paid usage confirmed',
        chip: 'Confirmed',
        image: '/images/collabs-campaign-set.jpg',
      },
      {
        index: '04',
        title: 'Submit & get paid instantly',
        desc: 'Once your draft is approved or live, funds release immediately to your bank or debit card with receipts and 1099s archived automatically.',
        prompt: 'Draft approved · $2,800 released · 0% creator fee applied',
        chip: 'Paid out',
        image: '/images/collabs-l2-campaign-wide.jpg',
      },
    ],
  },

  hubSection: {
    eyebrow: 'Live Media Kit',
    heading: 'Your live creator storefront, updated hourly.',
    lead: 'Share one verified link that shows your real-time audience metrics, brand ROAS, and standard deliverable packages—ready for brands to book.',
    tabletTitle: 'Maya Lin · Standard Creator Packages',
    tabletPill: 'Available Now',
    tabletImage: '/images/creator-maya-lin.jpg',
    tabletImageAlt: 'Maya Lin verified creator media kit preview',
    rows: [
      { icon: 'badge-check', label: '1× IG Reel + Story Set · 30d Usage', value: '$2,400' },
      { icon: 'layers', label: '3× TikTok Launch Pack · Raw Files', value: '$4,200' },
      { icon: 'wallet', label: '60d Whitelisting & Paid Social Add-On', value: '+$850' },
    ],
    features: [
      {
        icon: 'badge-check',
        title: 'Hourly metric sync',
        desc: 'Live reach, engagement, and demographics pulled straight from TikTok, Instagram, and YouTube.',
      },
      {
        icon: 'file-text',
        title: 'Automated contracts',
        desc: 'Exact shot lists, revision limits, and licensing durations agreed on before cameras roll.',
      },
      {
        icon: 'shield-check',
        title: '0% creator fees',
        desc: 'Keep 100% of every rate you quote. Brands confirm funding before production begins.',
      },
      {
        icon: 'wallet',
        title: 'Receipts & 1099s',
        desc: 'Every completed collaboration logs clean payout records and downloadable tax forms.',
      },
    ],
  },

  variationsSection: {
    eyebrow: 'Deliverable Formats',
    heading: 'Package every format brands love to book.',
    shuffleLabel: 'Shuffle formats',
    items: [
      { title: 'Creator Portrait', tag: 'Feed Post', image: '/images/creator-maya-lin.jpg' },
      { title: 'Product Flatlay', tag: 'Photo Set', image: '/images/collabs-l2-product-flatlay.jpg' },
      { title: 'Launch Film', tag: '9:16 Reel', image: '/images/collabs-campaign-set.jpg' },
      { title: 'Brand Banner', tag: '16:9 Wide', image: '/images/collabs-l2-campaign-wide.jpg' },
      { title: 'BTS Story', tag: 'Raw Select', image: '/images/collabs-l2-director.jpg' },
      { title: 'Lifestyle Still', tag: 'Whitelisting', image: '/images/creator-chloe-park.jpg' },
      { title: 'Lookbook Reel', tag: 'Paid Social', image: '/images/creator-marcus-vance.jpg' },
      { title: 'Studio Feature', tag: 'Hero Asset', image: '/images/collabs-hero-studio.jpg' },
    ],
  },

  trustSection: {
    eyebrow: 'Creator Protection',
    heading: 'Keep full control over your rates, rights, and payouts.',
    image: '/images/collabs-l2-annotated.jpg',
    imageAlt: 'Creator portrait with Collabs protection and payout highlights',
    pins: [
      { label: '0% Creator Fee', style: { top: '14%', left: '8%' } },
      { label: 'Revision Caps Locked', style: { top: '48%', right: '8%' } },
      { label: 'Paid in < 2 Min', style: { bottom: '12%', left: '12%' } },
    ],
    rows: [
      {
        icon: 'file-text',
        title: 'Pre-funded brand briefs',
        desc: 'See confirmed campaign budgets and exact expectations before you commit to a shoot.',
      },
      {
        icon: 'shield-check',
        title: 'Licensing & usage clarity',
        desc: 'Paid-ad usage, exclusivity, and raw file fees are itemized clearly—never assumed.',
      },
      {
        icon: 'wallet',
        title: 'Direct instant payouts',
        desc: 'Receive funds straight to your bank or debit card the moment your draft is approved.',
      },
    ],
  },

  networkSection: {
    eyebrow: 'Creator Hub',
    heading: 'Everything powering your creator business.',
    subtitle:
      'Connect your live media kit, standard packages, and direct brand invites into one calm workspace built to help creators earn reliably.',
    cta: { label: 'Start as Creator', href: '/start-as-creator' },
    pillars: [
      {
        icon: 'badge-check',
        iconBg: '#1d1d1f',
        tint: '#fbf1ef',
        title: 'Live Media Kit',
        subtitle: 'IG, TikTok & YouTube',
        pill: 'Auto-Synced',
        metricValue: '6.8%',
        metricLabel: 'Avg eng.',
      },
      {
        icon: 'layers',
        iconBg: '#4c6d52',
        tint: '#eaf3ec',
        title: 'Standard Packages',
        subtitle: 'Rates & licensing upfront',
        pill: 'Active',
        metricValue: '0%',
        metricLabel: 'Fee',
      },
      {
        icon: 'wallet',
        iconBg: '#b86a64',
        tint: '#faf7f5',
        title: 'Instant Payouts',
        subtitle: 'Direct to bank or card',
        pill: 'Ready',
        metricValue: '<2m',
        metricLabel: 'Release',
      },
    ],
    featured: {
      name: 'Maya Lin',
      subtitle: 'Beauty & Skincare · Los Angeles',
      badge: 'Open for collabs',
      image: '/images/creator-maya-lin.jpg',
      imageAlt: 'Maya Lin creator profile',
      stats: [
        { value: '420K', label: 'Total Reach' },
        { value: '6.8%', label: 'Avg. Eng.' },
        { value: '4.9×', label: 'Brand ROAS' },
      ],
      tags: [
        { label: 'Skincare', bg: '#f6e3e0', color: '#a55d54' },
        { label: 'Reels', bg: '#eaf3ec', color: '#2f7a4a' },
      ],
      actionLabel: 'Kit verified',
    },
    dealsHeading: 'Recent brand invites',
    deals: [
      {
        name: 'Solstice Skincare',
        detail: '2× Reels + Usage · $3,400',
        image: '/images/collabs-campaign-set.jpg',
        active: true,
      },
      {
        name: 'Atelier Home',
        detail: '1× Launch Video · $2,800',
        image: '/images/collabs-l2-product-flatlay.jpg',
      },
      {
        name: 'Verve Wellness',
        detail: '3× Story + Reel · $4,200',
        image: '/images/collabs-l2-waitlist.jpg',
      },
    ],
    trackerHeading: 'Active deliverables',
    trackerCount: '3 briefs',
    trackerCta: { label: '+ Browse briefs', href: '/creator-deals' },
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
    eyebrow: 'Join Collabs',
    heading: 'Ready to turn your audience into predictable revenue?',
    lead: 'Create your free creator profile, publish your live media kit, and start pitching vetted brands with 0% payout fees.',
    primaryCta: { label: 'Create creator account', href: '/start-as-creator' },
    secondaryCta: { label: 'Explore payouts', href: '/payouts' },
    cards: [
      { image: '/images/creator-aria-patel.jpg', alt: 'Creator Aria Patel' },
      { image: '/images/creator-marcus-vance.jpg', alt: 'Creator Marcus Vance' },
      { image: '/images/collabs-l2-director.jpg', alt: 'Creator filming on set' },
      { image: '/images/creator-tomas-rivera.jpg', alt: 'Creator Tomas Rivera' },
      { image: '/images/creator-devon-brooks.jpg', alt: 'Creator Devon Brooks' },
    ],
  },

  brandDemoSection: {
    eyebrow: 'Creator Onboarding',
    heading: 'Get a free media kit review.',
    description:
      'Share your channel and niche—our creator team can help you package your deliverables and get featured in front of active consumer brands.',
    image: '/images/collabs-hero-studio.jpg',
    imageAlt: 'Creator workspace ready for brand partnerships',
    emailPlaceholder: 'Email address',
    organizationPlaceholder: 'Instagram, TikTok, or YouTube handle',
    submitLabel: 'Request kit review',
    creatorNote: {
      text: 'Hiring creators for your brand?',
      linkLabel: 'Hire Creators →',
      href: '/hire-creators',
    },
    campaignVolumeOptions: [
      { value: 'beauty-wellness', label: 'Beauty, Skincare & Wellness' },
      { value: 'fashion-lifestyle', label: 'Fashion, Apparel & Lifestyle' },
      { value: 'tech-home', label: 'Tech, Home & Design' },
      { value: 'outdoor-fitness', label: 'Outdoor, Travel & Fitness' },
    ],
    successHeading: 'Request received.',
    successBody:
      'Thanks for sharing your profile—our creator partnerships team will review your kit and send tailored tips shortly.',
  },

  footer: {
    tagline:
      'Keep 100% of your creator rate with live media kits, clear contracts, and fast payouts on every brand deal.',
    columns: [
      {
        heading: 'Platform',
        links: [
          { label: 'Home', href: '/' },
          { label: 'Marketplace', href: '/marketplace' },
          { label: 'How It Works', href: '#workflow' },
          { label: 'Live Media Kit', href: '#hub' },
        ],
      },
      {
        heading: 'For Creators',
        links: [
          { label: 'Start as Creator', href: '/start-as-creator' },
          { label: 'Media Kit Builder', href: '/media-kit-builder' },
          { label: 'Open Briefs', href: '/creator-deals' },
          { label: 'Payouts', href: '/payouts' },
        ],
      },
      {
        heading: 'For Brands',
        links: [
          { label: 'Hire Creators', href: '/hire-creators' },
          { label: 'For Brands', href: '/for-brands' },
          { label: 'Book a Demo', href: '/#brand-demo' },
        ],
      },
      {
        heading: 'Account',
        links: [
          { label: 'Sign in', href: '/auth?mode=login' },
          { label: 'Join Collabs', href: '/auth?mode=register' },
        ],
      },
    ],
    markLeft: 'col',
    markRight: 'abs',
    markImage: '/images/creator-maya-lin.jpg',
    bottomNote: '0% creator payout fees on every collaboration.',
  },
};
