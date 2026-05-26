## 1. Fix `brand_profiles` stub creation (approved)

Single migration, function-only — no schema or RLS changes.

- Extend `public.handle_new_user()` so that after the existing `user_roles` + `profiles` inserts:
  - If `role = 'brand'` → `INSERT INTO public.brand_profiles (user_id) VALUES (NEW.id) ON CONFLICT DO NOTHING`.
  - If `role = 'influencer'` → `INSERT INTO public.influencer_profiles (user_id) VALUES (NEW.id) ON CONFLICT DO NOTHING`.
- Keep the existing `EXCEPTION WHEN OTHERS` guard so a stub failure never blocks signup.
- Backfill: insert missing `brand_profiles` / `influencer_profiles` rows for every existing `user_roles` entry that has no matching profile yet (covers your new test user).

Both tables only require `user_id`; every other column is nullable or defaulted, so a stub row is valid and `BrandPortal`'s existing upsert-on-save keeps working unchanged.

## 2. Require email verification before portal access

Goal: a freshly signed-up user must confirm their email before they can reach `/connect/brand`, `/connect/influencer`, or `/connect/admin`. Today they are auto-logged-in and routed straight in.

### Changes

**a. Auth config**
- Turn OFF auto-confirm email signups (`auto_confirm_email: false`). This makes Supabase issue a confirmation email and leaves `email_confirmed_at` null until the user clicks the link.

**b. Signup flow (`src/pages/connect/ConnectAuth.tsx`)**
- Pass `emailRedirectTo: ${window.location.origin}/connect/auth?verified=1` to `supabase.auth.signUp(...)` so the confirm link lands back on the auth page.
- After a successful signup, do NOT route into a portal. Show a "Check your inbox to confirm your email" state with a Resend button (`supabase.auth.resend({ type: 'signup', email })`).
- On login, if `data.user.email_confirmed_at` is null, sign back out and show the same "please confirm" message instead of routing in.

**c. Route guard (`ConnectIndex.tsx` + `ProtectedRoute.tsx`)**
- Treat a user whose `email_confirmed_at` is null as not-allowed: redirect to `/connect/auth?needs_verification=1` instead of dispatching by role.
- `ConnectAuth.tsx` reads `verified=1` / `needs_verification=1` from the query string to show the right banner.

**d. Admin login (`AdminAuth.tsx`)**
- Same email-confirmed check on sign-in; your admin account is already confirmed so this is a no-op for you but keeps the rule uniform.

### Out of scope
- Custom-branded confirmation email template. Default Lovable confirmation email will be used; we can scaffold a branded template afterwards if you want.
- Forgot-password flow — not requested here.

### Files touched
- DB: `handle_new_user` migration + one-shot backfill insert.
- `supabase--configure_auth` call to disable auto-confirm.
- `src/pages/connect/ConnectAuth.tsx`
- `src/pages/connect/AdminAuth.tsx`
- `src/pages/connect/ConnectIndex.tsx`
- `src/components/connect/ProtectedRoute.tsx`
