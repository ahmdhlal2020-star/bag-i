-- =============================================
-- BAGS INVENTORY - Supabase SQL Setup
-- Run this in Supabase → SQL Editor
-- =============================================

-- 1. Bags table
CREATE TABLE bags (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  model TEXT,
  color TEXT,
  color_hex TEXT DEFAULT '#C4A882',
  size TEXT,
  price NUMERIC DEFAULT 0,
  quantity INTEGER DEFAULT 0,
  type TEXT CHECK (type IN ('mirror', 'copy')) NOT NULL DEFAULT 'copy',
  image_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Sales log table
CREATE TABLE sales_log (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  bag_id UUID REFERENCES bags(id) ON DELETE SET NULL,
  bag_name TEXT,
  bag_type TEXT,
  quantity_sold INTEGER,
  sold_by TEXT,
  remaining_after INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER bags_updated_at
  BEFORE UPDATE ON bags
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- 4. Row Level Security (disable for simplicity, we handle auth in middleware)
ALTER TABLE bags DISABLE ROW LEVEL SECURITY;
ALTER TABLE sales_log DISABLE ROW LEVEL SECURITY;

-- 5. Sample data (optional - delete if you want to start fresh)
INSERT INTO bags (name, model, color, color_hex, size, price, quantity, type) VALUES
  ('شنطة كلاسيك سوداء', 'CL-001', 'أسود', '#1a1a1a', 'وسط', 1500, 10, 'mirror'),
  ('توت باج بيج', 'TB-002', 'بيج', '#C4A882', 'كبير', 800, 5, 'copy'),
  ('كروس بودي بني', 'CB-003', 'بني', '#8B6F5E', 'صغير', 1200, 2, 'mirror'),
  ('كلتش ذهبي', 'CL-004', 'ذهبي', '#D4AF37', 'كلتش', 600, 0, 'copy');
