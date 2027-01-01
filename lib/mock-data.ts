import type { BrandBrief, JoinedUserProfile, SyncedChannelMetrics } from '@/lib/collabs-data';
import type {
  BrandOnboardingInput,
  CreatorHandlesInput,
  RegisterBrandInput,
  RegisterCreatorInput,
  SignInInput,
  SyncSocialChannelInput,
} from '@/lib/validation/auth';

/* -------------------------------------------------------------------------- */
/*                               SHARED API TYPES                             */
/* -------------------------------------------------------------------------- */

export interface VerificationChecklistItem {
  id: string;
  title: string;
  subtitle: string;
  status: 'completed' | 'submitted' | 'in_review' | 'approved' | 'pending';
  badge: string;
}

export interface VerificationStatusPayload {
  caseId: string;
  status: 'in_review' | 'approved';
  role: 'creator' | 'brand';
  title: string;
  subtitle: string;
  checklist: VerificationChecklistItem[];
}

export interface DashboardDeal {
  id: string;
  name: string;
  subtitle: string;
  status: string;
  statusTone: 'amber' | 'neutral' | 'emerald';
  amount: number;
  avatar?: string;
  initials: string;
  href: string;
}

export interface DashboardInvite {
  id: string;
  code: string;
  brandOrCreator: string;
  meta: string;
  title: string;
  quote: string;
  amount: number;
  deliverables: string;
  avatar?: string;
  initials: string;
  status: 'pending' | 'accepted' | 'declined';
}

export interface DashboardApplication {
  id: string;
  code: string;
  name: string;
  timeAgo: string;
  status: 'shortlisted' | 'accepted' | 'review';
  statusLabel: string;
  amountLabel: string;
  deliverables: string;
  avatar?: string;
  initials: string;
  withdrawn?: boolean;
}

export interface DashboardSavedItem {
  id: string;
  brandOrCreator: string;
  badge: string;
  badgeTone: 'amber' | 'emerald' | 'neutral';
  title: string;
  summary: string;
  budgetLabel: string;
  rateDefault: number;
  deadline: string;
  brief: string;
  defaultPitch: string;
  avatar?: string;
  initials: string;
  applied?: boolean;
}

export interface DashboardPayload {
  role: 'creator' | 'brand';
  greetingSummary: string;
  metrics: {
    primaryLabel: string;
    primaryAmount: number;
    secondaryLabel: string;
    secondaryAmount: number;
    activeLabel: string;
    activeCount: number;
  };
  priorityBanner: {
    eyebrow: string;
    title: string;
    ctaLabel: string;
    toastMessage: string;
  };
  payoutCard: {
    title: string;
    badge: string;
    amount: number;
    ctaLabel: string;
    toastMessage: string;
  };
  labels: {
    navPrimary: string;
    navExplore: string;
    navInvites: string;
    navApps: string;
    navSaved: string;
    navPayouts: string;
    exploreHref: string;
    exploreCta: string;
    copyLabel: string;
    copyToast: string;
    tabDeals: string;
    tabInvites: string;
    tabApps: string;
    tabSaved: string;
    flowTitle: string;
    flowLabels: [
      { code: string; title: string; sub: string },
      { code: string; title: string; sub: string },
      { code: string; title: string; sub: string },
      { code: string; title: string; sub: string },
      { code: string; title: string; sub: string },
    ];
    sideInvitesTitle: string;
    dealsAllHref: string;
    invitesIntro: string;
    savedIntro: string;
    applyModalTitlePrefix: string;
  };
  deals: DashboardDeal[];
  invitations: DashboardInvite[];
  applications: DashboardApplication[];
  saved: DashboardSavedItem[];
}

/* -------------------------------------------------------------------------- */
/*                       DASHBOARD DUMMY DATA (BY ROLE)                       */
/* -------------------------------------------------------------------------- */

