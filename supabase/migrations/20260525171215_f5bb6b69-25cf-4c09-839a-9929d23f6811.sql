
-- 1. Fix proposals UPDATE policy: prevent brands from changing anything other than status/notes
-- Use a BEFORE UPDATE trigger for column-level guardrails
CREATE OR REPLACE FUNCTION public.tg_proposals_restrict_brand_update()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  -- Admins bypass
  IF public.has_role(auth.uid(), 'admin') THEN
    RETURN NEW;
  END IF;

  -- Brands can only change status and notes; lock everything else
  IF NEW.brand_user_id IS DISTINCT FROM OLD.brand_user_id
     OR NEW.brief_id     IS DISTINCT FROM OLD.brief_id
     OR NEW.title        IS DISTINCT FROM OLD.title
     OR NEW.created_by   IS DISTINCT FROM OLD.created_by
     OR NEW.created_at   IS DISTINCT FROM OLD.created_at
     OR NEW.id           IS DISTINCT FROM OLD.id
  THEN
    RAISE EXCEPTION 'Brands may only update status and notes on proposals';
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS proposals_restrict_brand_update ON public.proposals;
CREATE TRIGGER proposals_restrict_brand_update
BEFORE UPDATE ON public.proposals
FOR EACH ROW EXECUTE FUNCTION public.tg_proposals_restrict_brand_update();

-- 2. Add DELETE policies for media-kits bucket (owner + admin)
CREATE POLICY "Influencers delete own media kits"
ON storage.objects
FOR DELETE
TO authenticated
USING (
  bucket_id = 'media-kits'
  AND (storage.foldername(name))[1] = auth.uid()::text
);

CREATE POLICY "Admins delete media kits"
ON storage.objects
FOR DELETE
TO authenticated
USING (
  bucket_id = 'media-kits'
  AND public.has_role(auth.uid(), 'admin')
);

-- 3. Lock down user_roles: block non-admin INSERT/UPDATE/DELETE via restrictive policy
-- and add a trigger preventing any non-admin from creating/modifying roles
CREATE OR REPLACE FUNCTION public.tg_user_roles_admin_only_write()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  -- handle_new_user runs as SECURITY DEFINER with auth.uid() = NULL; allow it
  IF auth.uid() IS NULL THEN
    RETURN COALESCE(NEW, OLD);
  END IF;

  IF NOT public.has_role(auth.uid(), 'admin') THEN
    RAISE EXCEPTION 'Only admins can modify user roles';
  END IF;

  RETURN COALESCE(NEW, OLD);
END;
$$;

DROP TRIGGER IF EXISTS user_roles_admin_only_write ON public.user_roles;
CREATE TRIGGER user_roles_admin_only_write
BEFORE INSERT OR UPDATE OR DELETE ON public.user_roles
FOR EACH ROW EXECUTE FUNCTION public.tg_user_roles_admin_only_write();

-- Also add an explicit restrictive policy preventing non-admin writes at the RLS layer
CREATE POLICY "Block non-admin role writes"
ON public.user_roles
AS RESTRICTIVE
FOR ALL
TO authenticated
USING (public.has_role(auth.uid(), 'admin') OR auth.uid() IS NULL)
WITH CHECK (public.has_role(auth.uid(), 'admin') OR auth.uid() IS NULL);

-- 4. Harden handle_new_user: ensure new signups can't request 'admin' role via metadata
-- (current function already only allows 'brand'/'influencer', but make it explicit)
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  selected_role TEXT;
BEGIN
  selected_role := NEW.raw_user_meta_data ->> 'role';
  IF selected_role IN ('brand', 'influencer') THEN
    INSERT INTO public.user_roles (user_id, role)
    VALUES (NEW.id, selected_role::public.app_role)
    ON CONFLICT DO NOTHING;
  END IF;
  RETURN NEW;
EXCEPTION WHEN OTHERS THEN
  RAISE LOG 'handle_new_user error for %: % / %', NEW.id, SQLERRM, SQLSTATE;
  RETURN NEW;
END;
$$;
