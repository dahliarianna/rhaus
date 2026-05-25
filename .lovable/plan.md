
# Portal Redesign — Grin / Upfluence / Modash level

Goal: elevate `/connect` portals from the current basic forms-and-lists UI into a polished, data-rich workspace with proper navigation chrome, dashboards, analytics widgets, and richer detail views — while keeping the existing Revenhaus brutalist-editorial brand language (dark/gold luxury, mono accents) so it doesn't feel like a generic SaaS clone.

## What the top platforms do that we currently don't

Reference UX patterns from Grin / Upfluence / Modash:
- **App shell**: collapsible sidebar + top bar with global search, notifications bell, user menu.
- **Landing dashboard per role** with KPI tiles, recent activity, quick actions, charts.
- **Discovery/search** for influencers with rich cards (avatar, stats, niches, ER, audience demographics) and faceted filters in a left rail.
- **Profile detail pages** (not modals) with tabbed sections: Overview, Audience, Content, Campaigns, Notes.
- **Campaign workspace** with pipeline view, deliverables checklist, timeline, messaging thread.
- **Analytics**: small sparkline/bar charts (recharts) embedded throughout.
- **Empty states** with illustration + CTA instead of "No items".
- **Density toggles**, skeleton loaders, table/grid switches.

## Scope (3 portals)

```text
src/pages/connect/
  InfluencerPortal.tsx   → Dashboard, Profile (tabbed), Opportunities, Campaigns, Notifications
  BrandPortal.tsx        → Dashboard, Discover (influencer search), Briefs, Proposals, Campaigns, Billing, Notifications
  AdminPortal.tsx        → Dashboard, Influencers (table+grid), Brands, Proposals builder, Pipeline (kanban), Notifications
```

## Plan

### 1. New shared shell — `src/components/connect/`
- `PortalShell.tsx` — replaces `PortalLayout`. Uses shadcn `Sidebar` (collapsible icon mode), with:
  - Brand block top (revenhaus connect)
  - Grouped nav with section labels + lucide icons
  - User menu footer (avatar, email, role, sign out) via shadcn `DropdownMenu`
- `PortalTopbar.tsx` — sticky top bar: breadcrumbs, global search (cmd+k stub), notifications popover (live count from `notifications` table), theme toggle, user menu.
- `KpiCard.tsx`, `StatTile.tsx`, `Sparkline.tsx` — reusable widgets.
- `EmptyState.tsx`, `PageHeader.tsx`, `SectionCard.tsx` — consistent primitives.
- `DataTable.tsx` — wrapper around shadcn `Table` with sort, search, pagination.

### 2. Influencer portal
- **Dashboard** (new index): KPI tiles (profile completeness %, status, total opportunities, active campaigns), "Next steps" checklist (upload photo, add socials, etc.), latest notifications, recent proposals you're included in.
- **Profile** rewrite: tabbed (`Overview`, `Socials & Reach`, `Audience`, `Media Kit`). Live profile-strength meter. Avatar drop-zone. Niche chips → shadcn `Badge` + `Command` multi-select. Save bar pinned to bottom.
- **Opportunities**: list of proposals where the influencer is included with brand logo, status, agency pitch.
- **Notifications**: grouped by date, read/unread state.

### 3. Brand portal
- **Dashboard**: KPIs (open briefs, proposals awaiting review, active campaigns, reach delivered), funnel chart (briefs → proposals → approved → live), latest proposals, plan + usage card.
- **Discover** (new): grid of approved influencers (anonymised teaser cards unless surfaced via a proposal — respects existing reveal RPC). Faceted filters: niche, follower range, location, ER. Sort by ER / followers.
- **Briefs**: redesigned cards with stage stepper (existing `BRIEF_STAGES`) using proper shadcn stepper visuals, brief detail drawer, edit/delete.
- **Proposals**: keep reveal flow but redesign as full-width cards with influencer mini-grid, in-line approve/decline, comment thread (uses existing tables).
- **Campaigns**: read-only view of `campaigns` rows tied to approved proposals with timeline.
- **Billing / Plan**: redesigned pricing tier cards with current-plan badge, usage meters.

### 4. Admin portal
- **Dashboard**: ops KPIs (pending influencers, pending brands, briefs in review, proposals out, MRR by tier), recent signups, queue widgets with one-click approve.
- **Influencers**: switch from modal → side `Sheet` detail. Add table view with sort/filters (status, follower range, niche, ER). Bulk approve/reject.
- **Brands**: same upgrade — table + detail Sheet, plan column, last-active.
- **Proposals builder**: two-column layout — left brief + curated picks summary, right searchable influencer pool with avatar cards and add buttons; pitch composer with per-influencer pitch field (uses existing `proposal_influencers.agency_pitch`).
- **Pipeline**: proper kanban with drag-and-drop (dnd-kit, already common in shadcn examples) + WIP counts per column.

### 5. Visual system
- Reuse existing tokens in `index.css` (dark base, gold/primary accent, mono labels).
- Add semantic tokens if missing: `--surface`, `--surface-elevated`, `--border-subtle`, `--success`, `--warning`, `--danger` (replaces ad-hoc `bg-yellow-500/20` etc. used by `Status`).
- New `<StatusPill>` component reads from token map — single source of truth.
- Skeleton loaders for all data fetches.

### 6. Libraries
- `recharts` (already present in shadcn projects) for sparkline + funnel.
- `@dnd-kit/core` + `@dnd-kit/sortable` for kanban.
- `cmdk` (shadcn `Command`) for global search + multi-select chips.
- All other UI from existing shadcn set (`Sidebar`, `Sheet`, `Tabs`, `Table`, `DropdownMenu`, `Popover`, `Badge`, `Progress`, `Skeleton`).

## What is NOT in scope
- New database tables or schema changes (we use existing `influencer_profiles`, `brand_profiles`, `campaign_briefs`, `proposals`, `proposal_influencers`, `campaigns`, `notifications`, `admin_notes`).
- Real-time messaging / chat threads.
- Auth changes (the recent role + email flow stays as-is).
- Discover search is gated by current RLS — brands see only what they're allowed to (proposals reveal flow unchanged).

## Suggested rollout
1. Build shared shell + tokens + status pill.
2. Influencer portal (smallest surface — good shakedown).
3. Brand portal (Dashboard → Briefs → Proposals → Discover → Billing).
4. Admin portal (Dashboard → Influencers → Brands → Proposals builder → Pipeline).
5. Polish pass: empty states, skeletons, responsive tablet breakpoints.

Happy to start with step 1+2 in the first build batch and ship Brand/Admin in follow-up batches so you can react early.