export const MOCK_DASHBOARDS: Record<'creator' | 'brand', DashboardPayload> = {
  creator: {
    role: 'creator',
    greetingSummary: '1 revision due today · 2 new brand invites waiting.',
    metrics: {
      primaryLabel: 'Available to Withdraw',
      primaryAmount: 4850,
      secondaryLabel: 'Pending Approval',
      secondaryAmount: 6250,
      activeLabel: 'Active Collabs',
      activeCount: 3,
    },
    priorityBanner: {
      eyebrow: 'Next Up · Due Today',
      title: 'Solstice Skincare — Upload Draft v3 Revision ($2,400)',
      ctaLabel: 'Upload Draft',
      toastMessage: 'Draft v3 upload window opened for Solstice Skincare.',
    },
    payoutCard: {
      title: 'Instant Payout',
      badge: '0% Fee',
      amount: 4850,
      ctaLabel: 'Withdraw to Bank',
      toastMessage: 'Instant payout transfer initiated.',
    },
    labels: {
      navPrimary: 'Overview',
      navExplore: 'Campaigns',
      navInvites: 'Invitations',
      navApps: 'My Applications',
      navSaved: 'Saved Campaigns',
      navPayouts: 'Payouts',
      exploreHref: '/marketplace',
      exploreCta: 'Find Campaigns',
      copyLabel: 'Copy Media Kit',
      copyToast: 'Media kit link copied to clipboard.',
      tabDeals: 'Active Deals',
      tabInvites: 'Invitations',
      tabApps: 'My Applications',
      tabSaved: 'Saved',
      flowTitle: 'How Your Collab Flow Works',
      flowLabels: [
        { code: '01 · SAVE', title: 'Saved Briefs', sub: 'bookmarked' },
        { code: '02 · INVITES', title: 'Brand Invites', sub: 'pending offers' },
        { code: '03 · PITCH', title: 'Applications', sub: 'submitted' },
        { code: '04 · DELIVER', title: 'Active Deals', sub: 'in progress' },
        { code: '05 · PAID', title: 'Payouts', sub: 'ready →' },
      ],
      sideInvitesTitle: 'New Invitations',
      dealsAllHref: '/creator-deals',
      invitesIntro:
        'Direct offers from brands with pre-authorized milestone budgets. Accepting moves the offer to Active Deals.',
      savedIntro:
        'Bookmarked briefs ready to pitch. Applying moves a brief to My Applications.',
      applyModalTitlePrefix: 'Apply to Campaign',
    },
    deals: [
      {
        id: 'deal-solstice',
        name: 'Solstice Skincare',
        subtitle: '1x IG Reel · Due Today',
        status: 'Revision Due',
        statusTone: 'amber',
        amount: 2400,
        avatar: '/images/collabs-campaign-set.jpg',
        initials: 'SS',
        href: '/dashboard/collab-flow?dealId=deal-solstice',
      },
      {
        id: 'deal-norden',
        name: 'Norden Audio',
        subtitle: 'YT Short + Reel · Due Jan 3',
        status: 'In Production',
        statusTone: 'neutral',
        amount: 3850,
        avatar: '/images/collabs-hero-studio.jpg',
        initials: 'NA',
        href: '/dashboard/collab-flow?dealId=deal-norden',
      },
      {
        id: 'deal-kanso',
        name: 'Kanso Home',
        subtitle: '1x IG Reel · Completed Dec 22',
        status: 'Paid Out',
        statusTone: 'emerald',
        amount: 1600,
        avatar: '/images/creator-maya-lin.jpg',
        initials: 'KH',
        href: '/dashboard/collab-flow?dealId=deal-kanso',
      },
    ],
    invitations: [
      {
        id: 'inv-solstice',
        code: 'INV-8841',
        brandOrCreator: 'Solstice Botanicals',
        meta: 'Expires in 48h',
        title: 'Solstice Botanicals — Spring Rituals 2026',
        quote:
          'We loved your recent morning skincare editorial and would love to book you directly for our Vitamin C Serum launch.',
        amount: 3200,
        deliverables: '2x IG Reels + 3x Stories',
        avatar: '/images/collabs-campaign-set.jpg',
        initials: 'SB',
        status: 'pending',
      },
      {
        id: 'inv-norden',
        code: 'INV-8815',
        brandOrCreator: 'Norden Audio',
        meta: 'Expires in 4 days',
        title: 'Norden Audio — Studio ANC Headphones Unboxing',
        quote:
          'Looking for a calm desk-setup reel highlighting matte-aluminum build quality and spatial audio mode.',
        amount: 2400,
        deliverables: '1x IG Reel + 1x TikTok',
        avatar: '/images/collabs-hero-studio.jpg',
        initials: 'NA',
        status: 'pending',
      },
    ],
    applications: [
      {
        id: 'app-1',
        code: 'APP-4109',
        name: 'Solstice Botanicals — Spring Rituals 2026',
        timeAgo: '2 days ago',
        status: 'shortlisted',
        statusLabel: 'Shortlisted',
        amountLabel: 'Proposed $3,200',
        deliverables: '2x IG Reels + 3x Stories',
        avatar: '/images/collabs-campaign-set.jpg',
        initials: 'SB',
      },
      {
        id: 'app-2',
        code: 'APP-4082',
        name: 'Kanso Home — Minimalist Ceramic Tableware Drop',
        timeAgo: '5 days ago',
        status: 'accepted',
        statusLabel: 'Accepted · Funded',
        amountLabel: 'Agreed $1,850',
        deliverables: '2x TikTok Videos',
        avatar: '/images/creator-maya-lin.jpg',
        initials: 'KH',
      },
      {
        id: 'app-3',
        code: 'APP-4051',
        name: 'Norden Audio — Desk Setup & ANC Headphones',
        timeAgo: '6 days ago',
        status: 'review',
        statusLabel: 'Under Review',
        amountLabel: 'Proposed $3,200',
        deliverables: '1x YT Integration',
        avatar: '/images/collabs-hero-studio.jpg',
        initials: 'NA',
      },
      {
        id: 'app-4',
        code: 'APP-4019',
        name: 'Vespera Wellness — 3x Raw UGC Hooks',
        timeAgo: '1 week ago',
        status: 'review',
        statusLabel: 'Under Review',
        amountLabel: 'Proposed $1,200',
        deliverables: '3x UGC Videos',
        initials: 'VW',
      },
    ],
    saved: [
      {
        id: 'saved-solstice',
        brandOrCreator: 'Solstice Botanicals',
        badge: 'Closes in 3 days',
        badgeTone: 'amber',
        title: 'Spring Rituals 2026 — Serum Launch',
        summary: '2x IG Reels + 3x Stories · 60-day usage',
        budgetLabel: '$2,800 – $3,500',
        rateDefault: 3200,
        deadline: 'Jan 18, 2027',
        brief:
          'Create an authentic morning skincare routine featuring the new Vitamin C Dew Serum. Natural daylight aesthetic, 60-day paid social usage rights, and raw vertical clips included.',
        defaultPitch:
          'I can film a sunlit morning bathroom routine highlighting the serum texture and 14-day glow results, plus 3 story frames with a direct link sticker.',
        avatar: '/images/collabs-campaign-set.jpg',
        initials: 'SB',
      },
      {
        id: 'saved-norden',
        brandOrCreator: 'Norden Audio',
        badge: 'Pre-Funded',
        badgeTone: 'emerald',
        title: 'Desk Setup & ANC Studio Headphones',
        summary: '1x YouTube Integration · 30-day usage',
        budgetLabel: '$3,200 fixed',
        rateDefault: 3200,
        deadline: 'Jan 24, 2027',
        brief:
          '60–90 second dedicated mid-roll integration in a calm creative desk setup video. Highlight brushed aluminum build, spatial audio mode, and 40-hour battery life.',
        defaultPitch:
          'I have an upcoming studio desk refresh episode planned for next week—this fits seamlessly into the audio & focus segment.',
        avatar: '/images/collabs-hero-studio.jpg',
        initials: 'NA',
      },
      {
        id: 'saved-atelier',
        brandOrCreator: 'Atelier Lumiere',
        badge: '3 spots left',
        badgeTone: 'neutral',
        title: 'Mineral SPF Travel Edit',
        summary: '1x IG Reel + 1x Editorial Carousel',
        budgetLabel: '$2,000 – $2,600',
        rateDefault: 2400,
        deadline: 'Feb 2, 2027',
        brief:
          'Show how the sheer mineral SPF layers cleanly under makeup during travel. Zero white-cast demonstration in outdoor sunlight required.',
        defaultPitch:
          'I am traveling next weekend and can capture outdoor natural-light application clips showing zero white cast over bare skin and makeup.',
        initials: 'AL',
      },
    ],
  },

  brand: {
    role: 'brand',
    greetingSummary: '1 creator draft ready to approve · 2 new pitches waiting.',
    metrics: {
      primaryLabel: 'Available Campaign Budget',
      primaryAmount: 14500,
      secondaryLabel: 'Pending Release',
      secondaryAmount: 8250,
      activeLabel: 'Active Creators',
      activeCount: 4,
    },
    priorityBanner: {
      eyebrow: 'Review Queue · Due Today',
      title: 'Maya Lin (@mayalin) — Final Draft v3 Ready for Approval ($2,400)',
      ctaLabel: 'Review Draft',
      toastMessage: 'Opened Draft v3 review for Maya Lin.',
    },
    payoutCard: {
      title: 'Campaign Balance',
      badge: 'Verified',
      amount: 14500,
      ctaLabel: 'Manage Payouts',
      toastMessage: 'Opened brand payment authorization settings.',
    },
    labels: {
      navPrimary: 'Overview',
      navExplore: 'Creators',
      navInvites: 'Pitches',
      navApps: 'Sent Offers',
      navSaved: 'Shortlist',
      navPayouts: 'Billing & Payouts',
      exploreHref: '/marketplace',
      exploreCta: 'Find Creators',
      copyLabel: 'Copy Brand Link',
      copyToast: 'Brand campaign link copied to clipboard.',
      tabDeals: 'Active Collabs',
      tabInvites: 'Creator Pitches',
      tabApps: 'Sent Offers',
      tabSaved: 'Shortlist',
      flowTitle: 'How Your Campaign Flow Works',
      flowLabels: [
        { code: '01 · SHORTLIST', title: 'Saved Creators', sub: 'shortlisted' },
        { code: '02 · PITCHES', title: 'Incoming Pitches', sub: 'to review' },
        { code: '03 · OFFERS', title: 'Sent Offers', sub: 'in negotiation' },
        { code: '04 · REVIEW', title: 'Active Collabs', sub: 'in progress' },
        { code: '05 · RELEASE', title: 'Payouts', sub: 'ready →' },
      ],
      sideInvitesTitle: 'New Creator Pitches',
      dealsAllHref: '/brand-deals',
      invitesIntro:
        'Incoming pitches from vetted creators matching your active campaign briefs. Accepting moves the creator to Active Collabs.',
      savedIntro:
        'Shortlisted creators ready to invite to an active brief. Sending an offer moves them to Sent Offers.',
      applyModalTitlePrefix: 'Send Brief Offer',
    },
    deals: [
      {
        id: 'bdeal-maya',
        name: 'Maya Lin (@mayalin)',
        subtitle: '2x IG Reels · Draft v3 Ready',
        status: 'Needs Review',
        statusTone: 'amber',
        amount: 2400,
        avatar: '/images/creator-maya-lin.jpg',
        initials: 'ML',
        href: '/dashboard/collab-flow?dealId=bdeal-maya',
      },
      {
        id: 'bdeal-devon',
        name: 'Devon Brooks (@devonb)',
        subtitle: 'YT Short + Reel · Due Jan 4',
        status: 'In Production',
        statusTone: 'neutral',
        amount: 3450,
        avatar: '/images/creator-devon-brooks.jpg',
        initials: 'DB',
        href: '/dashboard/collab-flow?dealId=bdeal-devon',
      },
      {
        id: 'bdeal-aria',
        name: 'Aria Patel (@ariapatel)',
        subtitle: '3x Story Frames · Completed Dec 21',
        status: 'Paid Out',
        statusTone: 'emerald',
        amount: 2400,
        avatar: '/images/creator-aria-patel.jpg',
        initials: 'AP',
        href: '/dashboard/collab-flow?dealId=bdeal-aria',
      },
    ],
    invitations: [
      {
        id: 'pitch-chloe',
        code: 'PCH-3312',
        brandOrCreator: 'Chloe Park (@chloepark)',
        meta: '4.9 ★ · 5.4% ER',
        title: 'Spring Rituals 2026 — Skincare Routine Pitch',
        quote:
          'I can film a high-retention sunlit GRWM integrating the Barrier Repair Serum with organic hook testing.',
        amount: 2800,
        deliverables: '2x IG Reels + 3x Stories',
        avatar: '/images/creator-chloe-park.jpg',
        initials: 'CP',
        status: 'pending',
      },
      {
        id: 'pitch-tomas',
        code: 'PCH-3298',
        brandOrCreator: 'Tomas Rivera (@tomasr)',
        meta: '4.8 ★ · 4.9% ER',
        title: 'Studio Product Launch — Cinematic Cut Pitch',
        quote:
          'Ready to deliver 4K macro product shots plus 60s narrated walkthrough within 5 business days of delivery.',
        amount: 2200,
        deliverables: '1x YT Short + Raw B-Roll',
        avatar: '/images/creator-tomas-rivera.jpg',
        initials: 'TR',
        status: 'pending',
      },
    ],
    applications: [
      {
        id: 'off-1',
        code: 'OFR-2104',
        name: 'Maya Lin — Barrier Repair Serum Launch',
        timeAgo: '1 day ago',
        status: 'accepted',
        statusLabel: 'Accepted · Active',
        amountLabel: 'Agreed $2,400',
        deliverables: '2x IG Reels + 3x Stories',
        avatar: '/images/creator-maya-lin.jpg',
        initials: 'ML',
      },
      {
        id: 'off-2',
        code: 'OFR-2091',
        name: 'Marcus Vance — Creator Desk Refresh',
        timeAgo: '3 days ago',
        status: 'shortlisted',
        statusLabel: 'Counteroffer',
        amountLabel: 'Offered $3,100',
        deliverables: '1x YT Integration',
        avatar: '/images/creator-marcus-vance.jpg',
        initials: 'MV',
      },
      {
        id: 'off-3',
        code: 'OFR-2077',
        name: 'Chloe Park — Vitamin C Serum Hooks',
        timeAgo: '4 days ago',
        status: 'review',
        statusLabel: 'Awaiting Reply',
        amountLabel: 'Offered $2,600',
        deliverables: '2x TikTok Videos',
        avatar: '/images/creator-chloe-park.jpg',
        initials: 'CP',
      },
      {
        id: 'off-4',
        code: 'OFR-2055',
        name: 'Aria Patel — Holiday Travel Skincare',
        timeAgo: '1 week ago',
        status: 'review',
        statusLabel: 'Awaiting Reply',
        amountLabel: 'Offered $1,900',
        deliverables: '1x IG Reel + Carousel',
        avatar: '/images/creator-aria-patel.jpg',
        initials: 'AP',
      },
    ],
    saved: [
      {
        id: 'sl-marcus',
        brandOrCreator: 'Marcus Vance',
        badge: '5.1× ROAS',
        badgeTone: 'emerald',
        title: 'Tech & Desk Setup Creator · 215K followers',
        summary: 'Clean studio aesthetic · 48h turnaround',
        budgetLabel: '$2,500 – $3,400',
        rateDefault: 2900,
        deadline: 'Jan 20, 2027',
        brief:
          'Invite Marcus to shoot a tactile studio walkthrough highlighting product build quality and daily workflow integration.',
        defaultPitch:
          'We would love to invite you to our upcoming product launch brief with 30-day usage rights and fast milestone approval.',
        avatar: '/images/creator-marcus-vance.jpg',
        initials: 'MV',
      },
      {
        id: 'sl-chloe',
        brandOrCreator: 'Chloe Park',
        badge: '4.9 ★ Rated',
        badgeTone: 'amber',
        title: 'Beauty & Lifestyle Creator · 142K followers',
        summary: 'High-converting daylight UGC & Reels',
        budgetLabel: '$2,000 – $2,800',
        rateDefault: 2400,
        deadline: 'Jan 28, 2027',
        brief:
          'Morning skincare routine featuring natural light close-ups, 3 story frames, and unique tracking link.',
        defaultPitch:
          'Your skincare storytelling aligns closely with our Spring Rituals launch—sending a direct offer for 2 Reels + Stories.',
        avatar: '/images/creator-chloe-park.jpg',
        initials: 'CP',
      },
      {
        id: 'sl-tomas',
        brandOrCreator: 'Tomas Rivera',
        badge: 'Zero Issues',
        badgeTone: 'neutral',
        title: 'Editorial Product Filmmaker · 98K followers',
        summary: 'Macro studio shots · 100% on-time',
        budgetLabel: '$1,800 – $2,500',
        rateDefault: 2200,
        deadline: 'Feb 5, 2027',
        brief:
          'Short cinematic launch video plus 5 raw vertical B-roll clips licensed for paid social testing.',
        defaultPitch:
          'Would love to book you for our February drop—happy to flex deliverables based on your studio schedule.',
        avatar: '/images/creator-tomas-rivera.jpg',
        initials: 'TR',
      },
    ],
  },
};

/* -------------------------------------------------------------------------- */
/*                     AUTH & ONBOARDING MOCK BUILDERS                        */
/* -------------------------------------------------------------------------- */

