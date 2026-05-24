## Goal

When a visitor clicks a result card in the home page's "results" section and then taps the back arrow on the detail page, they should land back on the home page right where they clicked — no intro replay, no scroll to top. Clicks that originate from the dedicated `/results` page must keep working exactly as they do today.

## Approach

Tag each entry into the detail page with where it came from, then read that tag on the way back.

### 1. Home page cards — `src/components/CaseStudies.tsx`
- Change the `<Link to={...}>` on each card to pass router state: `state={{ from: "home" }}`.
- No visual changes.

### 2. Results page cards — `src/pages/Results.tsx`
- Leave as-is (they implicitly mean "from results"). No state needed.

### 3. Detail page — `src/pages/CaseStudyDetail.tsx`
- Read `location.state?.from` via `useLocation()`.
- Replace the static `<Link to="/results">back to results</Link>` with a button that:
  - If `from === "home"`: `navigate("/", { state: { skipIntro: true, scrollTo: "case-studies" } })`.
  - Otherwise: `navigate("/results")` (current behavior).
- Update the label conditionally: "back to home" vs "back to results".
- Keep the "other work" cards pointing to `/results/:slug` (no state — clicking one of these from a detail page should behave like a fresh results browse).

### 4. Skip the hello intro on return — `src/components/HelloIntro.tsx`
- Read `useLocation().state?.skipIntro`. If true, initialize `show` to `false` so the intro never mounts.
- First-time home visits are unaffected (no state present).

### 5. Restore scroll position — `src/App.tsx`
- The current `ScrollToTop` always scrolls to `(0,0)` on route change. Update it to:
  - If `location.state?.scrollTo` is a string, find that element by id and `scrollIntoView({ behavior: "instant", block: "start" })` (fallback to top if not found yet — use a short `requestAnimationFrame` to wait for the home page to mount).
  - Otherwise, keep the existing `window.scrollTo(0, 0)` behavior.

## Out of scope

- The `/results` index page and its cards.
- Any styling/layout changes on the detail page beyond the back link's label and target.
- Persisting exact pixel scroll offset — scrolling to the `#case-studies` section anchor is enough and matches how the rest of the site navigates.

## Technical notes

- React Router v6 `Link`/`navigate` both accept a `state` option that's available via `useLocation().state` on the next page.
- `HelloIntro` only needs to check state once on mount; no need to listen for changes.
- Using `behavior: "instant"` (or omitting `behavior`) avoids a jarring smooth-scroll animation on back-navigation.