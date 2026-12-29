export type NicheCategory =
  | 'All Niches'
  | 'Skincare & Beauty'
  | 'Tech & SaaS'
  | 'Fitness & Wellness'
  | 'Food & Lifestyle';

export interface CreatorProfile {
  id: string;
  initials: string;
  name: string;
  avatar: string;
  niche: Exclude<NicheCategory, 'All Niches'>;
  nicheLabel: string;
  location: string;
  followers: string;
  engagementRate: string;
  matchPercent: number;
  roas: string;
  bio: string;
  deliverableSummary: string;
  startingRate: number;
  verified: boolean;
  platforms: string[];
}

export interface BrandBrief {
  id: string;
  brand: string;
  title: string;
  niche: Exclude<NicheCategory, 'All Niches'>;
  description: string;
  deliverables: string;
  budget: number;
  status: 'Escrow Funded' | 'Accepting Pitches';
  spotsTotal: number;
  spotsFilled: number;
  timeline: string;
  usageRights: string;
  createdByUser?: boolean;
}

export interface CreatorPackage {
  id: string;
  title: string;
  details: string;
  priceLabel: string;
  priceAmount: number;
  isAddOn?: boolean;
}

export interface MediaKitProfile {
  displayName: string;
  handle: string;
  taglineLocation: string;
  tiktokReelRate: string;
  storySequenceRate: string;
  publishedAt?: string;
}

export interface LedgerEntry {
  id: string;
  campaignTitle: string;
  brand: string;
  milestoneLabel: string;
  releaseMeta: string;
  method: string;
  status: 'released' | 'locked';
  amount: number;
  date: string;
  referenceId: string;
}

export interface PayoutMethod {
  id: string;
  type: 'Instant ACH' | 'Debit Transfer' | 'SEPA / Wire';
  institution: string;
  lastFour: string;
  currency: string;
  isDefault: boolean;
}

export interface PitchSubmission {
  briefId: string;
  briefTitle: string;
  creatorHandle: string;
  proposedRate: number;
  turnaroundDays: string;
  note: string;
  attachMediaKit?: boolean;
  submittedAt: string;
}

export interface SentBriefRecord {
  id: string;
  creatorId: string;
  creatorName: string;
  campaignName: string;
  deliverable: string;
  budget: number;
  targetDate: string;
  notes: string;
  sentAt: string;
}

export interface SyncedChannelMetrics {
  platform: 'instagram' | 'youtube' | 'tiktok';
  handle: string;
  connected: boolean;
  lastSyncedAt: string;
  metrics: { label: string; value: string; tone?: 'default' | 'emerald' }[];
}

export interface JoinedUserProfile {
  role: 'creator' | 'brand';
  name: string;
  email: string;
  handleOrCompany: string;
  niche?: string;
  connectedSocials?: string[];
  emailVerified?: boolean;
  verificationStatus?: 'unsubmitted' | 'in_review' | 'approved' | 'rejected';
  verificationCaseId?: string;
  igHandle?: string;
  ytHandle?: string;
  brandWebsite?: string;
  brandEin?: string;
  brandBudget?: string;
  brandBio?: string;
  syncedChannels?: SyncedChannelMetrics[];
  joinedAt: string;
}

export interface CreatorDealRating {
  id: string;
  briefId: string;
  brand: string;
  title: string;
  budget: number;
  deliverables: string;
  description: string;
  rating: string;
  reviewCount: number;
  status: 'clean' | 'flagged';
  statusLabel: string;
  statusTone: 'emerald' | 'amber' | 'rose';
  payoutSpeed: string;
  onTimeRelease: string;
  revisionRate: string;
  reviewQuote: string;
  issueSummary: string;
  issueHighlight?: string;
}

export interface BrandCreatorRating {
  id: string;
  initials: string;
  name: string;
  handle: string;
  avatar?: string;
  niche: string;
  followers: string;
  engagementRate: string;
  pitchQuote: number;
  description: string;
  rating: string;
  dealCount: number;
  status: 'clean' | 'flagged';
  statusLabel: string;
  statusTone: 'emerald' | 'amber' | 'rose';
  onTimeDrafts: string;
  avgRoas: string;
  ftcCompliance: string;
  reviewQuote: string;
  issueSummary?: string;
}

