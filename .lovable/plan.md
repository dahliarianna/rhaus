## Problem

After clicking "create account" on `/connect/auth`, the app navigates to `/connect/route`, which immediately redirects back to `/connect/auth`. Two root causes:

1. **Email confirmation required**: `supabase.auth.signUp` returns no session when confirmation is on. `ConnectIndex` sees `user === null` and sends you back to `/connect/auth`.
2. **Stale closure in `refreshRole`**: even when a session is returned, `refreshRole()` checks the `user` from context state, which is still `null` at that instant (the `onAuthStateChange` callback hasn't flushed yet). So the role is never fetched and `ConnectIndex` sees `role === null` and falls through to `/connect/auth`.

## Fix

### 1. `supabase--configure_auth`
Turn on auto-confirm signups for Revenhaus Connect so the first session is issued immediately on signup (matches the current product expectation of "create account → go straight to portal"). If you want email verification instead, we'll keep it off and take the alternative path below.

### 2. `src/contexts/ConnectAuth.tsx`
- Change `fetchRole` to be callable with an explicit `uid` and to also set/clear loading appropriately.
- Expose `refreshRole(uid?: string)` that uses the passed `uid` first, falling back to current `user.id`. This removes the stale-closure bug.

### 3. `src/pages/connect/ConnectAuth.tsx`
- After `signUp`, read the returned `data.user` / `data.session`:
  - If a `session` exists → `await refreshRole(data.user.id)` then `nav("/connect/route")`.
  - If no `session` (confirmation required) → show "Check your email to confirm your account" and stay on the auth page; do not navigate.
- After `signInWithPassword`, pass `data.user.id` into `refreshRole(data.user.id)` before navigating.
- Add a small "waiting for role" guard: if `refreshRole` resolved with no role (trigger lag), retry once after 400ms before navigating.

### 4. `src/pages/connect/ConnectIndex.tsx`
- While `user` exists but `role` is still `null` (trigger hasn't populated `user_roles` yet on a brand new account), show the existing "Loading…" state instead of redirecting to `/connect/auth`. Add a 3s timeout that then falls back to `/connect/auth` with a toast so we don't hang forever on a truly missing role.

## Out of scope

- No DB schema or trigger changes — the `handle_new_user` trigger already inserts the correct role from `raw_user_meta_data.role`.
- No portal UI changes.
- No new packages.

## Files touched

- `src/contexts/ConnectAuth.tsx` (refreshRole signature)
- `src/pages/connect/ConnectAuth.tsx` (post-signup/signin flow)
- `src/pages/connect/ConnectIndex.tsx` (don't bounce while role loads)
- Auth setting via `supabase--configure_auth` (auto-confirm on)
