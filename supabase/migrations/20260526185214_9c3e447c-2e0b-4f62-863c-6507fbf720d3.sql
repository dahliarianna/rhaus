
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
DECLARE
  selected_role TEXT;
  selected_username TEXT;
BEGIN
  selected_role := NEW.raw_user_meta_data ->> 'role';
  selected_username := lower(NEW.raw_user_meta_data ->> 'username');

  IF selected_role IN ('brand', 'influencer') THEN
    INSERT INTO public.user_roles (user_id, role)
    VALUES (NEW.id, selected_role::public.app_role)
    ON CONFLICT DO NOTHING;
  END IF;

  IF selected_role = 'brand' THEN
    INSERT INTO public.brand_profiles (user_id)
    VALUES (NEW.id)
    ON CONFLICT DO NOTHING;
  ELSIF selected_role = 'influencer' THEN
    INSERT INTO public.influencer_profiles (user_id)
    VALUES (NEW.id)
    ON CONFLICT DO NOTHING;
  END IF;

  IF selected_username IS NOT NULL AND selected_username ~ '^[a-z0-9_]{3,24}$' THEN
    INSERT INTO public.profiles (user_id, username)
    VALUES (NEW.id, selected_username)
    ON CONFLICT DO NOTHING;
  END IF;

  RETURN NEW;
EXCEPTION WHEN OTHERS THEN
  RAISE LOG 'handle_new_user error for %: % / %', NEW.id, SQLERRM, SQLSTATE;
  RETURN NEW;
END;
$function$;

INSERT INTO public.brand_profiles (user_id)
SELECT ur.user_id
FROM public.user_roles ur
WHERE ur.role = 'brand'
  AND NOT EXISTS (SELECT 1 FROM public.brand_profiles bp WHERE bp.user_id = ur.user_id)
ON CONFLICT DO NOTHING;

INSERT INTO public.influencer_profiles (user_id)
SELECT ur.user_id
FROM public.user_roles ur
WHERE ur.role = 'influencer'
  AND NOT EXISTS (SELECT 1 FROM public.influencer_profiles ip WHERE ip.user_id = ur.user_id)
ON CONFLICT DO NOTHING;