export interface CollabFlowStateSpec {
  num: string;
  shortTitle: string;
  title: string;
  badge: string;
  badgeTone: 'emerald' | 'amber' | 'neutral';
  owner: string;
  desc: string;
  creatorNext: string;
  brandNext: string;
  creatorCta: string;
  brandCta: string;
}

export interface MutualRatingRecord {
  target: string;
  role: 'creator' | 'brand';
  stars: number;
  tags: string[];
  comment: string;
  submittedAt: string;
}

export const NICHE_FILTERS: NicheCategory[] = [
  'All Niches',
  'Skincare & Beauty',
  'Tech & SaaS',
  'Fitness & Wellness',
  'Food & Lifestyle',
];

export const INITIAL_MEDIA_KIT_PROFILE: MediaKitProfile = {
  displayName: 'Maya Lin',
  handle: '@mayalin',
  taglineLocation: 'Skincare & Everyday Minimalism · Los Angeles',
  tiktokReelRate: '$2,800',
  storySequenceRate: '$1,150',
};

export const INITIAL_CREATORS: CreatorProfile[] = [
  {
    id: 'maya-lin',
    initials: 'ML',
    name: 'Maya Lin',
    avatar: '/images/creator-maya-lin.jpg',
    niche: 'Skincare & Beauty',
    nicheLabel: 'Skincare & Everyday Minimalism',
    location: 'Los Angeles',
    followers: '420K',
    engagementRate: '6.8%',
    matchPercent: 98,
    roas: '4.9x',
    bio: 'Ingredient-led skincare routines and clean beauty reviews with 4.9x avg. brand ROAS.',
    deliverableSummary: '2× TikTok + Whitelisting',
    startingRate: 2800,
    verified: true,
    platforms: ['TikTok', 'Instagram', 'YouTube'],
  },
  {
    id: 'devon-brooks',
    initials: 'DB',
    name: 'Devon Brooks',
    avatar: '/images/creator-devon-brooks.jpg',
    niche: 'Fitness & Wellness',
    nicheLabel: 'Marathon & Endurance Training',
    location: 'Austin',
    followers: '185K',
    engagementRate: '7.4%',
    matchPercent: 95,
    roas: '4.4x',
    bio: 'Marathon training vlogs, footwear wear-tests, and high-retention short-form storytelling.',
    deliverableSummary: '1× IG Reel + 3 Stories',
    startingRate: 1950,
    verified: true,
    platforms: ['Instagram', 'TikTok'],
  },
  {
    id: 'aria-patel',
    initials: 'AP',
    name: 'Aria Patel',
    avatar: '/images/creator-aria-patel.jpg',
    niche: 'Tech & SaaS',
    nicheLabel: 'Tech & Minimalist Workspaces',
    location: 'New York',
    followers: '610K',
    engagementRate: '5.9%',
    matchPercent: 94,
    roas: '4.7x',
    bio: 'Studio-grade desk setups, SaaS workflow breakdowns, and YouTube product deep dives.',
    deliverableSummary: '1× YouTube Integration',
    startingRate: 4200,
    verified: true,
    platforms: ['YouTube', 'Instagram'],
  },
];