export function buildMockSignInProfile(input: SignInInput): JoinedUserProfile {
  const email = input.email.toLowerCase();
  const localPart = email.split('@')[0] || 'member';
  const isBrand =
    email.includes('brand') ||
    email.includes('growth') ||
    email.includes('team') ||
    email.includes('solstice');

  const derivedName = localPart
    .split(/[._-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');

  return {
    role: isBrand ? 'brand' : 'creator',
    name: derivedName || (isBrand ? 'Claire Vance' : 'Maya Lin'),
    email,
    handleOrCompany: isBrand
      ? 'Solstice Skincare'
      : `@${localPart.replace(/[^a-z0-9]/gi, '') || 'creator'}`,
    emailVerified: true,
    verificationStatus: 'in_review',
    verificationCaseId: 'VRF-4821',
    igHandle: isBrand ? undefined : localPart.replace(/[^a-z0-9]/gi, '') || 'mayalin',
    ytHandle: isBrand ? undefined : `${localPart.replace(/[^a-z0-9]/gi, '') || 'maya'}film`,
    brandWebsite: isBrand ? 'https://solsticeskin.co' : undefined,
    joinedAt: new Date().toISOString(),
  };
}

export function buildMockRegistrationResult(
  data: RegisterCreatorInput | RegisterBrandInput
): {
  profile: JoinedUserProfile;
  verificationRequired: boolean;
  nextRoute: string;
  message: string;
} {
  const caseId = `VRF-${Math.floor(4000 + Math.random() * 5999)}`;

  if (data.role === 'creator') {
    const cleanHandle = data.handle.replace(/^@+/, '');
    return {
      verificationRequired: true,
      nextRoute: '/onboarding/creator',
      message: 'Creator account created. Redirecting to onboarding.',
      profile: {
        role: 'creator',
        name: data.name,
        email: data.email,
        handleOrCompany: data.handle,
        niche: data.niche,
        connectedSocials: data.connectedSocials,
        igHandle: cleanHandle,
        emailVerified: false,
        verificationStatus: 'unsubmitted',
        verificationCaseId: caseId,
        joinedAt: new Date().toISOString(),
      },
    };
  }

  return {
    verificationRequired: true,
    nextRoute: '/onboarding/brand',
    message: 'Brand workspace created. Redirecting to onboarding.',
    profile: {
      role: 'brand',
      name: data.name,
      email: data.email,
      handleOrCompany: data.name,
      niche: data.category,
      brandWebsite: data.website.startsWith('http')
        ? data.website
        : `https://${data.website}`,
      brandBudget: data.budget,
      emailVerified: false,
      verificationStatus: 'unsubmitted',
      verificationCaseId: caseId,
      joinedAt: new Date().toISOString(),
    },
  };
}

export function buildMockCreatorHandlesResult(data: CreatorHandlesInput) {
  const query = new URLSearchParams({
    ig: data.igHandle,
    name: data.name,
  });
  if (data.ytHandle) query.set('yt', data.ytHandle);

  return {
    name: data.name,
    niche: data.niche,
    igHandle: data.igHandle,
    ytHandle: data.ytHandle,
    nextRoute: `/onboarding/creator/sync?${query.toString()}`,
  };
}

export function buildMockSyncedChannel(
  input: SyncSocialChannelInput
): SyncedChannelMetrics {
  const { platform, handle } = input;
  const seed = handle.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);

  const metricsByPlatform = {
    instagram: [
      { label: 'Followers', value: `${(110 + (seed % 85)).toLocaleString()},400` },
      {
        label: 'Engagement',
        value: `${(4.1 + (seed % 18) / 10).toFixed(1)}% ER`,
        tone: 'emerald' as const,
      },
      { label: 'Avg Reel Views', value: `${(28 + (seed % 26)).toFixed(1)}K` },
      { label: 'Top Audience', value: 'US · 68%' },
    ],
    youtube: [
      { label: 'Subscribers', value: `${(32 + (seed % 42)).toLocaleString()},200` },
      {
        label: 'Avg Engagement',
        value: `${(5.2 + (seed % 16) / 10).toFixed(1)}% ER`,
        tone: 'emerald' as const,
      },
      { label: 'Avg Short Views', value: `${(40 + (seed % 34)).toFixed(1)}K` },
    ],
    tiktok: [
      { label: 'Followers', value: `${(88 + (seed % 90)).toLocaleString()},000` },
      {
        label: 'Engagement',
        value: `${(5.6 + (seed % 20) / 10).toFixed(1)}% ER`,
        tone: 'emerald' as const,
      },
      { label: 'Avg Video Views', value: `${(64 + (seed % 45)).toFixed(1)}K` },
    ],
  };

  return {
    platform,
    handle,
    connected: true,
    lastSyncedAt: new Date().toISOString(),
    metrics: metricsByPlatform[platform],
  };
}

export function buildMockBrandOnboardingResult(data: BrandOnboardingInput) {
  const normalizedUrl = data.websiteUrl.startsWith('http')
    ? data.websiteUrl
    : `https://${data.websiteUrl}`;
  const caseId = `VRF-${Math.floor(4000 + Math.random() * 5999)}`;

  return {
    caseId,
    verificationStatus: 'in_review' as const,
    companyName: data.companyName,
    websiteUrl: normalizedUrl,
    industry: data.industry,
    monthlyBudget: data.monthlyBudget,
    ein: data.ein,
    bio: data.bio,
    nextRoute: `/onboarding/status?role=brand&caseId=${encodeURIComponent(caseId)}`,
  };
}

export function buildMockVerificationStatus(params: {
  role: 'creator' | 'brand';
  status?: 'in_review' | 'approved';
  email?: string;
  handle?: string;
  caseId?: string;
}): VerificationStatusPayload {
  const role = params.role === 'brand' ? 'brand' : 'creator';
  const status = params.status === 'approved' ? 'approved' : 'in_review';
  const email =
    params.email ||
    (role === 'brand' ? 'growth@solsticeskin.co' : 'maya@atelierlin.co');
  const handle =
    params.handle || (role === 'brand' ? 'solsticeskin.co' : '@mayalin');
  const caseId = params.caseId || 'VRF-4821';
  const submittedDate = new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
  const isApproved = status === 'approved';

  const checklist: VerificationChecklistItem[] =
    role === 'brand'
      ? [
          {
            id: 'email',
            title: 'Work email confirmed',
            subtitle: email,
            status: 'completed',
            badge: 'Completed',
          },
          {
            id: 'company',
            title: 'Company profile & website verified',
            subtitle: handle,
            status: 'completed',
            badge: 'Completed',
          },
          {
            id: 'billing',
            title: 'Business EIN & billing details submitted',
            subtitle: `Submitted ${submittedDate}`,
            status: 'submitted',
            badge: 'Submitted',
          },
          {
            id: 'review',
            title: 'Trust & Safety manual review',
            subtitle: isApproved
              ? 'Approved by Collabs Trust & Safety'
              : 'Verifying domain ownership & payment readiness',
            status: isApproved ? 'approved' : 'in_review',
            badge: isApproved ? 'Approved' : 'In Review',
          },
        ]
      : [
          {
            id: 'email',
            title: 'Email address confirmed',
            subtitle: email,
            status: 'completed',
            badge: 'Completed',
          },
          {
            id: 'socials',
            title: 'Social channels & portfolio synced',
            subtitle: `${handle} · Instagram & YouTube`,
            status: 'completed',
            badge: 'Completed',
          },
          {
            id: 'identity',
            title: 'Identity & payout details submitted',
            subtitle: `Submitted ${submittedDate}`,
            status: 'submitted',
            badge: 'Submitted',
          },
          {
            id: 'review',
            title: 'Trust & Safety manual review',
            subtitle: isApproved
              ? 'Approved by Collabs Trust & Safety'
              : 'Verifying engagement authenticity & payout readiness',
            status: isApproved ? 'approved' : 'in_review',
            badge: isApproved ? 'Approved' : 'In Review',
          },
        ];

  return {
    caseId,
    status,
    role,
    title: isApproved ? 'Account verified & active' : 'Verification in review',
    subtitle: isApproved
      ? role === 'brand'
        ? 'You can now publish briefs and collaborate with vetted creators.'
        : 'You can now apply to campaigns and receive milestone payouts.'
      : 'Estimated review time: under 24 hours',
    checklist,
  };
}

/* -------------------------------------------------------------------------- */
/*                  VISUAL PORTFOLIO PROFILE DUMMY DATA                       */
/* -------------------------------------------------------------------------- */

export interface ProfileHighlight {
  id: string;
  label: string;
  category: string;
  kind: 'image' | 'stat';
  image?: string;
  statText?: string;
  tone?: 'neutral' | 'emerald';
  action?: 'filter' | 'rates' | 'reviews';
}

export interface ProfilePin {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  badgeLeft: string;
  badgeRight?: string;
  price?: string;
  image: string;
  heightClass: string;
  deliverables: string;
  description: string;
  campaignDate: string;
}

export type ProfilePackageCategory = 'video' | 'stills' | 'addon';
export type ProfilePackageIcon = 'film' | 'stories' | 'youtube' | 'camera' | 'bolt' | 'shield';

export interface ProfilePackage {
  id: string;
  label: string;
  title: string;
  category: ProfilePackageCategory;
  icon: ProfilePackageIcon;
  badge?: string;
  badgeTone?: 'emerald' | 'neutral';
  description: string;
  price: string;
  priceNum: number;
  unit: string;
  turnaround: string;
  meta: string[];
  ctaLabel: string;
}

export type ProfileReviewCategory = 'skincare' | 'tech' | 'home';

export interface ProfileReview {
  id: string;
  author: string;
  company: string;
  initials: string;
  category: ProfileReviewCategory;
  campaign: string;
  rating: string;
  quote: string;
  verified: boolean;
  tags: string[];
}

export interface ProfilePortfolioData {
  role: 'creator' | 'brand';
  handle: string;
  displayName: string;
  location: string;
  avatar: string;
  ratingBadge: string;
  reliabilityBadge: string;
  primaryCta: string;
  primaryCtaDone: string;
  secondaryCta: string;
  bio: string;
  stats: Array<{ value: string; label: string }>;
  highlights: ProfileHighlight[];
  tabs: {
    gridLabel: string;
    packagesLabel: string;
    reviewsLabel: string;
  };
  pins: ProfilePin[];
  packagesNote: string;
  packageFilters: Array<{ id: 'all' | ProfilePackageCategory; label: string }>;
  packages: ProfilePackage[];
  reviewsSummary: {
    heading: string;
    badge: string;
    overallScore: string;
    totalCount: string;
    subtitle: string;
    onTimeDelivery: string;
    wouldRehire: string;
    wouldRehireLabel: string;
    avgResponseTime: string;
  };
  reviewFilters: Array<{ id: 'all' | ProfileReviewCategory; label: string }>;
  reviews: ProfileReview[];
}

export const MOCK_PROFILE_PORTFOLIOS: Record<'creator' | 'brand', ProfilePortfolioData> = {
  creator: {
    role: 'creator',
    handle: '@mayalin',
    displayName: 'Maya Lin',
    location: 'Brooklyn, NY',
    avatar: '/images/creator-maya-lin.jpg',
    ratingBadge: '4.95 ★',
    reliabilityBadge: '100% On-Time',
    primaryCta: 'Book / Invite',
    primaryCtaDone: 'Invite Sent ✓',
    secondaryCta: 'Message',
    bio: 'Beauty, Skincare & Analog Film Creator. Direct-to-brand short-form storytelling shot on 35mm and cinema glass. 19 verified brand reviews.',
    stats: [
      { value: '24', label: 'brand collabs' },
      { value: '286K', label: 'total reach' },
      { value: '5.1%', label: 'avg. engagement' },
      { value: '$950+', label: 'starting rate' },
    ],
    highlights: [
      {
        id: 'hl-all',
        label: 'All Pins',
        category: 'all',
        kind: 'image',
        image: '/images/creator-maya-lin.jpg',
        action: 'filter',
      },
      {
        id: 'hl-skincare',
        label: 'Skincare',
        category: 'skincare',
        kind: 'image',
        image: '/images/collabs-campaign-set.jpg',
        action: 'filter',
      },
      {
        id: 'hl-tech',
        label: 'Tech & Audio',
        category: 'tech',
        kind: 'image',
        image: '/images/collabs-hero-studio.jpg',
        action: 'filter',
      },
      {
        id: 'hl-home',
        label: 'Home & Film',
        category: 'home',
        kind: 'image',
        image: '/images/creator-chloe-park.jpg',
        action: 'filter',
      },
      {
        id: 'hl-rates',
        label: 'Rate Card',
        category: 'rates',
        kind: 'stat',
        statText: '$2.4K',
        tone: 'neutral',
        action: 'rates',
      },
      {
        id: 'hl-reviews',
        label: 'Reviews',
        category: 'reviews',
        kind: 'stat',
        statText: '4.95★',
        tone: 'emerald',
        action: 'reviews',
      },
    ],
    tabs: {
      gridLabel: 'Lookbook & Reels',
      packagesLabel: 'Packages',
      reviewsLabel: 'Brand Reviews (19)',
    },
    pins: [
      {
        id: 'pin-solstice',
        category: 'skincare',
        title: 'Solstice Skincare — Vitamin C Ritual',
        subtitle: '5.2% ER · 1,840 link clicks',
        badgeLeft: 'IG REEL · 412K VIEWS',
        badgeRight: '2.4x ROAS',
        price: '$2,400',
        image: '/images/collabs-campaign-set.jpg',
        heightClass: 'h-[340px]',
        deliverables: '1x IG Reel + 3x Story Frames',
        description:
          'Sunlit morning skincare editorial showcasing serum texture, natural light glow, and 14-day hydration results with 60-day paid social usage.',
        campaignDate: 'Dec 2026',
      },
      {
        id: 'pin-norden',
        category: 'tech',
        title: 'Norden Audio — ANC Desk Setup',
        subtitle: '4.9% ER · 920 conversions',
        badgeLeft: 'YT SHORT · 268K',
        price: '$3,200',
        image: '/images/collabs-hero-studio.jpg',
        heightClass: 'h-[230px]',
        deliverables: '1x YT Short + Raw B-Roll',
        description:
          'Calm studio desk-setup integration highlighting brushed aluminum acoustics, spatial audio toggle, and 40-hour battery life.',
        campaignDate: 'Nov 2026',
      },
      {
        id: 'pin-atelier',
        category: 'skincare',
        title: 'Atelier Lumiere — Daylight SPF',
        subtitle: '6.4% ER · 3,100 saves',
        badgeLeft: '35MM CAROUSEL',
        image: '/images/creator-aria-patel.jpg',
        heightClass: 'h-[360px]',
        deliverables: '1x Editorial Carousel + Raw Stills',
        description:
          'Zero white-cast outdoor demonstration shot on 35mm film grain for organic Pinterest and Instagram saves.',
        campaignDate: 'Nov 2026',
      },
      {
        id: 'pin-kanso',
        category: 'home',
        title: 'Kanso Home — Kyoto Pour-Over',
        subtitle: '6.1% ER · 1,120 saves',
        badgeLeft: 'TIKTOK · 185K',
        price: '$1,850',
        image: '/images/creator-chloe-park.jpg',
        heightClass: 'h-[290px]',
        deliverables: '2x TikTok Videos',
        description:
          'Tactile morning coffee ritual centered on hand-glazed stoneware and quiet ASMR brewing sound design.',
        campaignDate: 'Oct 2026',
      },
      {
        id: 'pin-studio',
        category: 'home',
        title: 'Brooklyn Natural-Light Studio',
        subtitle: 'Cinema glass · Raw + Graded delivery',
        badgeLeft: 'BEHIND THE LENS',
        image: '/images/creator-tomas-rivera.jpg',
        heightClass: 'h-[240px]',
        deliverables: 'Studio Shoot Setup',
        description:
          'South-facing natural light loft equipped with 35mm analog stills, FX3 cinema glass, and calibrated color-grading pipeline.',
        campaignDate: 'Always On',
      },
      {
        id: 'pin-ugc',
        category: 'tech',
        title: '3x Paid-Social Hooks + Whitelisting',
        subtitle: 'Delivered 2 days early · Zero reshoots',
        badgeLeft: 'UGC AD PACK',
        image: '/images/creator-devon-brooks.jpg',
        heightClass: 'h-[310px]',
        deliverables: '3x Hook Variations + 30-Day Rights',
        description:
          'Modular vertical ad hooks designed for rapid Meta and TikTok A/B testing with clean captions and voiceover.',
        campaignDate: 'Oct 2026',
      },
    ],
    packagesNote: 'All deliverables include 1 revision round',
    packageFilters: [
      { id: 'all', label: 'All Packages (6)' },
      { id: 'video', label: 'Short-Form Video' },
      { id: 'stills', label: 'Stories & Stills' },
      { id: 'addon', label: 'Licensing & Add-Ons' },
    ],
    packages: [
      {
        id: 'pkg-reel',
        label: 'IG Reel / TikTok',
        title: 'IG Reel / TikTok — 30–60s Product Story',
        category: 'video',
        icon: 'film',
        badge: 'MOST BOOKED',
        badgeTone: 'emerald',
        description:
          'Full concepting, natural-light 35mm/cinema shoot, editing, color grade, and organic posting to @mayalin.',
        price: '$2,400',
        priceNum: 2400,
        unit: 'per deliverable',
        turnaround: '5–7 day turnaround',
        meta: ['1 concept + 1 revision', '4K vertical + clean raw clips'],
        ctaLabel: 'Select Package',
      },
      {
        id: 'pkg-story',
        label: '3-Frame Story Set',
        title: '3-Frame Story Set — Unboxing & Link Sticker',
        category: 'stills',
        icon: 'stories',
        badge: 'FAST TURNAROUND',
        badgeTone: 'neutral',
        description:
          'Casual first-impression sequence with custom UTM link sticker, product close-ups, and 24-hour story analytics.',
        price: '$950',
        priceNum: 950,
        unit: 'per story set',
        turnaround: '48h turnaround',
        meta: ['3x 15s frames', 'Custom CTA link'],
        ctaLabel: 'Select Package',
      },
      {
        id: 'pkg-yt',
        label: 'YouTube Integration',
        title: 'YouTube Dedicated Integration — 60–90s',
        category: 'video',
        icon: 'youtube',
        description:
          'In-depth studio segment woven into a flagship lifestyle or tech vlog, with pinned comment and description tracking.',
        price: '$3,200',
        priceNum: 3200,
        unit: 'per integration',
        turnaround: '7–10 day turnaround',
        meta: ['Pinned comment + UTM', '30-day performance report'],
        ctaLabel: 'Select Package',
      },
      {
        id: 'pkg-film',
        label: '35mm Film Carousel',
        title: '35mm Film Carousel — 5 Editorial Stills',
        category: 'stills',
        icon: 'camera',
        description:
          'Analog 35mm daylight product photography delivered as a 5-slide IG carousel plus high-res crops for web & email.',
        price: '$1,650',
        priceNum: 1650,
        unit: 'per 5-photo set',
        turnaround: '5 day turnaround',
        meta: ['5 high-res scans', 'Organic + web crops'],
        ctaLabel: 'Select Package',
      },
      {
        id: 'pkg-ugc',
        label: '3x Ad Hooks Pack',
        title: '3x Paid-Social Ad Hooks + UGC Cutdowns',
        category: 'video',
        icon: 'bolt',
        description:
          'Performance-oriented UGC pack with 3 distinct 3-second opening hooks, body demo, and 9:16 + 4:5 exports.',
        price: '$2,850',
        priceNum: 2850,
        unit: 'per ad bundle',
        turnaround: '5 day turnaround',
        meta: ['3 hook variations', '9:16 & 4:5 ad-ready'],
        ctaLabel: 'Select Package',
      },
      {
        id: 'pkg-wl',
        label: '30-Day Whitelisting',
        title: '30-Day Paid Whitelisting & Spark Ads',
        category: 'addon',
        icon: 'shield',
        description:
          'Grant your paid-social team whitelisting / Spark Ad permissions to boost organic creator posts under @mayalin.',
        price: '+$600',
        priceNum: 600,
        unit: 'per 30 days',
        turnaround: 'Instant activation',
        meta: ['Meta + TikTok Spark', '30-day license'],
        ctaLabel: 'Add to Brief',
      },
    ],
    reviewsSummary: {
      heading: 'Verified Brand Reviews (19)',
      badge: '4.95 ★ · 100% Would Rehire',
      overallScore: '4.95',
      totalCount: '19',
      subtitle: 'Across 19 verified collabs',
      onTimeDelivery: '100%',
      wouldRehire: '100%',
      wouldRehireLabel: 'Would Rehire',
      avgResponseTime: '< 3 hrs',
    },
    reviewFilters: [
      { id: 'all', label: 'All Reviews (19)' },
      { id: 'skincare', label: 'Beauty & Skincare' },
      { id: 'tech', label: 'Tech & Audio' },
      { id: 'home', label: 'Home & Lifestyle' },
    ],
    reviews: [
      {
        id: 'rev-solstice',
        author: 'Solstice Skincare · 5.0 ★',
        company: 'Solstice Skincare',
        initials: 'SS',
        category: 'skincare',
        campaign: 'Vitamin C Ritual — IG Reel · Nov 2026',
        rating: '5.0',
        verified: true,
        quote:
          'Lighting and pacing outperformed our studio-shot ads by 2.4x ROAS. Maya nailed the morning skincare ritual tone on the first cut and delivered two days early.',
        tags: ['2.4x ROAS', 'Delivered 2 days early', 'Zero reshoots'],
      },
      {
        id: 'rev-norden',
        author: 'Norden Audio · 5.0 ★',
        company: 'Norden Audio',
        initials: 'NA',
        category: 'tech',
        campaign: 'ANC Desk Setup — YouTube Short · Oct 2026',
        rating: '5.0',
        verified: true,
        quote:
          'Reads technical product briefs thoroughly while keeping delivery natural and conversational. Sound design and desk framing drove 920 tracked conversions in week one.',
        tags: ['920 conversions', '268K views'],
      },
      {
        id: 'rev-kanso',
        author: 'Kanso Home · 4.9 ★',
        company: 'Kanso Home',
        initials: 'KH',
        category: 'home',
        campaign: 'Kyoto Pour-Over — TikTok · Sep 2026',
        rating: '4.9',
        verified: true,
        quote:
          'Editorial 35mm warmth matched our ceramics immediately. Communication was effortless and we already booked her for our spring tableware launch.',
        tags: ['Repeat brand', '1,120 saves'],
      },
      {
        id: 'rev-atelier',
        author: 'Atelier Lumiere · 5.0 ★',
        company: 'Atelier Lumiere',
        initials: 'AL',
        category: 'skincare',
        campaign: 'Daylight SPF — 35mm Carousel · Aug 2026',
        rating: '5.0',
        verified: true,
        quote:
          'Her 35mm film stills gave our SPF launch a magazine-grade look we now use across our homepage hero and paid social.',
        tags: ['6.4% ER', '3,100 saves'],
      },
      {
        id: 'rev-oura',
        author: 'Oura Wellness · 4.9 ★',
        company: 'Oura Wellness',
        initials: 'OW',
        category: 'tech',
        campaign: 'Sleep & Recovery — 3x Ad Hooks · Jul 2026',
        rating: '4.9',
        verified: true,
        quote:
          'Cleanest raw footage handoff we have received from a creator. All three opening hooks tested in the top 10% of our Q3 Meta account.',
        tags: ['Top 10% Meta CPA', 'Whitelisted 60d'],
      },
    ],
  },

  brand: {
    role: 'brand',
    handle: '@solsticeskin',
    displayName: 'Solstice Skincare',
    location: 'Los Angeles, CA',
    avatar: '/images/collabs-campaign-set.jpg',
    ratingBadge: '4.92 ★',
    reliabilityBadge: 'Fast Approval',
    primaryCta: 'Pitch Campaign',
    primaryCtaDone: 'Pitch Sent ✓',
    secondaryCta: 'Message Team',
    bio: 'Clean botanical skincare formulated in Los Angeles. Commissioning authentic morning routine storytelling, 35mm product stills, and UGC hooks.',
    stats: [
      { value: '18', label: 'active briefs' },
      { value: '42', label: 'creators hired' },
      { value: '24h', label: 'avg. approval' },
      { value: '$14.5K', label: 'monthly budget' },
    ],
    highlights: [
      {
        id: 'bhl-all',
        label: 'All Briefs',
        category: 'all',
        kind: 'image',
        image: '/images/collabs-campaign-set.jpg',
        action: 'filter',
      },
      {
        id: 'bhl-skincare',
        label: 'Serums',
        category: 'skincare',
        kind: 'image',
        image: '/images/creator-maya-lin.jpg',
        action: 'filter',
      },
      {
        id: 'bhl-tech',
        label: 'UGC Ads',
        category: 'tech',
        kind: 'image',
        image: '/images/creator-devon-brooks.jpg',
        action: 'filter',
      },
      {
        id: 'bhl-home',
        label: 'Editorial',
        category: 'home',
        kind: 'image',
        image: '/images/creator-aria-patel.jpg',
        action: 'filter',
      },
      {
        id: 'bhl-rates',
        label: 'Budgets',
        category: 'rates',
        kind: 'stat',
        statText: '$3.5K',
        tone: 'neutral',
        action: 'rates',
      },
      {
        id: 'bhl-reviews',
        label: 'Reviews',
        category: 'reviews',
        kind: 'stat',
        statText: '4.92★',
        tone: 'emerald',
        action: 'reviews',
      },
    ],
    tabs: {
      gridLabel: 'Campaign Lookbook',
      packagesLabel: 'Open Budgets',
      reviewsLabel: 'Creator Reviews (28)',
    },
    pins: [
      {
        id: 'bpin-1',
        category: 'skincare',
        title: 'Spring Rituals 2026 — Serum Launch',
        subtitle: 'Closes in 3 days · 60-day usage',
        badgeLeft: 'OPEN BRIEF',
        badgeRight: 'Pre-Funded',
        price: '$3,200',
        image: '/images/collabs-campaign-set.jpg',
        heightClass: 'h-[340px]',
        deliverables: '2x IG Reels + 3x Stories',
        description:
          'Morning routine highlighting Vitamin C Dew Serum texture in natural daylight. Includes raw vertical clips for paid social.',
        campaignDate: 'Jan 2027',
      },
      {
        id: 'bpin-2',
        category: 'tech',
        title: 'Barrier Repair — 3x UGC Hooks',
        subtitle: '48h turnaround · Whitelisting optional',
        badgeLeft: 'UGC AD BRIEF',
        price: '$1,850',
        image: '/images/creator-devon-brooks.jpg',
        heightClass: 'h-[230px]',
        deliverables: '3x Hook Variations',
        description:
          'High-retention problem/solution hooks shot on smartphone with natural indoor lighting.',
        campaignDate: 'Jan 2027',
      },
      {
        id: 'bpin-3',
        category: 'home',
        title: 'Mineral SPF — Travel Lookbook',
        subtitle: '35mm aesthetic · Zero white-cast demo',
        badgeLeft: 'EDITORIAL',
        image: '/images/creator-aria-patel.jpg',
        heightClass: 'h-[360px]',
        deliverables: '1x Carousel + 1x Reel',
        description:
          'Outdoor sunlight application showing seamless finish under everyday makeup.',
        campaignDate: 'Feb 2027',
      },
      {
        id: 'bpin-4',
        category: 'skincare',
        title: 'Evening Wind-Down Series',
        subtitle: 'Calm pacing · ASMR skincare audio',
        badgeLeft: 'RECENT COLLAB',
        price: '$2,400',
        image: '/images/creator-maya-lin.jpg',
        heightClass: 'h-[290px]',
        deliverables: '1x IG Reel + 1x TikTok',
        description:
          'Featured collab with Maya Lin achieving 2.4x ROAS on Meta launch week.',
        campaignDate: 'Dec 2026',
      },
      {
        id: 'bpin-5',
        category: 'home',
        title: 'Brand Creative Direction Board',
        subtitle: 'Warm neutrals · Daylight minimalist',
        badgeLeft: 'STYLE GUIDE',
        image: '/images/collabs-hero-studio.jpg',
        heightClass: 'h-[240px]',
        deliverables: 'Visual Reference',
        description:
          'Core aesthetic moodboard covering framing, skin-tone accuracy, and caption typography.',
        campaignDate: 'Q1 2027',
      },
      {
        id: 'bpin-6',
        category: 'tech',
        title: 'Creator Studio Unboxings',
        subtitle: 'Macro shots · Textured packaging',
        badgeLeft: 'OPEN BRIEF',
        image: '/images/creator-tomas-rivera.jpg',
        heightClass: 'h-[310px]',
        deliverables: '1x YT Short + B-Roll',
        description:
          'Clean tactile unboxing of our refillable frosted-glass bottle system.',
        campaignDate: 'Feb 2027',
      },
    ],
    packagesNote: 'Budgets are pre-authorized before shooting starts',
    packageFilters: [
      { id: 'all', label: 'All Budgets (4)' },
      { id: 'video', label: 'Video Briefs' },
      { id: 'stills', label: 'Stories & Stills' },
      { id: 'addon', label: 'Usage Add-Ons' },
    ],
    packages: [
      {
        id: 'bpkg-reel',
        label: 'Hero IG Reel Brief',
        title: 'Hero IG Reel — Morning Skincare Routine',
        category: 'video',
        icon: 'film',
        badge: 'PRE-FUNDED',
        badgeTone: 'emerald',
        description:
          'Commissioning sunlit 30–60s morning routines featuring our Vitamin C Dew Serum with authentic texture close-ups.',
        price: '$2,400–$3,500',
        priceNum: 2800,
        unit: 'per creator',
        turnaround: '7 day draft window',
        meta: ['1x IG Reel + 3x Stories', '60-day organic usage'],
        ctaLabel: 'Select Brief',
      },
      {
        id: 'bpkg-story',
        label: 'Story Launch Set',
        title: 'Story Launch Set — Unboxing & Link Sticker',
        category: 'stills',
        icon: 'stories',
        badge: 'FAST APPROVAL',
        badgeTone: 'neutral',
        description:
          'Three vertical frames sharing first impressions of our frosted-glass refill system with direct UTM link sticker.',
        price: '$950',
        priceNum: 950,
        unit: 'per story set',
        turnaround: '24h review turnaround',
        meta: ['3x 15s frames', 'Product shipped free'],
        ctaLabel: 'Select Brief',
      },
      {
        id: 'bpkg-ugc',
        label: '3x Raw UGC Hooks',
        title: '3x Raw UGC Hooks — Paid Social Testing',
        category: 'video',
        icon: 'bolt',
        description:
          'Problem/solution smartphone hooks ready for Meta & TikTok A/B creative testing. No organic posting required.',
        price: '$1,500',
        priceNum: 1500,
        unit: 'per hook bundle',
        turnaround: '5 day delivery',
        meta: ['3x hook cuts', 'Clean raw clips included'],
        ctaLabel: 'Select Brief',
      },
      {
        id: 'bpkg-wl',
        label: 'Whitelisting Add-On',
        title: '30-Day Paid Whitelisting & Usage Extension',
        category: 'addon',
        icon: 'shield',
        description:
          'Optional paid-social amplification license allowing Solstice Skincare to run Spark Ads from top-performing posts.',
        price: '+$600',
        priceNum: 600,
        unit: 'per 30 days',
        turnaround: 'Optional add-on',
        meta: ['Meta + TikTok Spark', 'Renewable monthly'],
        ctaLabel: 'Add to Pitch',
      },
    ],
    reviewsSummary: {
      heading: 'Verified Creator Reviews (28)',
      badge: '4.92 ★ · Pays On Time',
      overallScore: '4.92',
      totalCount: '28',
      subtitle: 'Across 28 creator collabs',
      onTimeDelivery: '100%',
      wouldRehire: '96%',
      wouldRehireLabel: 'Would Work Again',
      avgResponseTime: '< 4 hrs',
    },
    reviewFilters: [
      { id: 'all', label: 'All Reviews (28)' },
      { id: 'skincare', label: 'Skincare Collabs' },
      { id: 'tech', label: 'UGC & Paid Ads' },
      { id: 'home', label: 'Editorial Stills' },
    ],
    reviews: [
      {
        id: 'brev-1',
        author: 'Maya Lin · 5.0 ★',
        company: 'Maya Lin (@mayalin)',
        initials: 'ML',
        category: 'skincare',
        campaign: 'Vitamin C Ritual — IG Reel · Dec 2026',
        rating: '5.0',
        verified: true,
        quote:
          'Clear creative brief, super respectful feedback, and milestone payout released the exact same afternoon draft v2 was approved.',
        tags: ['Same-day payout', 'Clear brief'],
      },
      {
        id: 'brev-2',
        author: 'Chloe Park · 5.0 ★',
        company: 'Chloe Park (@chloepark)',
        initials: 'CP',
        category: 'home',
        campaign: 'Spring Editorial — 35mm Stills · Nov 2026',
        rating: '5.0',
        verified: true,
        quote:
          'One of the easiest skincare teams to shoot for—zero micromanagement, thoughtful notes, and fast draft sign-off.',
        tags: ['Zero reshoots', 'Repeat partner'],
      },
      {
        id: 'brev-3',
        author: 'Devon Brooks · 4.8 ★',
        company: 'Devon Brooks (@devonb)',
        initials: 'DB',
        category: 'tech',
        campaign: 'Barrier Repair — 3x UGC Hooks · Oct 2026',
        rating: '4.8',
        verified: true,
        quote:
          'Product shipped quickly with helpful talking points and realistic timelines. Happy to keep working together each quarter.',
        tags: ['Fast shipping', 'Q1 booked'],
      },
    ],
  },
};

/* -------------------------------------------------------------------------- */
/*                       HELP & SUPPORT DUMMY DATA                            */
/* -------------------------------------------------------------------------- */

export type HelpTopicId = 'all' | 'payouts' | 'campaigns' | 'disputes';

export interface HelpTopicCard {
  id: HelpTopicId;
  title: string;
  subtitle: string;
}

export interface HelpFaqItem {
  id: string;
  category: Exclude<HelpTopicId, 'all'>;
  question: string;
  answer: string;
}

export interface SupportTicketItem {
  id: string;
  code: string;
  subject: string;
  topic: string;
  updatedLabel: string;
  status: 'open' | 'in_review' | 'resolved';
  statusLabel: string;
  dealId?: string;
}

export interface HelpSupportPayload {
  title: string;
  subtitle: string;
  responseBadge: string;
  searchPlaceholder: string;
  topics: HelpTopicCard[];
  requestTopics: string[];
  faqs: HelpFaqItem[];
  tickets: SupportTicketItem[];
}

export const MOCK_HELP_SUPPORT: HelpSupportPayload = {
  title: 'Help & Support',
  subtitle:
    'Search milestone payout policies, campaign workflows, or open a ticket with our trust & safety team.',
  responseBadge: 'Avg. response under 2 hrs',
  searchPlaceholder:
    'Search guides, payout rules, release timelines, or dispute policies...',
  topics: [
    {
      id: 'all',
      title: 'All Topics',
      subtitle: 'Browse full knowledge base',
    },
    {
      id: 'payouts',
      title: 'Payouts & Milestones',
      subtitle: 'Bank transfers & W-9 forms',
    },
    {
      id: 'campaigns',
      title: 'Campaigns & Briefs',
      subtitle: 'Revisions & usage rights',
    },
    {
      id: 'disputes',
      title: 'Disputes & Safety',
      subtitle: 'Mediation & account reports',
    },
  ],
  requestTopics: [
    'Payouts & Milestones',
    'Campaigns & Briefs',
    'Disputes & Safety',
    'Account & Verification',
  ],
  faqs: [
    {
      id: 'faq-payout-timing',
      category: 'payouts',
      question: 'When are milestone funds released after deliverable approval?',
      answer:
        'Once the brand marks your final deliverable as approved (or 72 hours after submission without revision requests), Collabs automatically releases the payout to your connected bank account.',
    },
    {
      id: 'faq-revisions',
      category: 'campaigns',
      question: 'How many revision rounds are included in standard briefs?',
      answer:
        'Every standard Collabs brief includes up to 2 rounds of creative revisions aligned with the original brief. Additional reshoots or scope changes require an add-on milestone.',
    },
    {
      id: 'faq-unresponsive',
      category: 'disputes',
      question: 'What happens if a brand or creator stops responding mid-campaign?',
      answer:
        'Open a dispute ticket referencing the Deal ID. Our mediation team reviews timestamped chat logs and draft uploads within 24 hours to determine pro-rata milestone release or refund.',
    },
    {
      id: 'faq-tax',
      category: 'payouts',
      question: 'Does Collabs issue annual 1099-NEC / tax summaries?',
      answer:
        'Yes. Quarterly payout statements are generated in your payout settings, and annual tax forms are delivered to eligible creators by January 31.',
    },
  ],
  tickets: [
    {
      id: 'tkt-4092',
      code: 'TKT-4092',
      subject: 'Payout release timing for DEAL-8790',
      topic: 'Payouts & Milestones',
      updatedLabel: 'Updated 3h ago',
      status: 'in_review',
      statusLabel: 'In Review',
      dealId: 'DEAL-8790',
    },
    {
      id: 'tkt-3981',
      code: 'TKT-3981',
      subject: 'Whitelisting usage rights clarification',
      topic: 'Campaigns & Briefs',
      updatedLabel: 'Closed Apr 16',
      status: 'resolved',
      statusLabel: 'Resolved',
    },
  ],
};

/* -------------------------------------------------------------------------- */
/*                        NOTIFICATIONS DUMMY DATA                            */
/* -------------------------------------------------------------------------- */

export type NotificationCategory = 'deals' | 'payouts' | 'system';
export type NotificationIcon = 'payments' | 'verified' | 'receipt';

export interface NotificationItem {
  id: string;
  category: NotificationCategory;
  badge: string;
  badgeTone: 'neutral' | 'emerald' | 'amber' | 'muted';
  code: string;
  timeAgo: string;
  title: string;
  description: string;
  highlight?: string;
  avatar?: string;
  icon?: NotificationIcon;
  unread: boolean;
  actionLabel: string;
  actionHref: string;
  actionVariant: 'primary' | 'outline';
}

export const MOCK_CREATOR_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-solstice-invite',
    category: 'deals',
    badge: 'Campaign Invite',
    badgeTone: 'neutral',
    code: 'DEAL-8841',
    timeAgo: '18m ago',
    title: 'Solstice Botanicals invited you to "Spring Rituals 2026"',
    description: 'Offer includes 2x Instagram Reels + 3x Story frames for',
    highlight: '$3,200.00 (pre-funded)',
    avatar: '/images/collabs-campaign-set.jpg',
    unread: true,
    actionLabel: 'Review brief',
    actionHref: '/dashboard',
    actionVariant: 'primary',
  },
  {
    id: 'notif-payout-released',
    category: 'payouts',
    badge: 'Payout Released',
    badgeTone: 'emerald',
    code: 'PAY-2094',
    timeAgo: '2h ago',
    title: '$2,400.00 transferred to your connected bank account',
    description:
      'Milestone payout released for Norden Audio — Studio Headphones Launch. Arrives in 1–2 business days.',
    icon: 'payments',
    unread: true,
    actionLabel: 'View receipt',
    actionHref: '/payouts',
    actionVariant: 'outline',
  },
  {
    id: 'notif-kanso-accepted',
    category: 'deals',
    badge: 'Offer Accepted',
    badgeTone: 'neutral',
    code: 'DEAL-8790',
    timeAgo: '5h ago',
    title: 'Kanso Home accepted your $1,850.00 counteroffer',
    description: 'Draft deliverables are due on May 08, 2026. Upload raw cuts in your workspace.',
    avatar: '/images/creator-chloe-park.jpg',
    unread: true,
    actionLabel: 'Open deal',
    actionHref: '/dashboard/collab-flow',
    actionVariant: 'primary',
  },
  {
    id: 'notif-norden-approved',
    category: 'deals',
    badge: 'Deliverable Approved',
    badgeTone: 'muted',
    code: 'DEAL-8712',
    timeAgo: 'Yesterday',
    title: 'Norden Audio approved your final TikTok cut with 0 revisions',
    description: 'Ready to publish on your scheduled window.',
    avatar: '/images/collabs-hero-studio.jpg',
    unread: false,
    actionLabel: 'View deals',
    actionHref: '/creator-deals',
    actionVariant: 'outline',
  },
  {
    id: 'notif-ig-synced',
    category: 'system',
    badge: 'Verification',
    badgeTone: 'muted',
    code: 'SYS-104',
    timeAgo: '3 days ago',
    title: 'Instagram audience metrics synced successfully',
    description:
      'Verified 248.4K followers and 4.8% average engagement rate on your public card.',
    icon: 'verified',
    unread: false,
    actionLabel: 'Status',
    actionHref: '/onboarding/status',
    actionVariant: 'outline',
  },
  {
    id: 'notif-tax-summary',
    category: 'payouts',
    badge: 'Tax & Compliance',
    badgeTone: 'amber',
    code: 'PAY-1988',
    timeAgo: 'Apr 19',
    title: 'Q1 2026 payout summary statement is ready for download',
    description:
      'Total cleared volume: $14,900.00 across 6 completed collaborations.',
    icon: 'receipt',
    unread: false,
    actionLabel: 'Payout settings',
    actionHref: '/payouts',
    actionVariant: 'outline',
  },
];

