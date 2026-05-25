## Diagnosis

When a user signs in or signs up on `/connect/auth`, the code calls `nav("/connect")`. The `/connect` route was changed to the new marketing landing page (`ConnectLanding`), which does NOT auto-redirect signed-in users — it only shows a small "continue to your portal" bar at the top. Result: every successful login feels like it "kicks you back to the landing page" and the portals appear unreachable.

The actual role-based router is at `/connect/route` (`ConnectIndex`), which correctly forwards to `/connect/influencer`, `/connect/brand`, or `/connect/admin`. The auth page just isn't pointing there.

`ProtectedRoute` itself is fine — it would render the portal correctly if the user ever arrived at `/connect/influencer` or `/connect/brand`.

## Fix

1. **`src/pages/connect/ConnectAuth.tsx`** — after both sign-in and sign-up success, navigate to `/connect/route` instead of `/connect`. That page waits for the role to load and forwards to the correct portal.

2. **`src/pages/connect/ConnectLanding.tsx`** — keep it public for logged-out visitors, but when a signed-in user with a known role lands on `/connect` directly (e.g. via the nav menu or a bookmark), auto-redirect them to `/connect/route` after a short delay so they don't get stuck on the landing page. Keep the existing "continue to your portal" bar as a visible fallback while the redirect resolves.

3. **Sanity-check the role fetch path.** `ConnectAuthProvider.fetchRole` runs inside `onAuthStateChange` via `setTimeout(..., 0)` but does not toggle `loading`. That's correct — `loading` is only the initial-session gate, and `ProtectedRoute` falls back to `/connect/auth` if `role` is momentarily null. Since `ConnectIndex` also waits on `loading`, the user will briefly see "Loading…" then land in the right portal. No change needed here unless the redirect still flickers after fix #1, in which case we'll also have `ConnectAuth.tsx` await the role before navigating.

## Out of scope

- Deeper portal UI work (the in-depth Brand/Admin upgrades discussed earlier) is unrelated to this routing bug. Once login lands users in the portal again, we can resume that work in a follow-up.
- No DB or auth-config changes.