export const MARKETPLACE_CREATORS: CreatorProfile[] = [
  ...INITIAL_CREATORS,
  {
    id: 'marcus-vance',
    initials: 'MV',
    name: 'Marcus Vance',
    avatar: '/images/creator-marcus-vance.jpg',
    niche: 'Food & Lifestyle',
    nicheLabel: 'Specialty Coffee & Home Rituals',
    location: 'Chicago',
    followers: '290K',
    engagementRate: '5.3%',
    matchPercent: 91,
    roas: '4.1x',
    bio: 'Warm morning espresso routines, pantry staples, and minimalist travel essentials.',
    deliverableSummary: '2× TikTok + Story Set',
    startingRate: 2100,
    verified: true,
    platforms: ['TikTok', 'Instagram'],
  },
  {
    id: 'chloe-park',
    initials: 'CP',
    name: 'Chloe Park',
    avatar: '/images/creator-chloe-park.jpg',
    niche: 'Skincare & Beauty',
    nicheLabel: 'Barrier Care & Quiet Luxury',
    location: 'Seattle',
    followers: '340K',
    engagementRate: '6.4%',
    matchPercent: 96,
    roas: '4.6x',
    bio: 'Dermatologist-inspired product breakdowns and soothing texture-first beauty Reels.',
    deliverableSummary: '1× IG Reel + 30d Usage',
    startingRate: 2500,
    verified: true,
    platforms: ['Instagram', 'TikTok'],
  },
  {
    id: 'tomas-rivera',
    initials: 'TR',
    name: 'Tomas Rivera',
    avatar: '/images/creator-tomas-rivera.jpg',
    niche: 'Fitness & Wellness',
    nicheLabel: 'Hybrid Training & Recovery',
    location: 'Miami',
    followers: '245K',
    engagementRate: '7.1%',
    matchPercent: 93,
    roas: '4.5x',
    bio: 'Strength-and-mobility routines, supplement reviews, and studio recovery guides.',
    deliverableSummary: '2× TikTok + IG Reel',
    startingRate: 2250,
    verified: true,
    platforms: ['TikTok', 'YouTube', 'Instagram'],
  },
];

export const INITIAL_BRIEFS: BrandBrief[] = [
  {
    id: 'solstice-barrier-serum',
    brand: 'Solstice Skincare',
    title: 'Spring Barrier Serum Launch',
    niche: 'Skincare & Beauty',
    description:
      'Looking for 15 skincare creators for authentic morning-routine TikToks & Reels.',
    deliverables: '2 Reels + 30d Usage',
    budget: 3400,
    status: 'Escrow Funded',
    spotsTotal: 15,
    spotsFilled: 12,
    timeline: '10 days from product delivery',
    usageRights: '30-day organic + Spark Ads option',
  },
  {
    id: 'forma-desk-setup',
    brand: 'Forma Workspace',
    title: 'Minimalist Desk Setup Series',
    niche: 'Tech & SaaS',
    description:
      'Tech & productivity creators to showcase modular desk accessories in 60s integrations.',
    deliverables: '1 YouTube + 1 Short',
    budget: 4800,
    status: 'Escrow Funded',
    spotsTotal: 8,
    spotsFilled: 5,
    timeline: 'Live window: May 1–18',
    usageRights: '60-day paid social licensing',
  },
  {
    id: 'kinetix-marathon-prep',
    brand: 'Kinetix Athletics',
    title: 'Marathon Prep Run Club',
    niche: 'Fitness & Wellness',
    description:
      'Runners and fitness storytellers testing our new carbon-plate trainer over a 2-week block.',
    deliverables: '2 TikToks + Gear',
    budget: 2200,
    status: 'Escrow Funded',
    spotsTotal: 20,
    spotsFilled: 14,
    timeline: 'Ships within 48 hours',
    usageRights: '30-day organic repost rights',
  },
  {
    id: 'botanica-matcha-rituals',
    brand: 'Botanica Pantry',
    title: 'Matcha & Morning Rituals',
    niche: 'Food & Lifestyle',
    description:
      'Recipe and lifestyle creators for overhead ASMR drink prep videos with promo code tracking.',
    deliverables: '1 Reel + 3 Stories',
    budget: 1650,
    status: 'Escrow Funded',
    spotsTotal: 12,
    spotsFilled: 9,
    timeline: 'Flexible Q2 publish date',
    usageRights: '30-day whitelisting included',
  },
  {
    id: 'norden-studio-headphones',
    brand: 'Norden Audio',
    title: 'Studio Headphones Unboxing',
    niche: 'Tech & SaaS',
    description:
      'Music producers and creative directors reviewing lossless studio monitors in real workflows.',
    deliverables: '1 YouTube + Whitelist',
    budget: 3900,
    status: 'Escrow Funded',
    spotsTotal: 6,
    spotsFilled: 4,
    timeline: 'Draft review: 14 days',
    usageRights: '90-day global paid usage',
  },
  {
    id: 'verve-carry-on-packing',
    brand: 'Verve Travel',
    title: 'Carry-On Capsule Packing',
    niche: 'Food & Lifestyle',
    description:
      'Frequent flyers demonstrating 5-day packing efficiency with our hardshell carry-on.',
    deliverables: '2 TikToks + Stories',
    budget: 2600,
    status: 'Escrow Funded',
    spotsTotal: 10,
    spotsFilled: 7,
    timeline: 'Sample kit ships immediately',
    usageRights: '30-day organic & email usage',
  },
];

