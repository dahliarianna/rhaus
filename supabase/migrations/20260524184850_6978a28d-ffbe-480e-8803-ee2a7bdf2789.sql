CREATE OR REPLACE FUNCTION public.get_proposal_influencers(_proposal_id UUID)
RETURNS TABLE (
  user_id UUID,
  display_name TEXT,
  photo_url TEXT,
  location TEXT,
  bio TEXT,
  niches TEXT[],
  instagram_handle TEXT,
  tiktok_handle TEXT,
  youtube_handle TEXT,
  x_handle TEXT,
  follower_range TEXT,
  engagement_rate NUMERIC,
  agency_pitch TEXT
)
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  _allowed BOOLEAN;
BEGIN
  -- Allowed if admin OR brand owns the proposal AND it's not a draft
  SELECT EXISTS (
    SELECT 1 FROM public.proposals p
    WHERE p.id = _proposal_id
      AND (
        public.has_role(auth.uid(), 'admin')
        OR (p.brand_user_id = auth.uid() AND p.status <> 'draft')
      )
  ) INTO _allowed;

  IF NOT _allowed THEN
    RAISE EXCEPTION 'Not authorized';
  END IF;

  RETURN QUERY
  SELECT
    ip.user_id, ip.display_name, ip.photo_url, ip.location, ip.bio, ip.niches,
    ip.instagram_handle, ip.tiktok_handle, ip.youtube_handle, ip.x_handle,
    ip.follower_range, ip.engagement_rate, pi.agency_pitch
  FROM public.proposal_influencers pi
  JOIN public.influencer_profiles ip ON ip.user_id = pi.influencer_user_id
  WHERE pi.proposal_id = _proposal_id;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.get_proposal_influencers(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_proposal_influencers(uuid) TO authenticated;
