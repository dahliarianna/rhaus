-- ============================================================
-- ROLES SYSTEM
-- ============================================================
CREATE TYPE public.app_role AS ENUM ('brand', 'influencer', 'admin');

CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.app_role NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);

ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role public.app_role)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role
  )
$$;

CREATE POLICY "Users can read own roles"
  ON public.user_roles FOR SELECT
  USING (auth.uid() = user_id OR public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins manage roles"
  ON public.user_roles FOR ALL
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Auto-assign role on signup from metadata
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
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
END;
$$;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Shared updated_at helper
CREATE OR REPLACE FUNCTION public.tg_set_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END;
$$;

-- ============================================================
-- ENUMS
-- ============================================================
CREATE TYPE public.approval_status AS ENUM ('pending', 'approved', 'rejected');
CREATE TYPE public.availability_status AS ENUM ('open', 'busy');
CREATE TYPE public.influencer_tier AS ENUM ('nano', 'micro', 'macro', 'mega');
CREATE TYPE public.subscription_tier AS ENUM ('starter', 'growth', 'pro', 'elite');
CREATE TYPE public.brief_status AS ENUM ('received', 'in_review', 'proposal_sent', 'in_progress', 'complete');
CREATE TYPE public.proposal_status AS ENUM ('draft', 'sent', 'approved', 'declined');
CREATE TYPE public.campaign_kanban AS ENUM ('planning', 'outreach', 'active', 'wrap_up', 'complete');

-- ============================================================
-- INFLUENCER PROFILES
-- ============================================================
CREATE TABLE public.influencer_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT,
  age_group TEXT,
  location TEXT,
  bio TEXT,
  photo_url TEXT,
  niches TEXT[] DEFAULT '{}',
  instagram_handle TEXT,
  tiktok_handle TEXT,
  youtube_handle TEXT,
  x_handle TEXT,
  follower_range TEXT,
  engagement_rate NUMERIC,
  audience_demographics JSONB DEFAULT '{}'::jsonb,
  collaboration_preferences TEXT,
  availability public.availability_status NOT NULL DEFAULT 'open',
  media_kit_url TEXT,
  status public.approval_status NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.influencer_profiles ENABLE ROW LEVEL SECURITY;
CREATE TRIGGER trg_inf_updated BEFORE UPDATE ON public.influencer_profiles
  FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

CREATE POLICY "Influencers manage own profile"
  ON public.influencer_profiles FOR ALL
  USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins read all influencer profiles"
  ON public.influencer_profiles FOR SELECT
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins update influencer profiles"
  ON public.influencer_profiles FOR UPDATE
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- ============================================================
-- BRAND PROFILES
-- ============================================================
CREATE TABLE public.brand_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  company_name TEXT,
  industry TEXT,
  logo_url TEXT,
  website TEXT,
  campaign_goals TEXT,
  target_audience TEXT,
  preferred_tier public.influencer_tier,
  budget_range TEXT,
  subscription_tier public.subscription_tier NOT NULL DEFAULT 'starter',
  status public.approval_status NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.brand_profiles ENABLE ROW LEVEL SECURITY;
CREATE TRIGGER trg_brand_updated BEFORE UPDATE ON public.brand_profiles
  FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

CREATE POLICY "Brands manage own profile"
  ON public.brand_profiles FOR ALL
  USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins read all brand profiles"
  ON public.brand_profiles FOR SELECT
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins update brand profiles"
  ON public.brand_profiles FOR UPDATE
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- ============================================================
-- CAMPAIGN BRIEFS
-- ============================================================
CREATE TABLE public.campaign_briefs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  goals TEXT,
  budget TEXT,
  target_audience TEXT,
  preferred_tier public.influencer_tier,
  status public.brief_status NOT NULL DEFAULT 'received',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.campaign_briefs ENABLE ROW LEVEL SECURITY;
CREATE TRIGGER trg_briefs_updated BEFORE UPDATE ON public.campaign_briefs
  FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

CREATE POLICY "Brands manage own briefs"
  ON public.campaign_briefs FOR ALL
  USING (auth.uid() = brand_user_id) WITH CHECK (auth.uid() = brand_user_id);

CREATE POLICY "Admins manage all briefs"
  ON public.campaign_briefs FOR ALL
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- ============================================================
-- PROPOSALS
-- ============================================================
CREATE TABLE public.proposals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  brief_id UUID NOT NULL REFERENCES public.campaign_briefs(id) ON DELETE CASCADE,
  brand_user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  notes TEXT,
  status public.proposal_status NOT NULL DEFAULT 'draft',
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.proposals ENABLE ROW LEVEL SECURITY;
CREATE TRIGGER trg_proposals_updated BEFORE UPDATE ON public.proposals
  FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

CREATE POLICY "Brands read own sent proposals"
  ON public.proposals FOR SELECT
  USING (auth.uid() = brand_user_id AND status <> 'draft');

CREATE POLICY "Brands update status on own proposals"
  ON public.proposals FOR UPDATE
  USING (auth.uid() = brand_user_id AND status <> 'draft')
  WITH CHECK (auth.uid() = brand_user_id);

CREATE POLICY "Admins manage all proposals"
  ON public.proposals FOR ALL
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Proposal <-> Influencers link
CREATE TABLE public.proposal_influencers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  proposal_id UUID NOT NULL REFERENCES public.proposals(id) ON DELETE CASCADE,
  influencer_user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  agency_pitch TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (proposal_id, influencer_user_id)
);
ALTER TABLE public.proposal_influencers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Brands read influencers in their sent proposals"
  ON public.proposal_influencers FOR SELECT
  USING (EXISTS (
    SELECT 1 FROM public.proposals p
    WHERE p.id = proposal_id
      AND p.brand_user_id = auth.uid()
      AND p.status <> 'draft'
  ));

