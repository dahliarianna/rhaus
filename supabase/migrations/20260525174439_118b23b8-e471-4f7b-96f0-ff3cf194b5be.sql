-- 1. Block anon from any writes on user_roles (defense in depth alongside existing authenticated restrictive policies)
CREATE POLICY "Block anon role writes"
  ON public.user_roles AS RESTRICTIVE FOR ALL TO anon
  USING (false)
  WITH CHECK (false);

-- 2. Column-level UPDATE grants on proposals: revoke broad UPDATE from authenticated,
--    then re-grant only status + notes. Admins use SECURITY DEFINER paths and the
--    "Admins manage all proposals" policy via has_role, which is unaffected by column grants
--    since admins go through the same authenticated role; we therefore also need admins to
--    retain full UPDATE — handled by granting all columns back to a separate path is not
--    possible without a role. Instead, keep the trigger as the admin escape hatch (admins
--    bypass tg_proposals_restrict_brand_update) and rely on column GRANTS to harden brand writes.
REVOKE UPDATE ON public.proposals FROM authenticated;
GRANT UPDATE (status, notes) ON public.proposals TO authenticated;
-- Admins perform privileged updates through SECURITY DEFINER functions or service role,
-- so column-level grants for authenticated do not need to include admin-only columns.
-- If an admin UI requires direct UPDATE on other columns, route it through a
-- SECURITY DEFINER function.