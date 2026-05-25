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