CREATE POLICY "Influencers see proposals they're in"
  ON public.proposal_influencers FOR SELECT
  USING (auth.uid() = influencer_user_id);

CREATE POLICY "Admins manage proposal influencers"
  ON public.proposal_influencers FOR ALL
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- ============================================================
-- CAMPAIGNS (Kanban)
-- ============================================================
CREATE TABLE public.campaigns (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  brief_id UUID REFERENCES public.campaign_briefs(id) ON DELETE SET NULL,
  proposal_id UUID REFERENCES public.proposals(id) ON DELETE SET NULL,
  brand_user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  kanban_status public.campaign_kanban NOT NULL DEFAULT 'planning',
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.campaigns ENABLE ROW LEVEL SECURITY;
CREATE TRIGGER trg_campaigns_updated BEFORE UPDATE ON public.campaigns
  FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

CREATE POLICY "Brands read own campaigns"
  ON public.campaigns FOR SELECT
  USING (auth.uid() = brand_user_id);

CREATE POLICY "Admins manage campaigns"
  ON public.campaigns FOR ALL
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- ============================================================
-- ADMIN NOTES (private)
-- ============================================================
CREATE TABLE public.admin_notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  target_user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  target_type TEXT NOT NULL CHECK (target_type IN ('influencer', 'brand')),
  note TEXT NOT NULL,
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.admin_notes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins only on notes"
  ON public.admin_notes FOR ALL
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- ============================================================
-- NOTIFICATIONS
-- ============================================================
CREATE TABLE public.notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  message TEXT,
  link TEXT,
  read BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users read own notifications"
  ON public.notifications FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users update own notifications"
  ON public.notifications FOR UPDATE
  USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins manage notifications"
  ON public.notifications FOR ALL
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- ============================================================
-- STORAGE BUCKETS
-- ============================================================
INSERT INTO storage.buckets (id, name, public) VALUES ('avatars', 'avatars', true)
  ON CONFLICT (id) DO NOTHING;
INSERT INTO storage.buckets (id, name, public) VALUES ('media-kits', 'media-kits', false)
  ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Avatars publicly readable"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'avatars');

CREATE POLICY "Users upload own avatar"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'avatars' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users update own avatar"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'avatars' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users delete own avatar"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'avatars' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Influencers read own media kit"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'media-kits' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Admins read all media kits"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'media-kits' AND public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Influencers upload own media kit"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'media-kits' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Influencers update own media kit"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'media-kits' AND auth.uid()::text = (storage.foldername(name))[1]);
