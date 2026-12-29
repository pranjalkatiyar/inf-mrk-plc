# Collabs

A creator and brand collaboration marketplace built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4**. Creators can browse pre-funded brand briefs, build media kits, pitch campaigns, track deal workflows, and manage escrow payouts—while brands can discover vetted creators, launch briefs, review ratings, and release milestones.

---

## Tech Stack

- **Framework:** Next.js 15.4 (App Router) & React 19
- **Language:** TypeScript 5.9 (strict mode)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`)
- **UI & Icons:** `lucide-react` icons, `motion` animations, `clsx` + `tailwind-merge`
- **Fonts:** `Plus Jakarta Sans` (display), `DM Sans` (body), and `JetBrains Mono` (tabular numbers) via `next/font/google`
- **State & Persistence:** React Context (`CollabsProvider`) persisted to browser `localStorage`

---

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables (optional for current client-side state):**
   Copy `.env.example` to `.env.local` if you plan to connect server-side services later:
   ```bash
   cp .env.example .env.local
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Build the production bundle |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint across the repository |
| `npm run clean` | Remove Next.js build cache (`next clean`) |

---

## Routes & Pages

All pages live under `app/`:

| Route | Purpose |
| --- | --- |
| `/` | Main landing page with interactive hero modes (Creator Hub, Brand Console, Escrow & Payouts), brand marquee, platform overview, and creator/brand highlights |
| `/marketplace` | Searchable, niche-filtered marketplace with **Open Brand Briefs** and **Vetted Creators** tabs (`?tab=creators`), **View all** / **More** / **Show less** pagination, and pitch/brief modals |
| `/for-creators` | Creator overview highlighting verified media kits, deal flow, and fast escrow payouts |
| `/for-brands` | Brand overview featuring creator matching, campaign management, and ROI metrics |
| `/start-as-creator` | Creator onboarding form with niche selection and toggleable TikTok, Instagram, and YouTube account connections |
| `/hire-creators` | Brand onboarding and campaign launch flow |
| `/media-kit-builder` | Customize creator media kit profile details, rates, and deliverable packages |
| `/pitch-brief` | Dedicated creator brief-pitching workflow |
| `/creator-deals` | Creator view of open deals, verified brand ratings, payout speed, and issue history |
| `/brand-deals` | Brand console for reviewing creator pitches, delivery ratings, ROAS history, and compliance flags |
| `/collab-flow` | Interactive 6-step active collaboration state machine (Agreed & Funded → In Production → Draft Submitted → Brand Review → Approved & Live → Payout Released) with role switching |
| `/payouts` | Escrow vault and transaction ledger with milestone release tracking |
| `/connect-payout` | Add and manage creator payout methods (Instant ACH, Debit Transfer, SEPA / Wire) |

---

## Project Structure

```text
├── app/                   # Next.js App Router pages, layout, and global CSS
│   ├── globals.css        # Tailwind v4 @theme inline tokens and keyframe animations
│   ├── layout.tsx         # Root layout with fonts, CollabsProvider, Navbar, and Footer
│   └── ...                # Feature routes listed above
├── components/            # Shared UI components and modals
│   ├── CollabsProvider.tsx # Global state context & localStorage persistence
│   ├── HomeView.tsx       # Landing page view
│   ├── Navbar.tsx         # Top navigation bar
│   ├── Footer.tsx         # Site footer
│   ├── ModalShell.tsx     # Reusable modal wrapper
│   ├── SafeImage.tsx      # Next.js <Image> wrapper with graceful error fallback
│   ├── BriefPitchModal.tsx
│   ├── SendBriefModal.tsx
│   ├── LaunchCampaignModal.tsx
│   ├── MediaKitModal.tsx
│   └── ConnectPayoutModal.tsx
├── hooks/
│   └── use-mobile.ts      # Responsive viewport hook using useSyncExternalStore
├── lib/
│   ├── collabs-data.ts    # TypeScript types, seed datasets, and currency formatter
│   └── utils.ts           # cn() Tailwind class merging helper
├── public/images/         # Editorial creator portraits and campaign studio imagery
└── design/                # Original exported HTML design references and prompt notes
```

---

## State & Data Model

This project runs **client-side with curated seed data**—no database or backend server is connected yet.

- Initial data lives in `lib/collabs-data.ts`:
  - `INITIAL_CREATORS` (3 featured creators used on `/for-brands` and `/for-creators`)
  - `MARKETPLACE_CREATORS` (6 total creators shown in `/marketplace?tab=creators`)
  - `INITIAL_BRIEFS` (6 pre-funded brand briefs shown in `/marketplace`)
  - `INITIAL_PACKAGES`, `INITIAL_LEDGER_ENTRIES`, `INITIAL_PAYOUT_METHODS`, `INITIAL_MEDIA_KIT_PROFILE`
  - `CREATOR_DEALS_LIST`, `BRAND_CREATOR_RATINGS`, `COLLAB_FLOW_STATES`
- User actions (onboarding profile, submitted pitches, sent briefs, edited media kit packages, payout methods, escrow releases, collab flow progress, and mutual ratings) are persisted locally in the browser under the `localStorage` key:
  ```text
  collabs_workspace_state_v2
  ```
- To reset the workspace back to its initial state, clear `collabs_workspace_state_v2` from your browser's Application → Local Storage inspector and refresh the page.

---

## Design System

Core tokens are defined in `app/globals.css`:

| Token | Value | Usage |
| --- | --- | --- |
| `canvas` | `#F7F7F5` | Page background |
| `panel` | `#F3F2EF` | Soft section and filter containers |
| `card` | `#FCFCFB` | Elevated cards and form surfaces |
| `hairline` | `#E7E7E4` | Borders and dividers |
| `ink` | `#111111` | Primary text and dark pill buttons |
| `ink-muted` | `#6B6B6B` | Secondary copy and metadata |
| `surface-variant` | `#E5E2E1` | Subtle hover and muted surfaces |

Use `.font-display` for headings and `.font-tabular` for aligned currency amounts, ratings, and metrics.

---

## Notes & Next Steps

- `design/` contains the static HTML reference screens the app was built from.
- All interactions currently persist in `localStorage`. Connecting a real backend (such as Firestore or PostgreSQL), authentication, and payment/payout APIs is a natural next step when moving from prototype to production.
- Check `npm run lint` and `npm run build` before deploying any changes.
