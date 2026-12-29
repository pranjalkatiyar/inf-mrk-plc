# Influencer Marketplace Features

This document lists the planned marketplace features separately from the
application and development flow diagrams.

## 1. User roles

### Influencer

- Register, sign in, and select the influencer role
- Complete profile and onboarding
- Add biography, niche, location, rates, and portfolio
- Link an Instagram account
- Submit information for manual verification
- Search and filter available campaigns
- Receive campaign invitations
- Apply to campaigns
- Track applications and invitations
- Join private deal conversations
- Receive, accept, decline, or counter structured offers
- Agree to deliverables, price, deadlines, revision limits, usage rights, and
  exclusivity terms
- Complete Stripe Connect hosted onboarding
- Submit content using private files or links
- Respond to revision requests
- Track approval and payout status
- Raise reports or disputes
- Review brands after completed deals
- Receive email, push, and in-app notifications

### Brand

- Register, sign in, and select the brand role
- Complete company and billing profile
- Submit business verification information
- Create, edit, publish, archive, and manage campaigns
- Define campaign briefs, audience, budget, deliverables, and dates
- Search and filter influencer profiles
- Save creators and create shortlists
- Invite influencers to campaigns
- Review incoming applications
- Start private deal conversations
- Create offers and respond to counteroffers
- Confirm deal terms and accept agreement snapshots
- Authorize payment through Stripe-hosted interfaces
- Review submitted content
- Request revisions within the agreed limit
- Approve deliverables
- Track invoices, refunds, and transaction history
- Raise reports or disputes
- Review influencers after completed deals
- Receive email, push, and in-app notifications

### Administrator

- Sign in through protected administrator access
- Review influencer and brand verification requests
- Approve or reject verification with recorded reasons
- Moderate users, profiles, campaigns, and reported content
- Warn, restrict, suspend, or block accounts
- Inspect campaigns, conversations, agreements, and deal history when
  authorized for an investigation
- Review reports and blocked-user activity
- Resolve disputes manually
- Approve supported refund, payout, or resume-work outcomes
- Investigate failed payments, refunds, transfers, and payouts
- Reconcile payment state with provider events
- Review basic marketplace metrics
- View an audit history of sensitive operations

## 2. Foundation features

### Applications

- Responsive Next.js web application
- Expo/React Native application for iOS and Android
- Shared TypeScript models, validation, permissions, API client, and design
  tokens
- Shared backend for web and mobile
- Environment configuration and continuous integration

### Authentication and onboarding

- Authentication in the core API: email and password, Google and Apple
  sign-in, short-lived access tokens, and rotating refresh tokens
- Registration, login, logout, and session management
- Influencer, brand, and administrator roles
- Role selection during onboarding
- Role-specific profile setup
- Contact verification
- Secure password and account recovery flows

### Data and storage

- PostgreSQL data model for users, profiles, social accounts, campaigns,
  applications, invitations, conversations, messages, offers, agreements,
  deliverables, payments, reviews, reports, and audit events
- Private file storage
- Signed access to protected uploads
- File type and size validation
- Realtime messaging and status updates

### Security

- Server-side authorization for every sensitive operation
- Role- and ownership-based access policies enforced in the API
- Protected administrator capabilities
- Authentication and messaging rate limits
- Payment webhook signature verification
- Idempotent payment event processing
- Auditable deal, payment, moderation, and dispute actions
- Payment card data kept outside the application

## 3. Marketplace features

### Profiles

- Influencer public profile
- Influencer portfolio and media kit
- Niche, location, rates, and availability
- Instagram profile link
- Manual social-account verification
- Brand public profile
- Company information and website
- Verification status
- Ratings and completed-deal history where appropriate

### Campaigns

- Campaign creation and editing
- Draft, published, paused, closed, and archived states
- Campaign brief and goals
- Target audience and creator criteria
- Budget and proposed compensation
- Deliverables and schedule
- Application deadline
- Campaign moderation

### Discovery

- Influencer search
- Campaign search
- Filters for relevant profile and campaign attributes
- Profile and campaign details
- Saved creators
- Brand shortlists
- Applications
- Direct invitations
- Application and invitation status tracking

### Social feed and jobs board

