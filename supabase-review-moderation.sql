-- Apply this once to an existing database to require manual review approval.
ALTER TABLE public.reviews
  ALTER COLUMN is_approved SET DEFAULT false;

DROP POLICY IF EXISTS "Allow public insert access on reviews"
  ON public.reviews;

DROP POLICY IF EXISTS "Allow public insert pending reviews"
  ON public.reviews;

DROP POLICY IF EXISTS "Allow authenticated read access on all reviews"
  ON public.reviews;

CREATE POLICY "Allow public insert pending reviews"
  ON public.reviews FOR INSERT
  TO anon, authenticated
  WITH CHECK (is_approved = false);

CREATE POLICY "Allow authenticated read access on all reviews"
  ON public.reviews FOR SELECT
  TO authenticated
  USING (true);
