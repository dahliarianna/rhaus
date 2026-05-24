
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
DECLARE
  selected_role TEXT;
BEGIN
  selected_role := NEW.raw_user_meta_data ->> 'role';
  RAISE LOG 'handle_new_user fired for % with role=%', NEW.id, selected_role;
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

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW
EXECUTE FUNCTION public.handle_new_user();