export const MOCK_BRAND_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'bnotif-chloe-pitch',
    category: 'deals',
    badge: 'Creator Pitch',
    badgeTone: 'neutral',
    code: 'PCH-3312',
    timeAgo: '14m ago',
    title: 'Chloe Park (@chloepark) pitched "Spring Rituals 2026"',
    description: 'Proposed 2x Instagram Reels + 3x Stories for',
    highlight: '$2,800.00 · 4.9 ★ rated',
    avatar: '/images/creator-chloe-park.jpg',
    unread: true,
    actionLabel: 'Review pitch',
    actionHref: '/brand-deals',
    actionVariant: 'primary',
  },
  {
    id: 'bnotif-maya-draft',
    category: 'deals',
    badge: 'Draft Ready',
    badgeTone: 'amber',
    code: 'CLB-2094',
    timeAgo: '1h ago',
    title: 'Maya Lin uploaded Draft v3 for Barrier Repair Serum Launch',
    description: 'Review deliverable notes and approve milestone release before the 48h SLA.',
    avatar: '/images/creator-maya-lin.jpg',
    unread: true,
    actionLabel: 'Review draft',
    actionHref: '/dashboard/collab-flow',
    actionVariant: 'primary',
  },
  {
    id: 'bnotif-payout-sent',
    category: 'payouts',
    badge: 'Milestone Released',
    badgeTone: 'emerald',
    code: 'PAY-3081',
    timeAgo: '4h ago',
    title: '$2,400.00 released to Aria Patel (@ariapatel)',
    description:
      'Final milestone approved for Holiday Travel Skincare. Receipt added to billing ledger.',
    icon: 'payments',
    unread: true,
    actionLabel: 'View ledger',
    actionHref: '/payouts',
    actionVariant: 'outline',
  },
  {
    id: 'bnotif-offer-accepted',
    category: 'deals',
    badge: 'Invite Accepted',
    badgeTone: 'neutral',
    code: 'OFR-2104',
    timeAgo: 'Yesterday',
    title: 'Devon Brooks accepted your direct brief invitation',
    description: 'Production started for YT Short + Reel bundle. Draft due Jan 4.',
    avatar: '/images/creator-devon-brooks.jpg',
    unread: false,
    actionLabel: 'Open collab',
    actionHref: '/dashboard/collab-flow',
    actionVariant: 'outline',
  },
  {
    id: 'bnotif-ein-verified',
    category: 'system',
    badge: 'Verification',
    badgeTone: 'muted',
    code: 'SYS-208',
    timeAgo: '2 days ago',
    title: 'Business domain & EIN verification approved',
    description:
      'Your Solstice Skincare brand badge is now visible on all published briefs.',
    icon: 'verified',
    unread: false,
    actionLabel: 'Status',
    actionHref: '/onboarding/status',
    actionVariant: 'outline',
  },
  {
    id: 'bnotif-spend-summary',
    category: 'payouts',
    badge: 'Billing Statement',
    badgeTone: 'amber',
    code: 'BIL-1102',
    timeAgo: 'Apr 19',
    title: 'Q1 2026 campaign spend & 1099 summary is ready',
    description:
      'Total funded volume: $28,400.00 across 9 creator collaborations.',
    icon: 'receipt',
    unread: false,
    actionLabel: 'Billing',
    actionHref: '/payouts',
    actionVariant: 'outline',
  },
];

