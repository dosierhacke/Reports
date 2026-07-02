-- Add SELECT policy for reports table so live cases can be displayed
CREATE POLICY "Allow public read reports" ON reports
  FOR SELECT
  TO anon, authenticated
  USING (true);