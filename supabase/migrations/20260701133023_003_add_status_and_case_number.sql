/*
# Add status and case_number columns to reports table

1. Add status column with various progress states
2. Add case_number column with scam type prefix
3. Create function to generate case numbers
*/

-- Add status column if not exists
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'reports' AND column_name = 'status'
  ) THEN
    ALTER TABLE reports ADD COLUMN status text NOT NULL DEFAULT 'pending';
  END IF;
END $$;

-- Add case_number column if not exists
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'reports' AND column_name = 'case_number'
  ) THEN
    ALTER TABLE reports ADD COLUMN case_number text UNIQUE;
  END IF;
END $$;

-- Add scam_type column if not exists
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'reports' AND column_name = 'scam_type'
  ) THEN
    ALTER TABLE reports ADD COLUMN scam_type text;
  END IF;
END $$;

-- Create function to generate case number with prefix
CREATE OR REPLACE FUNCTION generate_case_number(scam_type_prefix text)
RETURNS text AS $$
DECLARE
  new_number int;
  case_num text;
BEGIN
  -- Get the next number starting from 40000
  SELECT COALESCE(MAX(
    CASE 
      WHEN case_number ~ '^[A-Z]+-([0-9]+)$' 
      THEN CAST(SUBSTRING(case_number FROM '[0-9]+') AS int)
      ELSE 39999
    END
  ), 39999) + 1 INTO new_number FROM reports;
  
  IF new_number < 40000 THEN
    new_number := 40000;
  END IF;
  
  case_num := UPPER(scam_type_prefix) || '-' || new_number::text;
  RETURN case_num;
END;
$$ LANGUAGE plpgsql;