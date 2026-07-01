/*
# RLS Policies for reports table

Security model:
- Anyone can INSERT new reports (anonymous visitors submitting scams)
- Anyone can SELECT reports (to display in live case stream)
- No UPDATE or DELETE for anonymous users (protects data integrity)
*/

-- Policy: Allow anyone to read reports (for live case stream)
DROP POLICY IF EXISTS "Allow public read reports" ON reports;
CREATE POLICY "Allow public read reports" ON reports
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- Policy: Allow anyone to insert new reports (for form submission)
DROP POLICY IF EXISTS "Allow public insert reports" ON reports;
CREATE POLICY "Allow public insert reports" ON reports
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);