/*
# Scam Report Platform Schema

1. Purpose
   - Create a professional scam reporting platform
   - Allow users to submit scam reports across multiple categories
   - Display live updating case records

2. New Tables
   - `scam_categories`: Stores scam type definitions with icons and descriptions
     - id (uuid, primary key)
     - name (text, unique, not null) - e.g., "Romance Scam"
     - slug (text, unique, not null) - URL-friendly identifier
     - description (text)
     - icon (text) - Lucide icon name
     - color (text) - Tailwind color class
     - sort_order (int) - Display order
     - created_at (timestamptz)
   
   - `scam_reports`: Stores individual scam reports
     - id (uuid, primary key)
     - category_id (uuid, FK to scam_categories)
     - title (text, not null) - Brief description
     - description (text) - Full report details
     - contact_email (text) - Reporter contact
     - scammer_details (text) - Information about scammer
     - financial_loss (decimal) - Amount lost if applicable
     - currency (text, default 'USD')
     - status (text, default 'pending') - pending, investigating, resolved
     - case_number (text, unique) - Auto-generated case ID
     - reported_date (date)
     - location (text) - Where scam occurred
     - website_url (text) - Related scam website if any
     - created_at (timestamptz)
     - updated_at (timestamptz)

3. Security
   - Enable RLS on both tables
   - Public read access for categories
   - Public insert for reports (anon can submit)
   - Read access for reports is public (for transparency dashboard)

4. Indexes
   - Index on category_id for efficient filtering
   - Index on status for dashboard filtering
   - Index on created_at for chronological display
*/

-- Scam Categories Table
CREATE TABLE IF NOT EXISTS scam_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  slug text UNIQUE NOT NULL,
  description text,
  icon text NOT NULL DEFAULT 'shield-alert',
  color text NOT NULL DEFAULT 'blue',
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Scam Reports Table
CREATE TABLE IF NOT EXISTS scam_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid NOT NULL REFERENCES scam_categories(id) ON DELETE RESTRICT,
  title text NOT NULL,
  description text,
  contact_email text,
  scammer_details text,
  financial_loss numeric(15,2) DEFAULT 0,
  currency text NOT NULL DEFAULT 'USD',
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'investigating', 'resolved', 'closed')),
  case_number text UNIQUE NOT NULL DEFAULT 'CS-' || to_char(now(), 'YYYYMMDD') || '-' || substr(md5(random()::text), 1, 6),
  reported_date date DEFAULT now()::date,
  location text,
  website_url text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_scam_reports_category ON scam_reports(category_id);
CREATE INDEX IF NOT EXISTS idx_scam_reports_status ON scam_reports(status);
CREATE INDEX IF NOT EXISTS idx_scam_reports_created ON scam_reports(created_at DESC);

-- Enable RLS
ALTER TABLE scam_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE scam_reports ENABLE ROW LEVEL SECURITY;

-- Policies for scam_categories (public read)
DROP POLICY IF EXISTS "public_read_categories" ON scam_categories;
CREATE POLICY "public_read_categories" ON scam_categories FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "admin_manage_categories" ON scam_categories;
CREATE POLICY "admin_manage_categories" ON scam_categories FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admin_update_categories" ON scam_categories;
CREATE POLICY "admin_update_categories" ON scam_categories FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

-- Policies for scam_reports (public submit, public read for transparency)
DROP POLICY IF EXISTS "public_read_reports" ON scam_reports;
CREATE POLICY "public_read_reports" ON scam_reports FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "public_submit_reports" ON scam_reports;
CREATE POLICY "public_submit_reports" ON scam_reports FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admin_update_reports" ON scam_reports;
CREATE POLICY "admin_update_reports" ON scam_reports FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

-- Insert default categories
INSERT INTO scam_categories (name, slug, description, icon, color, sort_order) VALUES
('Romance Scam', 'romance-scam', 'Fraudulent romantic relationships for financial gain', 'heart', 'rose', 1),
('Rental Scam', 'rental-scam', 'Fake property listings to steal deposits or personal info', 'home', 'amber', 2),
('Tech Support Scam', 'tech-support-scam', 'Fake technical support to gain access or money', 'monitor', 'blue', 3),
('Employment Scam', 'employment-scam', 'Fake job offers to steal money or personal data', 'briefcase', 'emerald', 4),
('Phishing', 'phishing', 'Fraudulent attempts to obtain sensitive information', 'mail', 'red', 5),
('Crypto Scam', 'crypto-scam', 'Fraudulent cryptocurrency investment schemes', 'bitcoin', 'orange', 6),
('Investment Scam', 'investment-scam', 'Fake investment opportunities with promised returns', 'trending-up', 'purple', 7),
('Lottery Scam', 'lottery-scam', 'False claims of lottery wins requiring fees', 'gift', 'pink', 8),
('Identity Theft', 'identity-theft', 'Unauthorized use of personal information', 'user-x', 'slate', 9),
('Online Shopping Scam', 'online-shopping-scam', 'Fake online stores or products', 'shopping-cart', 'cyan', 10)
ON CONFLICT (slug) DO NOTHING;