export const INITIAL_PACKAGES: CreatorPackage[] = [
  {
    id: 'pkg-bundle',
    title: '1× TikTok + 1× IG Reel Bundle',
    details: 'Includes 30-day organic usage rights',
    priceLabel: '$2,800',
    priceAmount: 2800,
  },
  {
    id: 'pkg-stories',
    title: 'Product Launch Story Sequence (4 Frames)',
    details: 'Link sticker + UTM attribution tracking',
    priceLabel: '$1,150',
    priceAmount: 1150,
  },
  {
    id: 'pkg-whitelist',
    title: 'Paid Ad Whitelisting Add-On',
    details: '30-day Spark Ads & Meta partnership code',
    priceLabel: '+$650',
    priceAmount: 650,
    isAddOn: true,
  },
];

export const INITIAL_LEDGER_ENTRIES: LedgerEntry[] = [
  {
    id: 'led-solstice',
    campaignTitle: 'Solstice Skincare — Spring Launch',
    brand: 'Solstice Skincare',
    milestoneLabel: 'Milestone 2 of 2',
    releaseMeta: 'Released in 1m 42s',
    method: 'Instant ACH',
    status: 'released',
    amount: 4200,
    date: 'Apr 18, 2026',
    referenceId: 'ESC-89412',
  },
  {
    id: 'led-forma',
    campaignTitle: 'Forma Workspace — Desk Setup',
    brand: 'Forma Workspace',
    milestoneLabel: 'Full Campaign',
    releaseMeta: 'Released in 1m 18s',
    method: 'Debit Transfer',
    status: 'released',
    amount: 4800,
    date: 'Apr 12, 2026',
    referenceId: 'ESC-89104',
  },
  {
    id: 'led-norden',
    campaignTitle: 'Norden Audio — Studio Review',
    brand: 'Norden Audio',
    milestoneLabel: 'Final Integration',
    releaseMeta: 'Released in 1m 54s',
    method: 'Instant ACH',
    status: 'released',
    amount: 3650,
    date: 'Apr 04, 2026',
    referenceId: 'ESC-88730',
  },
  {
    id: 'led-botanica',
    campaignTitle: 'Botanica Pantry — Spring Rituals',
    brand: 'Botanica Pantry',
    milestoneLabel: 'Milestone 1 of 1',
    releaseMeta: 'Released in 1m 09s',
    method: 'Debit Transfer',
    status: 'released',
    amount: 2200,
    date: 'Apr 01, 2026',
    referenceId: 'ESC-88519',
  },
  {
    id: 'led-kinetix',
    campaignTitle: 'Kinetix Athletics — Marathon Series',
    brand: 'Kinetix Athletics',
    milestoneLabel: 'Funded in Escrow',
    releaseMeta: 'Pending Final Cut',
    method: 'Escrow Locked',
    status: 'locked',
    amount: 2200,
    date: 'Scheduled Apr 29, 2026',
    referenceId: 'ESC-89605',
  },
];

export const INITIAL_PAYOUT_METHODS: PayoutMethod[] = [
  {
    id: 'pm-mercury',
    type: 'Instant ACH',
    institution: 'Mercury Checking',
    lastFour: '4821',
    currency: 'USD',
    isDefault: true,
  },
];