export const MOCK_NOTIFICATIONS: NotificationItem[] = MOCK_CREATOR_NOTIFICATIONS;

export const MOCK_NOTIFICATIONS_BY_ROLE: Record<'creator' | 'brand', NotificationItem[]> = {
  creator: MOCK_CREATOR_NOTIFICATIONS,
  brand: MOCK_BRAND_NOTIFICATIONS,
};

/* -------------------------------------------------------------------------- */
/*              EXPLORE BRANDS & CREATORS DIRECTORY DUMMY DATA                */
/* -------------------------------------------------------------------------- */

export type ExploreEntityType = 'creator' | 'brand' | 'brief';
export type ExploreNicheId = 'all' | 'skincare' | 'tech' | 'home';

export interface ExploreDirectoryItem {
  id: string;
  type: ExploreEntityType;
  niche: Exclude<ExploreNicheId, 'all'>;
  nicheLabel: string;
  name: string;
  handle: string;
  location: string;
  subtitle: string;
  cardMeta: string;
  rating: string;
  ratingValue: number;
  reviewCount: number;
  speedMinutes: number;
  badgeLeft: string;
  badgeRight: string;
  bio: string;
  meta1Label: string;
  meta1: string;
  meta2Label: string;
  meta2: string;
  meta3Label: string;
  meta3: string;
  image: string;
  imageHeightClass: string;
  initials: string;
  searchText: string;
  profileHref: string;
  creatorId?: string;
  briefId?: string;
  briefData?: BrandBrief;
}

