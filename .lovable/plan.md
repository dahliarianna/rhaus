## Root cause

`user_roles` has a **restrictive** policy named `Block non-admin role writes` defined for command `ALL`. In Postgres RLS, a restrictive `ALL` policy is enforced on `SELECT` too. Its USING clause requires the caller to be admin (or unauthenticated), so brand and influencer users get an empty result when reading their own row — even though the permissive `Users can read own roles` policy would otherwise allow it.

The client then sees `role === null`, ConnectIndex polls 6 times, and shows "No role assigned to this account."

Confirmed: all 3 existing users have correct rows in `user_roles` (dahliawhite24 → influencer, tommynguyen401 → brand, dahliarianna → admin). The bug is purely in the read policy.

## Fix (single migration)

Drop the over-broad restrictive policy and replace it with restrictive policies scoped to write commands only, preserving the original security intent (non-admins cannot insert/update/delete roles; the SECURITY DEFINER `handle_new_user` trigger still works because it runs with `auth.uid() IS NULL`).

```sql
DROP POLICY IF EXISTS "Block non-admin role writes" ON public.user_roles;

CREATE POLICY "Block non-admin role inserts"
  ON public.user_roles AS RESTRICTIVE FOR INSERT TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role) OR auth.uid() IS NULL);

CREATE POLICY "Block non-admin role updates"
  ON public.user_roles AS RESTRICTIVE FOR UPDATE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::public.app_role) OR auth.uid() IS NULL)
  WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role) OR auth.uid() IS NULL);

CREATE POLICY "Block non-admin role deletes"
  ON public.user_roles AS RESTRICTIVE FOR DELETE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::public.app_role) OR auth.uid() IS NULL);
```

After this, the permissive `Users can read own roles` policy is no longer overridden on SELECT, so brands and influencers can read their own role row and the portal redirect resolves normally.

## Out of scope

- No client code changes — the existing polling in `ConnectIndex.tsx` and `refreshRole(uid)` already handle the rest correctly.
- No changes to admin write rules or the trigger.

## Files touched

- One new SQL migration under `supabase/migrations/`.