export const CREATOR_DEALS_LIST: CreatorDealRating[] = [
  {
    id: 'deal-solstice',
    briefId: 'solstice-barrier-serum',
    brand: 'Solstice Skincare',
    title: 'Barrier Repair Serum Launch',
    budget: 3400,
    deliverables: '2× Reels + 3× Stories',
    description:
      'Morning skincare routine demonstrating barrier-repair texture in natural daylight. Product seeded 5 days before shoot.',
    rating: '4.9',
    reviewCount: 42,
    status: 'clean',
    statusLabel: '0 open issues · 0 disputes',
    statusTone: 'emerald',
    payoutSpeed: '1.8 hrs avg',
    onTimeRelease: '100%',
    revisionRate: '0.4 rounds',
    reviewQuote:
      'Latest review (Nov 2026): "Brief was crystal clear, approved first draft in 4 hours, escrow hit my bank same afternoon." — @elena.glow',
    issueSummary:
      'No late payments, no uncompensated reshoot requests in the last 12 months.',
  },
  {
    id: 'deal-kanso',
    briefId: 'botanica-matcha-rituals',
    brand: 'Kanso Home',
    title: 'Ceramic Matcha Set Lifestyle',
    budget: 2200,
    deliverables: '1× TikTok + 1× Reel',
    description:
      'Aesthetic morning ritual featuring our hand-thrown ceramic whisk bowl and ceremonial matcha tin.',
    rating: '4.3',
    reviewCount: 18,
    status: 'flagged',
    statusLabel: '1 resolved revision issue',
    statusTone: 'amber',
    payoutSpeed: '14 hrs avg',
    onTimeRelease: '94%',
    revisionRate: '1.8 rounds',
    reviewQuote:
      'Reported Issue (Oct 2026 · Resolved): 2 creators noted slow feedback turnaround (72 hrs) and an extra lighting revision. Brand updated brief SLA to 24h.',
    issueSummary: 'Auto-release triggers at 48h if brand does not respond.',
    issueHighlight: 'Escrow protection active',
  },
  {
    id: 'deal-norden',
    briefId: 'norden-studio-headphones',
    brand: 'Norden Audio',
    title: 'Studio Headphones Unboxing',
    budget: 3900,
    deliverables: '1× YouTube + Whitelist',
    description:
      'Creators and editors reviewing lossless studio monitors in real desk workflows with 30-day paid usage rights.',
    rating: '5.0',
    reviewCount: 27,
    status: 'clean',
    statusLabel: '0 open issues · Top Rated',
    statusTone: 'emerald',
    payoutSpeed: '45 mins avg',
    onTimeRelease: '100%',
    revisionRate: '0.2 rounds',
    reviewQuote:
      'Latest review (Dec 2026): "Zero micromanagement, let me keep the unit, and released funds 30 minutes after upload." — @ariapatel',
    issueSummary: 'Clean escrow history across 27 creator partnerships.',
  },
  {
    id: 'deal-verve',
    briefId: 'verve-carry-on-packing',
    brand: 'Verve Travel',
    title: 'Carry-On Capsule Packing',
    budget: 2600,
    deliverables: '2× TikToks + Stories',
    description:
      'Frequent flyers demonstrating 5-day packing efficiency with our hardshell carry-on before holiday travel.',
    rating: '3.9',
    reviewCount: 11,
    status: 'flagged',
    statusLabel: 'Watchlist: Scope creep flagged',
    statusTone: 'rose',
    payoutSpeed: '36 hrs avg',
    onTimeRelease: '82%',
    revisionRate: '2.5 rounds',
    reviewQuote:
      'Flagged Issue (Sep 2026): 2 creators reported extra raw-footage requests outside the original brief. Collabs mediation enforced original scope & full payout.',
    issueSummary: 'Mandatory milestone lock required before production begins.',
  },
];

