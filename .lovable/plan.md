## Revenhaus Connect — Refresh Plan

### 1. New Connect landing (`src/pages/connect/ConnectLanding.tsx`)
Theme: **Neon Studio** — deep navy/forest base (`#0d1b2a`, `#1b4332`) with electric mint accents (`#2dd4a8`, `#73ffb8`), mono labels, vibrant gradients. Distinct from the main revenhaus.co brutalist editorial look.

- **Hero (replaces current ROAS line):**
  - Remove "the operating system behind 4x+ roas creator campaigns".
  - New headline: **"where brands meet creators that actually convert."**
  - Sub: "the connect platform — briefs in, campaigns out. built for performance."
  - Animated visual instead of video: a layered creator-portrait marquee (3 staggered rows scrolling opposite directions) over a mint→navy aurora gradient, animated noise grain, and floating "live" status chips ("brief sent", "creator matched", "payout cleared"). All framer-motion driven.
- **Section rewrites** (new copy + new layout):
  - `for brands` — campaign brief → curated shortlist → live ROAS dashboard, in 3 neon cards with hover tilt.
  - `for creators` — apply, get matched, get paid. Stats counters (avg payout, time-to-first-deal).
  - `live network` ticker — fake/real recent activity feed.
  - `pricing/tiers` quick strip.
  - dual CTA: "I'm a brand" / "I'm a creator" → auth.
- ConnectNavbar gets a mint accent variant on `/connect`.

### 2. Auth redesign (`src/pages/connect/ConnectAuth.tsx`)
- Split-screen layout: left = animated mint aurora panel with rotating testimonial chips and live counter ("X creators online"); right = form card.
- Add **username** field:
  - Signup: required, 3–24 chars, `[a-z0-9_]`, uniqueness checked against `profiles.username`.
  - Sign in: single "email or username" field — if it doesn't match an email regex, resolve username → email via an edge function `resolve-username`, then call `signInWithPassword`.
- Polished inputs (icon prefix, focus glow), animated tab toggle, role picker with illustrated cards, password strength meter, validation via zod with inline errors.

### 3. Portal enhancements (`src/pages/connect/BrandPortal.tsx`, `InfluencerPortal.tsx`, shared shell)
- **Mobile sidebar readability fix:** current dropdown has poor contrast. Replace with a proper Sheet (shadcn) that uses solid `bg-background` + `text-foreground`, large hit targets, role-tinted active state. No translucency on mobile.
- **Brand portal additions:**
  - Overview: 4 new animated KPI cards (active campaigns, shortlisted creators, avg ROAS, pending approvals) with sparklines and count-up animations.
  - Creator Discovery page (`brand/Discover.tsx`): filterable grid of influencers (niche, follower range, engagement, availability), shortlist toggle, quick-pitch modal.
  - Campaign Builder enhancements on `brand/Campaigns.tsx`: kanban with drag affordance, brief progress ring, animated status pills.
- **Influencer portal additions:**
  - Earnings page: animated area chart (last 90 days), payout countdown, tier progress bar.
  - Media kit preview gets a live "score" meter + share button.
  - New "Opportunities" feed with neon match-score chips.
- Shared: page-transition fades, skeleton shimmer on load, toast restyle, command palette (`⌘K`) extended with new routes.

### 4. Database & backend
Migration:
- Add `profiles` table: `user_id uuid PK → auth.users`, `username citext unique not null`, `display_name text`, `created_at`. RLS: anyone authenticated can `select` (for username lookup display), only owner can `update/insert`.
- Trigger `handle_new_user` extended to insert username from `raw_user_meta_data.username`.
- Unique partial index on lower(username).
Edge function `resolve-username` (verify_jwt=false): takes `{ identifier }`, returns `{ email }` if username exists, else 404. Used only by sign-in to translate username → email before password auth.

### 5. Technical notes
- All colors added as HSL tokens in `index.css` under a `.connect` scope (mint, aurora-from, aurora-to, neon-glow) + tailwind config extension; components use semantic tokens, no raw hex.
- Animations: framer-motion (already in deps). No new heavy libs.
- Username validation: zod `regex(/^[a-z0-9_]{3,24}$/)`.
- Keep all main-site routes/components untouched.

### Files
**New:** `src/pages/connect/brand/Discover.tsx`, `supabase/functions/resolve-username/index.ts`, migration file.
**Edited:** `ConnectLanding.tsx`, `ConnectAuth.tsx`, `ConnectAuth` context (username support), `ConnectNavbar.tsx`, `PortalLayout.tsx` / `PortalShell.tsx` (mobile sidebar), `BrandPortal.tsx`, `InfluencerPortal.tsx`, `brand/Campaigns.tsx`, `influencer/Earnings.tsx`, `MediaKitPreview.tsx`, `index.css`, `tailwind.config.ts`, App router.
