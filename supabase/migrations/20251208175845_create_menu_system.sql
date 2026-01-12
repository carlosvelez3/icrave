/*
  # iCrave Café Menu System

  1. New Tables
    - `menu_categories`
      - `id` (uuid, primary key) - Unique identifier for category
      - `name` (text) - Category name (e.g., "Breakfast", "Lunch", "Coffee")
      - `display_order` (integer) - Order to display categories
      - `description` (text, optional) - Category description
      - `created_at` (timestamptz) - Record creation timestamp
    
    - `menu_items`
      - `id` (uuid, primary key) - Unique identifier for menu item
      - `category_id` (uuid, foreign key) - References menu_categories
      - `name` (text) - Item name
      - `description` (text, optional) - Item description
      - `base_price` (decimal) - Base price for item
      - `price_small` (decimal, optional) - Price for small size
      - `price_medium` (decimal, optional) - Price for medium size
      - `price_large` (decimal, optional) - Price for large size
      - `display_order` (integer) - Order to display items
      - `is_available` (boolean) - Whether item is currently available
      - `created_at` (timestamptz) - Record creation timestamp
      - `updated_at` (timestamptz) - Record update timestamp
    
    - `menu_item_extras`
      - `id` (uuid, primary key) - Unique identifier for extra
      - `item_id` (uuid, foreign key) - References menu_items
      - `name` (text) - Extra name (e.g., "Add chicken", "Extra shot")
      - `price` (decimal) - Additional price for extra
      - `created_at` (timestamptz) - Record creation timestamp

  2. Security
    - Enable RLS on all tables
    - Add policies for public read access (menu is public)
    - Restrict write access to authenticated users only
*/

-- Create menu_categories table
CREATE TABLE IF NOT EXISTS menu_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  display_order integer NOT NULL DEFAULT 0,
  description text,
  created_at timestamptz DEFAULT now()
);

-- Create menu_items table
CREATE TABLE IF NOT EXISTS menu_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid NOT NULL REFERENCES menu_categories(id) ON DELETE CASCADE,
  name text NOT NULL,
  description text,
  base_price decimal(10,2),
  price_small decimal(10,2),
  price_medium decimal(10,2),
  price_large decimal(10,2),
  display_order integer NOT NULL DEFAULT 0,
  is_available boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create menu_item_extras table
CREATE TABLE IF NOT EXISTS menu_item_extras (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  item_id uuid NOT NULL REFERENCES menu_items(id) ON DELETE CASCADE,
  name text NOT NULL,
  price decimal(10,2) NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE menu_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE menu_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE menu_item_extras ENABLE ROW LEVEL SECURITY;

-- Public read access policies
CREATE POLICY "Anyone can view menu categories"
  ON menu_categories FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Anyone can view menu items"
  ON menu_items FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Anyone can view menu extras"
  ON menu_item_extras FOR SELECT
  TO public
  USING (true);

-- Authenticated users can manage menu (for admin purposes)
CREATE POLICY "Authenticated users can insert categories"
  ON menu_categories FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update categories"
  ON menu_categories FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete categories"
  ON menu_categories FOR DELETE
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert items"
  ON menu_items FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update items"
  ON menu_items FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete items"
  ON menu_items FOR DELETE
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert extras"
  ON menu_item_extras FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update extras"
  ON menu_item_extras FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete extras"
  ON menu_item_extras FOR DELETE
  TO authenticated
  USING (true);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_menu_items_category_id ON menu_items(category_id);
CREATE INDEX IF NOT EXISTS idx_menu_items_display_order ON menu_items(display_order);
CREATE INDEX IF NOT EXISTS idx_menu_categories_display_order ON menu_categories(display_order);
CREATE INDEX IF NOT EXISTS idx_menu_item_extras_item_id ON menu_item_extras(item_id);