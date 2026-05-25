## Goal

Turn `/connect` into a proper marketing landing page, add a clear entry point from the main Revenhaus site, and level the three portals up from "clean dashboard" to "platform-grade" UI with more depth.

---

## 1. `/connect` landing page

Replace the current `ConnectIndex` redirect with a real marketing page. Signed-in users still auto-route to their portal; everyone else sees the landing.

Sections (Revenhaus brutalist editorial language, dark + gold, grain, big type):

- **Hero** — "Revenhaus Connect" wordmark, one-line promise ("the creator + brand operating system behind 4x+ ROAS campaigns"), dual CTA: `Sign in` / `Get started`. Looping muted hero visual.
- **What it is** — 3-up explainer: For Creators / For Brands / For Ops, each with icon, headline, 2-line copy.
- **How it works** — 4-step horizontal timeline (Apply → Get matched → Run campaign → Get paid / Track ROAS).
- **Feature grid** — bento-style: Discovery, Briefs, Proposals, Campaigns, Media kits, Payouts, Analytics, Messaging.
- **Proof strip** — logos + the headline 4x ROAS stat + 1–2 short testimonials.
- **Role-aware CTA** — "Are you a creator or a brand?" two large cards, each linking to `/connect/auth?role=creator|brand`.
- **FAQ** (5 items) + final CTA banner.
- **Footer** mirrors the main site footer.

Routing changes:
- `/connect` → new `ConnectLanding` page (public).
- Inside the page, if `useAuth()` returns a signed-in user with a role, render a small "Continue to your portal" bar at the top instead of auto-redirecting, so the landing stays reachable.
- Keep `/connect/auth`, `/connect/influencer`, `/connect/brand`, `/connect/admin` as today.

## 2. Entry from main Revenhaus site

- Add a `Connect` link in `Navbar.tsx` (desktop + mobile menu), styled like the existing nav items, routing to `/connect`.
- Add a dedicated `ConnectTeaser` section on the home page (slotted in `Index.tsx` between `Services` and `CaseStudies`): short pitch, the 4x ROAS line, "Explore Revenhaus Connect →" CTA.
- Add a Connect link to `Footer.tsx` under a "Platform" column.

## 3. Portal upgrades (Influencer / Brand / Admin)

Common upgrades across all three:
- **Real sidebar** — migrate `PortalShell` to shadcn `Sidebar` (collapsible icon mode), grouped sections, active route highlighting, mini-collapse with icons, persistent `SidebarTrigger` in the topbar.
- **Command palette** (`⌘K`) using shadcn `Command` — jump to any page, search creators/brands/briefs.
- **Global notifications drawer** — Sheet listing rows from `notifications` with mark-as-read.
- **Skeletons + empty states** everywhere data loads.
- **Activity feed** primitive (timeline list) reused across portals.
- **Charts** — add `recharts` for sparklines, funnel, bar/line trends on dashboards.
- **Saved views / filter chips** on list pages.

### Influencer portal — new depth
- **Dashboard**: KPI tiles (active campaigns, pending proposals, earnings YTD, profile strength), "Next steps" checklist, recent activity, earnings sparkline.
- **Profile** as a multi-tab wizard with live preview pane (Overview, Socials, Audience, Rates, Media Kit).
- **Auto-generated Media Kit page** (separate route `/connect/influencer/media-kit/preview`) populated from profile data, shareable public URL toggle, "Download as PDF" stub.
- **Opportunities** browser — filterable list of open briefs with match score badge.
- **Earnings** page — table of payouts + chart.
- **Messages** stub (list view; real chat out of scope).

### Brand portal — new depth
- **Dashboard**: funnel (Briefs → Proposals → Approved → Live → Completed), spend vs ROAS chart, top creators tile, recent activity.
- **Discover**: faceted filters (niche, platform, follower range, country, engagement), grid of creator cards with quick-view Sheet showing audience/rates/media kit.
- **Shortlists** — save creators to named lists.
- **Briefs**: multi-step builder (Goals → Deliverables → Budget → Targeting → Review), card list with stage stepper.
- **Proposals**: full-width cards with locked/revealed creator state, in-line approve/decline, comments.
- **Campaigns**: timeline view + content approvals tab + performance tab (impressions, engagement, ROAS).
- **Billing**: invoices list, plan tier card, payment method.

### Admin portal — new depth
- **Ops Dashboard**: pipeline KPIs, weekly signups chart, queue counters (proposals to review, payouts pending).
- **Influencers / Brands**: data tables with search, faceted filters, bulk actions, detail Sheet with admin notes.
- **Proposal builder**: two-column (brief on left, creator picker on right) with margin calculator.
- **Campaigns Kanban**: dnd-kit board (Draft → Live → Wrapping → Completed) with card drag, already installed.
- **Payouts queue**: table with approve/reject.
- **Audit log** view of `admin_notes` + recent admin actions.

---

## Technical notes

- New files:
  - `src/pages/connect/ConnectLanding.tsx` (+ section components under `src/components/connect/landing/`).
  - `src/components/connect/CommandPalette.tsx`, `NotificationsDrawer.tsx`, `ActivityFeed.tsx`, `DataTable.tsx`, `FilterChips.tsx`, `Sparkline.tsx`, `Funnel.tsx`.
  - New sub-routes inside each portal (media kit preview, earnings, shortlists, billing, payouts, audit).
- `App.tsx`: swap `/connect` route element from `ConnectIndex` to `ConnectLanding` (keep `ConnectIndex` for an internal `/connect/route` redirect helper, or delete).
- `PortalShell.tsx`: rewrite on top of shadcn `Sidebar` + `SidebarProvider`.
- No DB schema changes; everything reads from existing tables. Public media-kit sharing only flips an existing-or-added boolean on `influencer_profiles` — flag for confirmation before building if it requires a column.
- Recharts is the only new dep; dnd-kit already added.

## Out of scope (this pass)

- Real-time chat/messaging
- Payment processing
- New auth flows
- Any change to Supabase schema beyond an optional `media_kit_public` flag (will confirm before adding)

## Suggested build order

1. Landing page + Navbar/Footer/home teaser entry points.
2. Shared upgrades: Sidebar rewrite, Command palette, Notifications drawer, charts primitive.
3. Influencer portal depth (dashboard, media kit preview, opportunities, earnings).
4. Brand portal depth (discover + shortlists, brief builder, campaigns timeline, billing).
5. Admin portal depth (tables, proposal builder, kanban polish, payouts, audit).
6. Polish pass: skeletons, empty states, responsive breakpoints.
