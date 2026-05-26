# Admin login separation + admin access

## What already exists (no rebuild needed)
The admin portal at `/connect/admin/*` already has:
- **Dashboard** with KPIs, plan distribution, recent signups
- **Influencers tab** — searchable + status filter, profile drawer with overview/socials/internal notes, approve/reject actions
- **Brands tab** — similar treatment
- **Proposals** — admin can build proposals and send to influencers
- Roles are gated by `ProtectedRoute allow={["admin"]}`

The main gap is the **login experience** and the fact you don't know how to sign in as the admin user that exists in `user_roles`.

## Changes

### 1. New hidden admin sign-in page
Create `src/pages/connect/AdminAuth.tsx` at route `/connect/admin/login`:
- Distinct dark "ops console" look (terminal/mono feel) so it's clearly not the brand/creator page
- Email + password only — **no signup, no role picker, no username field**
- After `signInWithPassword` succeeds, fetch the user's roles; if `admin` is not present, immediately `signOut` and show "This account is not an admin"
- Redirect to `/connect/admin` on success
- No link to this page anywhere in the public UI (no nav, no footer). It's reachable only by typing the URL

### 2. Keep the regular `/connect/auth` page brand/creator only
- Already only offers brand/influencer roles on signup — leave as is
- If an admin user accidentally signs in there, `ConnectIndex` already routes them to `/connect/admin`, so no change needed

### 3. Route + guard updates in `src/App.tsx`
- Add public route: `<Route path="/connect/admin/login" element={<AdminAuth />} />`
- Update `ProtectedRoute` (or add an admin-specific variant) so that when an unauthenticated user hits `/connect/admin/*`, they're redirected to `/connect/admin/login` instead of `/connect/auth`

### 4. Verify proposal-from-admin flow still works
Quick read of `AdminPortal.tsx` Proposals section to confirm the existing "send proposal to influencer" path is wired end-to-end; no functional changes planned unless something is broken.

## How to actually sign in as your existing admin
The `user_roles` row only assigns the role — it does **not** create login credentials. The matching `auth.users` row needs a known password. Two options I can do for you once you approve:

- **Option A (recommended): tell me the admin email** that exists in `auth.users` and a new password you want; I'll trigger a password reset / set a temporary password via a one-off admin action, then you sign in at `/connect/admin/login`.
- **Option B**: I create a brand-new admin account (you give me email + password), insert the `admin` role into `user_roles` for that user, and you log in with those.

I'll ask which you prefer right after the plan is approved (or you can tell me now).

## Out of scope for this round
- No redesign of the existing admin dashboard/tables (they already match what you described)
- No new database tables — roles, proposals, notes, profiles all exist
- No changes to brand/creator portals