const BRIEF_IMAGE_BY_ID: Record<string, string> = {
  'solstice-barrier-serum': '/images/collabs-campaign-set.jpg',
  'forma-desk-setup': '/images/collabs-hero-studio.jpg',
  'kinetix-marathon-prep': '/images/creator-devon-brooks.jpg',
  'botanica-matcha-rituals': '/images/creator-chloe-park.jpg',
  'norden-studio-headphones': '/images/collabs-hero-studio.jpg',
  'verve-carry-on-packing': '/images/creator-marcus-vance.jpg',
};

const BRIEF_IMAGE_HEIGHTS = ['h-56', 'h-64', 'h-60', 'h-72'] as const;

export function mapBriefToExploreItem(brief: BrandBrief, index = 0): ExploreDirectoryItem {
  const nicheLower = brief.niche.toLowerCase();
  const mappedNiche: Exclude<ExploreNicheId, 'all'> = nicheLower.includes('skincare')
    ? 'skincare'
    : nicheLower.includes('tech') || nicheLower.includes('audio')
      ? 'tech'
      : 'home';

  const brandInitials = brief.brand
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('');

  const handle = `@${brief.brand.toLowerCase().replace(/[^a-z0-9]/g, '')}`;
  const spotsLeft = Math.max(0, brief.spotsTotal - brief.spotsFilled);
  const formattedBudget = `$${brief.budget.toLocaleString('en-US')}`;

  return {
    id: `dir-brief-${brief.id}`,
    type: 'brief',
    niche: mappedNiche,
    nicheLabel: brief.niche,
    name: brief.title,
    handle,
    location: brief.brand,
    subtitle: `${brief.brand} · ${brief.niche} · Open Brief`,
    cardMeta: `${brief.brand} · ${brief.deliverables} · ${spotsLeft} spots left`,
    rating: `${brief.spotsFilled}/${brief.spotsTotal}`,
    ratingValue: 4.75 + (index % 5) * 0.05,
    reviewCount: brief.spotsFilled,
    speedMinutes: Math.max(15, spotsLeft * 10),
    badgeLeft: 'Open Brief',
    badgeRight: formattedBudget,
    bio: brief.description,
    meta1Label: 'Budget',
    meta1: formattedBudget,
    meta2Label: 'Deliverables',
    meta2: brief.deliverables,
    meta3Label: 'Spots Filled',
    meta3: `${brief.spotsFilled}/${brief.spotsTotal} filled`,
    image: BRIEF_IMAGE_BY_ID[brief.id] ?? '/images/collabs-campaign-set.jpg',
    imageHeightClass: BRIEF_IMAGE_HEIGHTS[index % BRIEF_IMAGE_HEIGHTS.length],
    initials: brandInitials || 'BR',
    searchText: `${brief.title} ${brief.brand} ${brief.niche} ${brief.description} ${brief.deliverables} ${brief.timeline} open brief campaign`.toLowerCase(),
    profileHref: '/marketplace?tab=briefs',
    briefId: brief.id,
    briefData: brief,
  };
}

