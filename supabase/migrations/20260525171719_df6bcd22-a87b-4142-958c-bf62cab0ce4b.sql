DROP POLICY IF EXISTS "Brands update status on own proposals" ON public.proposals;
CREATE POLICY "Brands update status on own proposals"
ON public.proposals
FOR UPDATE
USING ((auth.uid() = brand_user_id) AND (status <> 'draft'::proposal_status))
WITH CHECK ((auth.uid() = brand_user_id) AND (status <> 'draft'::proposal_status));