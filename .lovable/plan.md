## Scope
Deepen all three portals to platform-grade depth (Grin/Upfluence/Modash level), focusing on frontend/presentation. No DB schema changes — anything that needs new tables (payouts, earnings, shortlists, audit) is built as UI on top of existing data or `localStorage` so it ships now and we wire to real tables later.

## Shared shell upgrade

**`src/components/connect/PortalShell.tsx`** — rewrite on top of shadcn `Sidebar` + `SidebarProvider`.
- Collapsible icon-rail sidebar with grouped nav (Workspace / Settings).
- Top bar keeps: workspace label, search input that opens command palette, notifications bell, role switch back to landing, sign out.
- Sidebar trigger lives in the top bar so it's always reachable.

**New `src/components/connect/CommandPalette.tsx`** — `⌘K` / `Ctrl+K` opens shadcn `CommandDialog`. Items are derived from the active portal's nav + quick actions ("new brief", "edit profile", "view media kit", etc.). Keyboard-driven.

**New `src/components/connect/NotificationsDrawer.tsx`** — shadcn `Sheet` triggered by the bell. Reads from existing `notifications` table for the current user (RLS already allows). Mark-as-read on click. Live updates via `supabase.channel('notifications')` postgres_changes subscription.

**New `src/components/connect/Sparkline.tsx`** and **`src/components/connect/Funnel.tsx`** — thin wrappers over `recharts` (`LineChart`, `AreaChart`, `BarChart`). KPI tiles get a 7-day sparkline footer; brand funnel uses a real chart instead of the CSS bars.

**New `src/components/connect/DataTable.tsx`** — generic shadcn `Table` + checkbox column + `Toolbar` (search, filter chips, bulk action menu). Used by admin tables.

**New `src/components/connect/FilterChips.tsx`** — multi-select chip row used by Discover and admin tables.

**New `src/components/connect/Skeletons.tsx`** — `RowsSkeleton`, `CardsSkeleton`, `KpiSkeleton` for consistent loading.

Install: `recharts`, `cmdk` (shadcn `command` already pulls it), `dnd-kit/core` + `dnd-kit/sortable` for kanban.

## Influencer portal depth

`src/pages/connect/InfluencerPortal.tsx` — keep current dashboard/profile, add sub-routes:
- **`/connect/influencer/opportunities`** — full opportunities browser. Cards for each proposal the influencer is in, with agency pitch, brand name (via `proposals` join), status pill, accept/decline (where status allows — influencers don't have an UPDATE policy on proposals, so this is read + "interested" toggle stored in `localStorage` for now, with a TODO note).
- **`/connect/influencer/earnings`** — KPI tiles (lifetime, last 30d, pending) + recharts area chart of approved-proposal count by month. All derived from existing `proposals` rows; clearly labelled "estimated" until a payouts table exists.
- **`/connect/influencer/messages`** — placeholder threaded UI with empty state ("Messaging launches with v2") — keeps the route real and the sidebar honest.
- Dashboard: KPI tiles gain sparklines.

## Brand portal depth

`src/pages/connect/BrandPortal.tsx` — keep current dashboard, deepen the rest:
- **`/connect/brand/discover`** — new faceted Discover grid. Brands cannot SELECT `influencer_profiles` directly (RLS), so the grid surfaces *only* influencers already attached to one of the brand's non-draft proposals (via the existing `get_proposal_influencers` RPC, aggregated across proposals). Facets: niche multi-select, follower range, engagement min slider, location text search. Hover reveals quick-view sheet with full bio, socials, demographics.
- **`/connect/brand/shortlists`** — local-only shortlists (`localStorage`, keyed by brand user id). Add/remove influencer chips from Discover, organize into named lists ("Q1 launch", etc.). Marked as "saved on this device" until backed by a table.
- **`/connect/brand/briefs`** — replace the single dialog with a 4-step wizard (Basics → Goals → Audience → Budget & tier). Same insert at the end.
- **`/connect/brand/proposals`** — wide proposal cards: header with brand-side metadata, expanded influencer grid (cards with photo, handle, agency pitch, follower range, engagement), inline approve / decline / request-changes buttons that update `proposals.status` (allowed for non-draft, enforced by trigger).
- **`/connect/brand/campaigns`** — list view by `kanban_status` with a timeline strip per campaign + a Performance tab (recharts placeholder until real metrics exist).
- **`/connect/brand/billing`** — keep existing tiers grid, add invoice history table (empty state, "no invoices yet"). Surfaced for plan parity.
- Dashboard funnel becomes a real recharts horizontal bar.

## Admin portal depth

`src/pages/connect/AdminPortal.tsx`:
- **Dashboard** — KPI grid: pending influencers, pending brands, open briefs, proposals awaiting brand review, campaigns in flight. Each with sparkline.
- **`/connect/admin/influencers`** and **`/connect/admin/brands`** — both move to `DataTable` with bulk approve / reject / set tier. Row click opens detail Sheet with full profile + admin notes panel (writes to `admin_notes`).
- **`/connect/admin/briefs`** — same DataTable + status filter chips. Open brief → side panel with full content + "Build proposal" button that navigates to proposal builder.
- **`/connect/admin/proposals`** — two-column builder: left = brief + brand context, right = curated influencer list (search all influencer profiles — admins have SELECT). Add `agency_pitch` per influencer, save as draft, send (status → sent).
- **`/connect/admin/campaigns`** — Kanban board (`@dnd-kit/core` + `@dnd-kit/sortable`) with four columns matching `campaign_kanban` enum. Drag updates `kanban_status`.
- **`/connect/admin/payouts`** — UI-only queue derived from approved proposals. Mark-as-paid is local state with a clear "syncs to ledger in v2" badge.
- **`/connect/admin/audit`** — table view of `admin_notes`, filterable by target_type, with a "new note" inline form.

## Polish pass
- Replace ad-hoc loading divs with `Skeletons.tsx` everywhere.
- Replace inline "no data" strings with `EmptyState` everywhere.
- Sparkline footers on every KPI card across all three dashboards.
- `framer-motion` page transitions on portal routes (fade + 4px translate, 200ms) matching the brutalist editorial register.
- All new components stay on existing design tokens — no raw hex.

## Tech notes
- New packages: `recharts`, `@dnd-kit/core`, `@dnd-kit/sortable`. `cmdk` already comes with shadcn `command`.
- No DB migration in this pass. Anywhere we use placeholder/local data, the code carries a `// TODO(real-data)` comment naming the table that would back it (payouts, earnings, shortlists, messages).
- Realtime: enable `notifications` in `supabase_realtime` publication if not already — actually that *is* a tiny migration. Will run it if needed and call out.
- File-count target: roughly 9 new shared components + 8 new portal sub-pages + 3 portal-shell rewrites. Big turn — will batch the writes.

## Out of scope (named so it doesn't surprise later)
- Real payments / Stripe integration.
- Real messaging.
- Influencer self-discovery for brands (RLS-bounded as documented above).
- Persistent shortlists / payouts ledger / audit beyond `admin_notes`.