export const EXPLORE_NICHE_FILTERS: Array<{ id: ExploreNicheId; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'skincare', label: 'Skincare & Beauty' },
  { id: 'tech', label: 'Tech & Audio' },
  { id: 'home', label: 'Home & Design' },
];

export const MOCK_EXPLORE_DIRECTORY: ExploreDirectoryItem[] = [
  {
    id: 'dir-solstice',
    type: 'brand',
    niche: 'skincare',
    nicheLabel: 'Clean Beauty & Skincare',
    name: 'Solstice Skincare',
    handle: '@solsticeskin',
    location: 'Los Angeles, CA',
    subtitle: '@solsticeskin · Los Angeles, CA · Brand',
    cardMeta: 'Clean Beauty Brand · Pre-Funded · LA',
    rating: '4.9 ★',
    ratingValue: 4.9,
    reviewCount: 38,
    speedMinutes: 42,
    badgeLeft: 'Brand · Hiring',
    badgeRight: '3 Briefs',
    bio: 'Clean botanical skincare brand funding fast-turnaround Reels and TikToks. Average milestone release in 42 minutes.',
    meta1Label: 'Top Brief',
    meta1: '$2,400 / Reel',
    meta2Label: 'Open Collabs',
    meta2: '3 funded',
    meta3Label: 'Avg Payout',
    meta3: '42m release',
    image: '/images/collabs-campaign-set.jpg',
    imageHeightClass: 'h-56',
    initials: 'SS',
    searchText: 'solstice skincare solsticeskin brand los angeles la serum clean beauty',
    profileHref: '/me',
    briefId: 'solstice-barrier-serum',
  },
  {
    id: 'dir-maya-lin',
    type: 'creator',
    niche: 'skincare',
    nicheLabel: 'Skincare & Analog Film',
    name: 'Maya Lin',
    handle: '@mayalin',
    location: 'Brooklyn, NY',
    subtitle: '@mayalin · Brooklyn, NY · Creator',
    cardMeta: 'Skincare & Beauty · 286K reach · Brooklyn, NY',
    rating: '4.95 ★',
    ratingValue: 4.95,
    reviewCount: 19,
    speedMinutes: 10,
    badgeLeft: 'Creator',
    badgeRight: 'From $950+',
    bio: 'Beauty, Skincare & Analog Film Creator. Direct-to-brand short-form storytelling shot on 35mm and cinema glass.',
    meta1Label: 'Starting Rate',
    meta1: 'From $950+',
    meta2Label: 'Avg Engagement',
    meta2: '5.1% · 286K',
    meta3Label: 'Reliability',
    meta3: '100% On-Time',
    image: '/images/creator-maya-lin.jpg',
    imageHeightClass: 'h-72',
    initials: 'ML',
    searchText: 'maya lin mayalin skincare beauty brooklyn ny creator ugc reel film',
    profileHref: '/me',
    creatorId: 'maya-lin',
  },
  {
    id: 'dir-norden-audio',
    type: 'brand',
    niche: 'tech',
    nicheLabel: 'Consumer Audio & Tech',
    name: 'Norden Audio',
    handle: '@nordenaudio',
    location: 'Copenhagen, DK',
    subtitle: '@nordenaudio · Copenhagen, DK · Brand',
    cardMeta: 'Consumer Audio Brand · Pre-Funded',
    rating: '4.8 ★',
    ratingValue: 4.8,
    reviewCount: 24,
    speedMinutes: 60,
    badgeLeft: 'Brand · Hiring',
    badgeRight: '2 Briefs',
    bio: 'Scandinavian acoustic studio hiring tech & lifestyle creators for ANC headphone unboxings and desk setup series.',
    meta1Label: 'Top Brief',
    meta1: '$3,200 / Short',
    meta2Label: 'Open Collabs',
    meta2: '2 funded',
    meta3Label: 'Avg Payout',
    meta3: '1h release',
    image: '/images/collabs-hero-studio.jpg',
    imageHeightClass: 'h-64',
    initials: 'NA',
    searchText: 'norden audio nordenaudio brand headphones tech copenhagen anc',
    profileHref: '/me',
    briefId: 'norden-studio-headphones',
  },
  {
    id: 'dir-devon-brooks',
    type: 'creator',
    niche: 'tech',
    nicheLabel: 'Tech & Studio Audio',
    name: 'Devon Brooks',
    handle: '@devonb',
    location: 'Austin, TX',
    subtitle: '@devonb · Austin, TX · Creator',
    cardMeta: 'Tech & Audio · 210K followers · Austin, TX',
    rating: '4.9 ★',
    ratingValue: 4.9,
    reviewCount: 27,
    speedMinutes: 18,
    badgeLeft: 'Creator',
    badgeRight: 'From $2,400',
    bio: 'Minimal desk setups, studio audio unboxings, and crisp 4K YouTube Shorts for hardware & audio brands.',
    meta1Label: 'Starting Rate',
    meta1: 'From $2,400',
    meta2Label: 'Avg Engagement',
    meta2: '4.9% · 210K',
    meta3Label: 'Reliability',
    meta3: '98% On-Time',
    image: '/images/creator-devon-brooks.jpg',
    imageHeightClass: 'h-60',
    initials: 'DB',
    searchText: 'devon brooks devonb tech audio austin tx creator desk youtube',
    profileHref: '/me',
    creatorId: 'devon-brooks',
  },
  {
    id: 'dir-kanso-home',
    type: 'brand',
    niche: 'home',
    nicheLabel: 'Homeware & Ceramics',
    name: 'Kanso Home',
    handle: '@kansohome',
    location: 'Portland, OR',
    subtitle: '@kansohome · Portland, OR · Brand',
    cardMeta: 'Homeware & Ceramics · Pre-Funded',
    rating: '4.8 ★',
    ratingValue: 4.8,
    reviewCount: 21,
    speedMinutes: 75,
    badgeLeft: 'Brand · Hiring',
    badgeRight: '2 Briefs',
    bio: 'Architectural homeware & pour-over coffee studio collaborating with visual storytellers on 35mm and TikTok.',
    meta1Label: 'Top Brief',
    meta1: '$1,850 / Reel',
    meta2Label: 'Open Collabs',
    meta2: '2 funded',
    meta3Label: 'Avg Payout',
    meta3: '1h 15m release',
    image: '/images/creator-tomas-rivera.jpg',
    imageHeightClass: 'h-56',
    initials: 'KH',
    searchText: 'kanso home kansohome brand ceramics pour over portland or design',
    profileHref: '/me',
  },
  {
    id: 'dir-chloe-park',
    type: 'creator',
    niche: 'home',
    nicheLabel: 'Home & Interior Design',
    name: 'Chloe Park',
    handle: '@chloepark',
    location: 'Seattle, WA',
    subtitle: '@chloepark · Seattle, WA · Creator',
    cardMeta: 'Home & Design · 92K followers · Seattle, WA',
    rating: '5.0 ★',
    ratingValue: 5.0,
    reviewCount: 16,
    speedMinutes: 12,
    badgeLeft: 'Creator',
    badgeRight: 'From $1,450',
    bio: 'Slow living, ceramics, warm interior styling, and aesthetic product storytelling for homeware brands.',
    meta1Label: 'Starting Rate',
    meta1: 'From $1,450',
    meta2Label: 'Avg Engagement',
    meta2: '6.4% · 92K',
    meta3Label: 'Reliability',
    meta3: '100% On-Time',
    image: '/images/creator-chloe-park.jpg',
    imageHeightClass: 'h-64',
    initials: 'CP',
    searchText: 'chloe park chloepark home design ceramics seattle wa creator',
    profileHref: '/me',
    creatorId: 'chloe-park',
  },
  {
    id: 'dir-aria-patel',
    type: 'creator',
    niche: 'skincare',
    nicheLabel: 'Clinical Skincare & SPF',
    name: 'Aria Patel',
    handle: '@ariapatel',
    location: 'Los Angeles, CA',
    subtitle: '@ariapatel · Los Angeles, CA · Creator',
    cardMeta: 'Skincare Education · 320K followers · LA',
    rating: '4.9 ★',
    ratingValue: 4.9,
    reviewCount: 31,
    speedMinutes: 20,
    badgeLeft: 'Creator',
    badgeRight: 'From $2,900',
    bio: 'Ingredient-first skincare educator specializing in SPF tests, clinical breakdowns, and GRWM series.',
    meta1Label: 'Starting Rate',
    meta1: 'From $2,900',
    meta2Label: 'Avg Engagement',
    meta2: '5.1% · 320K',
    meta3Label: 'Reliability',
    meta3: '100% On-Time',
    image: '/images/creator-aria-patel.jpg',
    imageHeightClass: 'h-72',
    initials: 'AP',
    searchText: 'aria patel ariapatel skincare spf los angeles la creator beauty',
    profileHref: '/me',
    creatorId: 'aria-patel',
  },
  {
    id: 'dir-atelier-lumiere',
    type: 'brand',
    niche: 'home',
    nicheLabel: 'Lifestyle & Daylight SPF',
    name: 'Atelier Lumiere',
    handle: '@atelierlumiere',
    location: 'New York, NY',
    subtitle: '@atelierlumiere · New York, NY · Brand',
    cardMeta: 'Editorial Collective · Pre-Funded · NYC',
    rating: '4.85 ★',
    ratingValue: 4.85,
    reviewCount: 14,
    speedMinutes: 50,
    badgeLeft: 'Brand · Hiring',
    badgeRight: '2 Briefs',
    bio: 'Editorial lifestyle & suncare collective commissioning 35mm carousels and natural-light video lookbooks.',
    meta1Label: 'Top Brief',
    meta1: '$2,100 / Set',
    meta2Label: 'Open Collabs',
    meta2: '2 funded',
    meta3Label: 'Avg Payout',
    meta3: '50m release',
    image: '/images/creator-marcus-vance.jpg',
    imageHeightClass: 'h-56',
    initials: 'AL',
    searchText: 'atelier lumiere atelierlumiere brand lifestyle suncare spf nyc new york',
    profileHref: '/me',
  },
];