Full detail is in [SOCIAL_FEED_AND_JOBS.md](SOCIAL_FEED_AND_JOBS.md).

- Posts with text, images, video, links, and niche tags
- Follow users and niches
- Home feed and niche feeds
- Likes, comments, and one level of replies
- Jobs board by niche, "Jobs for you", and saved jobs
- Job applications with a pitch and proposed rate
- Job-to-deal handoff into the paid-deal workflow
- Reporting, blocking, and moderation of posts, comments, and jobs

## 4. Deal-room features

### Messaging

- Private conversations between matched brands and influencers
- Realtime messages
- Conversation access restricted to participants and authorized
  administrators
- Message notifications
- Rate limiting and abuse reporting

### Offers and negotiation

- Structured offers and counteroffers
- Offer version history
- Offer acceptance, rejection, and expiration
- Agreed price
- Deliverable definitions
- Delivery deadlines
- Revision limits
- Content usage rights
- Exclusivity terms
- Agreement snapshot generated from accepted terms
- Acceptance by both parties
- Guarded deal-state transitions

## 5. Payment features

- Stripe Connect hosted creator onboarding
- Brand payment authorization
- Platform commission
- Provider-confirmed payment status
- Creator payout after deliverable approval
- Full and partial refunds where supported by policy
- Cancellation handling
- Failed-payment retry
- Failed-payout investigation and retry
- Invoice and transaction history
- Signed and idempotent webhook processing
- Payment reconciliation tools for administrators

The platform must not describe these payment flows as legal escrow unless an
appropriately licensed escrow arrangement is established.

## 6. Delivery and completion features

- Private file or external-link submission
- Submission deadlines
- Brand review workflow
- Revision requests with feedback
- Enforcement of agreed revision limits
- Revised-content submission
- Deliverable approval
- Payout trigger after approval
- Completion notifications
- Mutual post-deal ratings and reviews

## 7. Trust and safety features

- Influencer identity or social-account verification
- Brand business verification
- User, campaign, and content reporting
- User blocking
- Account and campaign moderation
- Manual dispute workflow
- Agreement, message, submission, and payment evidence review
- Basic fraud monitoring
- Payment investigation
- Moderation and dispute audit history
- Manual administrator intervention

## 8. Notification features

- In-app notifications
- Email notifications
- Mobile push notifications
- Application and invitation updates
- New message and offer alerts
- Agreement and payment updates
- Submission, revision, and approval alerts
- Payout, refund, report, and dispute updates
- Notification preferences

## 9. Analytics and operations

- Product analytics
- Error monitoring
- Profile-completion funnel
- Brand-to-influencer contact rate
- Offer acceptance rate
- Completed paid deals
- Time to agreement
- Time to completion
- Refund and dispute rates
- Repeat marketplace usage
- Basic administrator marketplace dashboard
- Support and incident-management process

## 10. Testing and release features

- Automated authorization-policy tests
- Deal-state transition tests
- Payment webhook and idempotency tests
- Messaging tests
- Private-upload tests
- Critical web and mobile integration tests
- Responsive-layout testing
- Accessibility testing
- Security checks
- Seeded demonstration and pilot accounts
- App Store and Play Store builds
- Privacy policy and terms
- Payment, cancellation, refund, content-rights, tax, and moderation policies
- Controlled pilot rollout

## 11. MVP acceptance criteria

- A verified brand can discover an influencer, agree to structured terms, pay
  through the platform, approve submitted work, and trigger a recorded payout.
- An influencer can complete onboarding, apply to or receive opportunities,
  negotiate terms, submit deliverables, and view payment status on web and
  mobile.
- An administrator can review users and reports, inspect authorized transaction
  history, and intervene manually in disputed deals.
- Every sensitive operation is authorized server-side, auditable, and covered
  by at least one automated integration test.

## 12. Deferred growth features

These features are intentionally excluded from the MVP and should be considered
only after the pilot validates the core paid-deal workflow:

- Approved Instagram API metrics
- AI creator recommendations
- Automated pricing recommendations
- Fake-follower detection
- Advanced fraud detection
- Affiliate links and discount codes
- Advanced campaign analytics
- Agency accounts
- Subscription plans