export const BRAND_CREATOR_RATINGS: BrandCreatorRating[] = [
  {
    id: 'bc-maya',
    initials: 'ML',
    name: 'Maya Lin',
    handle: '@mayalin',
    avatar: '/images/creator-maya-lin.jpg',
    niche: 'Skincare',
    followers: '420K followers',
    engagementRate: '6.8%',
    pitchQuote: 3400,
    description:
      'Ingredient-led skincare routines and clean beauty reviews. Pitched a 2-part AM/PM barrier-repair Reel series with raw B-roll.',
    rating: '4.9',
    dealCount: 28,
    status: 'clean',
    statusLabel: '0 missed deadlines · 0 flags',
    statusTone: 'emerald',
    onTimeDrafts: '100%',
    avgRoas: '5.2×',
    ftcCompliance: '100%',
    reviewQuote:
      'Brand review (Lumen Derm): "Delivered 24h early, nailed every talking point on the first cut, and drove 4.8x ROAS on whitelisted ads."',
    issueSummary: 'Clean record across 28 completed escrow contracts.',
  },
  {
    id: 'bc-devon',
    initials: 'DB',
    name: 'Devon Brooks',
    handle: '@devonruns',
    avatar: '/images/creator-devon-brooks.jpg',
    niche: 'Wellness',
    followers: '185K followers',
    engagementRate: '7.4%',
    pitchQuote: 1950,
    description:
      'High-retention morning routine storytelling and post-run skincare recovery clips with strong Gen-Z engagement.',
    rating: '4.5',
    dealCount: 16,
    status: 'flagged',
    statusLabel: '1 late draft in Q3 · Resolved',
    statusTone: 'amber',
    onTimeDrafts: '93%',
    avgRoas: '3.9×',
    ftcCompliance: '100%',
    reviewQuote:
      'Reported Issue (Aug 2026 · Resolved): Draft submitted 18 hours past milestone due to travel delay; creator added 2 bonus Stories to compensate.',
  },
  {
    id: 'bc-aria',
    initials: 'AP',
    name: 'Aria Patel',
    handle: '@ariapatel',
    avatar: '/images/creator-aria-patel.jpg',
    niche: 'Lifestyle & Tech',
    followers: '610K',
    engagementRate: '5.9%',
    pitchQuote: 4200,
    description:
      'Studio-grade shelfie aesthetics, YouTube Shorts deep dives, and high-converting link-in-bio product breakdowns.',
    rating: '5.0',
    dealCount: 34,
    status: 'clean',
    statusLabel: '0 issues · Top Performer',
    statusTone: 'emerald',
    onTimeDrafts: '100%',
    avgRoas: '5.6×',
    ftcCompliance: '100%',
    reviewQuote:
      'Brand review (Norden Audio): "Best creative partner we hired all year. Zero revisions needed and crisp color grading."',
  },
  {
    id: 'bc-marcus',
    initials: 'MV',
    name: 'Marcus Vance',
    handle: '@marcusv',
    niche: 'Grooming',
    followers: '290K followers',
    engagementRate: '4.1%',
    pitchQuote: 2100,
    description:
      "Minimalist men's grooming and travel essentials with strong TikTok Shop conversion hooks.",
    rating: '4.0',
    dealCount: 9,
    status: 'flagged',
    statusLabel: 'Watchlist: Missing #ad tag once',
    statusTone: 'rose',
    onTimeDrafts: '89%',
    avgRoas: '3.1×',
    ftcCompliance: '89%',
    reviewQuote:
      'Flagged Issue (Oct 2026): Published Reel without #ad disclosure; corrected within 2 hours after Collabs automated compliance alert.',
  },
];