/* -------------------------------------------------------------------------- */
/*                       ADMIN OPERATIONS CONSOLE DATA                        */
/* -------------------------------------------------------------------------- */

export type AdminSectionId = 'overview' | 'verifications' | 'disputes' | 'ledger';

export type AdminVerificationKind = 'creator' | 'brand' | 'flagged';
export type AdminVerificationStatus = 'pending' | 'verified' | 'reupload_requested';

export interface AdminVerificationRecord {
  id: string;
  name: string;
  handle: string;
  metricLine: string;
  typeLabel: string;
  kind: AdminVerificationKind;
  status: AdminVerificationStatus;
  submittedAgo: string;
  location: string;
  evidenceSummary: string;
  documentId: string;
  avatar?: string;
  initials: string;
  checkDocTitle: string;
  checkDocSub: string;
  checkSocialTitle: string;
  checkSocialSub: string;
  checkStripeTitle: string;
  checkStripeSub: string;
  evidencePacket: string;
}

export type AdminDisputeStatus = 'open' | 'extended' | 'resolved' | 'refunded';

export interface AdminDisputeRecord {
  id: string;
  caseCode: string;
  title: string;
  amount: number;
  summary: string;
  packageSubtitle: string;
  lockedAge: string;
  creatorStatusLabel: string;
  creatorClaim: string;
  brandStatusLabel: string;
  brandClaim: string;
  status: AdminDisputeStatus;
}

export type AdminLedgerStatus = 'paid' | 'locked' | 'disputed' | 'refunded';

export interface AdminLedgerRecord {
  id: string;
  txCode: string;
  title: string;
  counterparty: string;
  gross: number;
  fee: number;
  status: AdminLedgerStatus;
  date: string;
}

export type AdminUserStatus = 'verified' | 'flagged' | 'suspended';

export interface AdminUserRecord {
  id: string;
  name: string;
  handle: string;
  roleSummary: string;
  status: AdminUserStatus;
  isModeration?: boolean;
}

export interface AdminPlatformRules {
  creatorFee: string;
  brandFee: string;
  autoApprovalWindow: string;
  minEscrowHold: string;
}

export const INITIAL_ADMIN_RULES: AdminPlatformRules = {
  creatorFee: '0%',
  brandFee: '5%',
  autoApprovalWindow: '72h',
  minEscrowHold: '$150',
};

export const MOCK_ADMIN_VERIFICATIONS: AdminVerificationRecord[] = [
  {
    id: 'ver-kai',
    name: 'Kai Tanaka',
    handle: '@kaitanaka',
    metricLine: '98K · 4.4% ER',
    typeLabel: 'Creator ID',
    kind: 'creator',
    status: 'pending',
    submittedAgo: '2h ago',
    location: 'Austin, TX · Applied Dec 28',
    evidenceSummary: 'Gov ID + IG Insights · Stripe Connect Active',
    documentId: '#VER-2091',
    avatar: '/images/creator-maya-lin.jpg',
    initials: 'KT',
    checkDocTitle: "US Driver's License",
    checkDocSub: 'Face match 99.2%',
    checkSocialTitle: 'IG OAuth Verified',
    checkSocialSub: '98.4K · 4.4% ER · 2.1% bot',
    checkStripeTitle: 'Payouts Enabled',
    checkStripeSub: 'acct_1Q9x...82K',
    evidencePacket:
      'Creator submitted government photo ID, connected Instagram Insights API (avg 18,400 views/reel, 84% US/CA audience), and completed W-9 tax form via Stripe Express.',
  },
  {
    id: 'ver-verve',
    name: 'Verve Travel LLC',
    handle: 'vervetravel.co',
    metricLine: '92-4810293',
    typeLabel: 'Brand EIN',
    kind: 'brand',
    status: 'pending',
    submittedAgo: '5h ago',
    location: 'EIN 92-4810293 · Applied Dec 28',
    evidenceSummary: 'DNS TXT verified · Visa •••• 8810',
    documentId: '#VER-2088',
    avatar: '/images/collabs-campaign-set.jpg',
    initials: 'VT',
    checkDocTitle: 'IRS CP-575 Verified',
    checkDocSub: 'LLC name matched',
    checkSocialTitle: 'DNS TXT Matched',
    checkSocialSub: 'vervetravel.co verified',
    checkStripeTitle: 'Visa •••• 8810 Active',
    checkStripeSub: '$2,500 test hold passed',
    evidencePacket:
      'Brand verified domain ownership via DNS TXT record, uploaded IRS EIN letter matching LLC registration, and authorized a $2,500 escrow verification hold.',
  },
  {
    id: 'ver-soraia',
    name: 'Soraia Mendes',
    handle: '@soraiam',
    metricLine: '115K · 4.6% ER',
    typeLabel: 'Creator ID',
    kind: 'creator',
    status: 'pending',
    submittedAgo: '8h ago',
    location: 'Lisbon, PT · Applied Dec 27',
    evidenceSummary: 'Passport + TikTok/IG insights',
    documentId: '#VER-2081',
    avatar: '/images/creator-chloe-park.jpg',
    initials: 'SM',
    checkDocTitle: 'EU Passport',
    checkDocSub: 'MRZ checksum passed',
    checkSocialTitle: 'TikTok + IG Linked',
    checkSocialSub: '115K · 4.6% ER',
    checkStripeTitle: 'W-8BEN Pending',
    checkStripeSub: 'Tax form queued',
    evidencePacket:
      'Creator submitted EU Passport and linked TikTok/IG analytics (115K followers, 4.6% ER). W-8BEN form is queued for final sign-off.',
  },
  {
    id: 'ver-kanso',
    name: 'Kanso Home',
    handle: 'kansohome.jp',
    metricLine: '41-8830192',
    typeLabel: 'Brand EIN',
    kind: 'brand',
    status: 'verified',
    submittedAgo: 'Verified Dec 22',
    location: 'Portland, OR · EIN 41-8830192',
    evidenceSummary: 'EIN & Stripe corporate verified',
    documentId: '#VER-2044',
    avatar: '/images/creator-tomas-rivera.jpg',
    initials: 'KH',
    checkDocTitle: 'Corporate EIN Verified',
    checkDocSub: 'Auto-checked Dec 22',
    checkSocialTitle: 'Domain Confirmed',
    checkSocialSub: 'kansohome.jp',
    checkStripeTitle: 'Escrow Treasury Active',
    checkStripeSub: 'acct_1P4c...91M',
    evidencePacket:
      'All corporate registration, bank verification, and domain checks passed. Active brand partner with 21 completed creator collaborations.',
  },
  {
    id: 'ver-rev-419',
    name: 'Flagged Review · “Unfair rating”',
    handle: 'Case #REV-419',
    metricLine: '2.0★ vs. 4.9★ avg',
    typeLabel: 'Moderation',
    kind: 'flagged',
    status: 'pending',
    submittedAgo: '3h ago',
    location: 'Submitted by Aura Botanics on @devonb',
    evidenceSummary: 'Creator disputed brand review citing scope creep',
    documentId: '#REV-419',
    initials: 'RV',
    checkDocTitle: 'Escrow #CLB-790',
    checkDocSub: 'Brief scope verified',
    checkSocialTitle: '2.0★ Disputed Rating',
    checkSocialSub: '4.9★ creator historical avg',
    checkStripeTitle: 'Paid ($1,200)',
    checkStripeSub: 'Zero refund requested',
    evidencePacket:
      'Brand left a 2-star review claiming late delivery. Brief chat logs show brand requested 2 additional uncontracted hooks on Day 4. Eligible for review removal.',
  },
];

export const MOCK_ADMIN_DISPUTES: AdminDisputeRecord[] = [
  {
    id: 'disp-804',
    caseCode: '#CLB-804',
    title: 'Maya Lin vs. Norden Audio',
    amount: 2400,
    summary: 'Brand requested 3rd unagreed revision',
    packageSubtitle: 'Package: 2x IG Reels + Raw Cutdowns · Contracted 1 revision round',
    lockedAge: 'Locked 36h',
    creatorStatusLabel: 'Delivered on time',
    creatorClaim:
      'Delivered v1 and v2 on Dec 24 & Dec 26 per brief. Brand is now asking for a full studio reshoot with different lighting, which was not in the 1-revision contract.',
    brandStatusLabel: 'Requests reshoot',
    brandClaim:
      'Product label angle in v2 is slightly shadowed. We need a brighter tabletop shot before approving the $2,400 release.',
    status: 'open',
  },
  {
    id: 'disp-912',
    caseCode: '#CLB-912',
    title: 'Solstice vs. Devon Brooks',
    amount: 1850,
    summary: '48h past agreed delivery window',
    packageSubtitle: 'Package: 1x TikTok Launch Video · Due Dec 26',
    lockedAge: 'Locked 14h',
    creatorStatusLabel: 'Shipping delay',
    creatorClaim:
      'Had a shipping delay on the skincare kit; footage is filmed and editing finishes tonight.',
    brandStatusLabel: 'Missed launch date',
    brandClaim:
      '48h past agreed delivery window without prior notice; campaign launch is tomorrow.',
    status: 'open',
  },
  {
    id: 'disp-925',
    caseCode: '#CLB-925',
    title: 'Kanso Home vs. Jordy Lee',
    amount: 4200,
    summary: 'Usage rights duration mismatch',
    packageSubtitle: 'Package: 3x Editorial Stills + 90-day Whitelisting',
    lockedAge: 'Locked 3d',
    creatorStatusLabel: 'Rights exceeded',
    creatorClaim:
      'Contracted 90-day paid usage; brand is running ads beyond the 90-day window without renewal.',
    brandStatusLabel: 'Contract clarification',
    brandClaim:
      'Thought perpetual organic reposting included paid Meta boosting.',
    status: 'open',
  },
];

export const MOCK_ADMIN_LEDGER: AdminLedgerRecord[] = [
  {
    id: 'tx-9941',
    txCode: '#TX-9941',
    title: 'Stripe Connect Payout',
    counterparty: 'Maya Lin ← Solstice Skincare',
    gross: 4850,
    fee: 242.5,
    status: 'paid',
    date: 'Dec 28',
  },
  {
    id: 'tx-9938',
    txCode: '#TX-9938',
    title: 'Escrow Authorization',
    counterparty: 'Kanso Home · Visa •••• 4242',
    gross: 1900,
    fee: 95,
    status: 'locked',
    date: 'Dec 28',
  },
  {
    id: 'tx-9914',
    txCode: '#TX-9914',
    title: 'Dispute Hold #CLB-804',
    counterparty: 'Norden Audio → Maya Lin',
    gross: 2400,
    fee: 120,
    status: 'disputed',
    date: 'Dec 26',
  },
  {
    id: 'tx-9870',
    txCode: '#TX-9870',
    title: 'Refund Issued #REF-109',
    counterparty: 'Solstice Skincare',
    gross: 900,
    fee: 0,
    status: 'refunded',
    date: 'Dec 20',
  },
];

export const MOCK_ADMIN_USERS: AdminUserRecord[] = [
  {
    id: 'usr-maya',
    name: 'Maya Lin',
    handle: '@mayalin',
    roleSummary: 'Creator · 4.95★',
    status: 'verified',
  },
  {
    id: 'usr-solstice',
    name: 'Solstice Skincare Inc.',
    handle: '@solsticeskin',
    roleSummary: 'Brand · 4.9★',
    status: 'verified',
  },
  {
    id: 'usr-rev-419',
    name: 'Flagged Review · “Unfair rating”',
    handle: 'Case #REV-419',
    roleSummary: 'Moderation',
    status: 'flagged',
    isModeration: true,
  },
];

