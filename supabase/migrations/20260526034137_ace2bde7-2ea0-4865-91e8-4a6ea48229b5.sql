
-- Enable citext for case-insensitive usernames
CREATE EXTENSION IF NOT EXISTS citext;

-- Profiles table
CREATE TABLE IF NOT EXISTS public.profiles (
  user_id uuid PRIMARY KEY,
  username citext NOT NULL UNIQUE,
  display_name text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT profiles_username_format CHECK (username ~ '^[a-z0-9_]{3,24}$')
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- RLS: owner-only read/write; admins manage all
CREATE POLICY "Users read own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users insert own profile" ON public.profiles
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users update own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins manage all profiles" ON public.profiles
  FOR ALL USING (public.has_role(auth.uid(), 'admin'::app_role))
  WITH CHECK (public.has_role(auth.uid(), 'admin'::app_role));

-- updated_at trigger
CREATE TRIGGER profiles_set_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

-- Public availability check (no PII leak — boolean only)
CREATE OR REPLACE FUNCTION public.username_available(_username text)
RETURNS boolean
LANGUAGE sql
STABLE SECURITY DEFINER
SET search_path = public
AS $$
  SELECT NOT EXISTS (SELECT 1 FROM public.profiles WHERE username = _username::citext);
$$;

GRANT EXECUTE ON FUNCTION public.username_available(text) TO anon, authenticated;

-- Username -> email resolver (for login). Returns auth.users email; SECURITY DEFINER.
CREATE OR REPLACE FUNCTION public.email_for_username(_username text)
RETURNS text
LANGUAGE plpgsql
STABLE SECURITY DEFINER
SET search_path = public
AS $$
DECLARE _uid uuid; _email text;
BEGIN
  SELECT user_id INTO _uid FROM public.profiles WHERE username = _username::citext;
  IF _uid IS NULL THEN RETURN NULL; END IF;
  SELECT email INTO _email FROM auth.users WHERE id = _uid;
  RETURN _email;
END;
$$;

GRANT EXECUTE ON FUNCTION public.email_for_username(text) TO anon, authenticated;

-- Extend handle_new_user to also write username from metadata
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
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
$$;