export const COLLAB_FLOW_STATES: CollabFlowStateSpec[] = [
  {
    num: '01',
    shortTitle: 'Agreed & Funded',
    title: 'Agreed & Escrow Funded',
    badge: 'Contract Signed',
    badgeTone: 'emerald',
    owner: 'Both parties agreed · $3,400 locked in Collabs Escrow',
    desc: "Solstice Skincare accepted Maya Lin's $3,400 pitch. Mutual usage rights, deliverables, and 48h review SLAs are locked.",
    creatorNext:
      'Confirm your shipping address so Solstice can dispatch the Barrier Repair Serum sample kit.',
    brandNext:
      'Dispatch sample product and enter tracking number to move into production.',
    creatorCta: 'Confirm Sample Address',
    brandCta: 'Mark Product Shipped',
  },
  {
    num: '02',
    shortTitle: 'In Production',
    title: 'Product Shipped & In Production',
    badge: 'Filming Active',
    badgeTone: 'neutral',
    owner: 'Waiting on: Maya Lin · Draft due Dec 22',
    desc: 'Sample kit delivered Dec 19. Creator is filming 2× AM/PM skincare Reels and 3× Story frames per the creative brief.',
    creatorNext:
      'Upload your draft Reels & Stories with #ad disclosure to submit for brand review.',
    brandNext: 'Creator is filming. Drafts are scheduled to arrive by Dec 22.',
    creatorCta: 'Submit Drafts for Review',
    brandCta: 'Preview Brief Checklist',
  },
  {
    num: '03',
    shortTitle: 'Draft Submitted',
    title: 'Draft Submitted for Review',
    badge: 'Awaiting Brand Review',
    badgeTone: 'amber',
    owner: 'Waiting on: Solstice Skincare · 48h auto-approval SLA active',
    desc: 'Maya Lin uploaded 2× high-res IG Reels and 3× Story frames with FTC #ad disclosure tags. Brand has 48 hours to review.',
    creatorNext:
      'Brand team is reviewing your Reels. Escrow auto-releases if no changes requested by Dec 24.',
    brandNext:
      'Review uploaded drafts and either approve to go live or leave timestamped revision notes.',
    creatorCta: 'View Brand Review Status',
    brandCta: 'Start Brand Review',
  },
  {
    num: '04',
    shortTitle: 'Brand Review',
    title: 'Brand Review & Revisions',
    badge: '1 Minor Note',
    badgeTone: 'amber',
    owner: 'Active: Timestamped feedback at 0:08',
    desc: 'Solstice requested brightening the serum texture close-up at 0:08. 1 included revision round is active.',
    creatorNext:
      'Upload revised cut addressing the 0:08 close-up note to trigger final approval.',
    brandNext: 'Approve the updated cut to unlock publishing and live UTM tracking.',
    creatorCta: 'Upload Revised Cut',
    brandCta: 'Approve Final Cut',
  },
  {
    num: '05',
    shortTitle: 'Approved & Live',
    title: 'Approved & Live',
    badge: 'Tracking ROAS',
    badgeTone: 'emerald',
    owner: 'Content published · UTM & whitelisting active',
    desc: 'Reels and Stories are live on @mayalin. Collabs is tracking clicks, conversions, and 30-day whitelisting rights.',
    creatorNext:
      'Live links verified. Your $3,400 escrow payout is queued for instant release.',
    brandNext:
      'Verify live post links and release the $3,400 escrow milestone to Maya Lin.',
    creatorCta: 'Trigger Instant Payout',
    brandCta: 'Release $3,400 Escrow',
  },
  {
    num: '06',
    shortTitle: 'Payout Released',
    title: 'Payout Released & Rated',
    badge: 'Completed',
    badgeTone: 'emerald',
    owner: '$3,400.00 settled via Instant ACH · Mutual ratings open',
    desc: 'Funds settled in 1.8 hours with $0 creator fees. Both parties can now leave a verified trust rating.',
    creatorNext:
      'Rate Solstice Skincare (payout speed & brief clarity) to help other creators.',
    brandNext:
      "Rate Maya Lin (delivery & creative quality) for your team's creator bench.",
    creatorCta: 'Leave Brand Rating',
    brandCta: 'Leave Creator Rating',
  },
];

export function formatCurrency(amount: number, showDecimals = false): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: showDecimals ? 2 : 0,
    maximumFractionDigits: showDecimals ? 2 : 0,
  }).format(amount);
}
