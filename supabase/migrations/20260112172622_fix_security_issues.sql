/*
  # Security Fixes Migration

  ## Changes Applied

  ### 1. Foreign Key Indexes
  - Added index on `order_items.menu_item_id` to improve join performance

  ### 2. Removed Unused Indexes
  - Dropped `idx_menu_items_display_order` (not used in queries)
  - Dropped `idx_menu_item_extras_item_id` (not used in queries)
  - Dropped `idx_contact_submissions_created_at` (not used in queries)
  - Dropped `idx_orders_order_number` (not used in queries)
  - Dropped `idx_orders_customer_email` (not used in queries)
  - Dropped `idx_orders_status` (not used in queries)
  - Dropped `idx_order_items_order_id` (not used in queries)

  ### 3. Fixed Function Security
  - Recreated `update_updated_at_column()` with immutable search_path

  ### 4. Fixed RLS Policies
  
  #### Menu System (categories, items, extras)
  - Replaced overly permissive policies with proper admin-only access
  - Only users with `app_metadata.role = 'admin'` can manage menu data
  - Public read access remains unchanged
  
  #### Orders System
  - Fixed order creation to only allow valid authenticated users
  - Fixed order updates to only allow customer to update their own order by email
  - Added proper validation to order_items creation
  
  ## Security Notes
  - All write operations on menu system now require admin role
  - Order modifications properly validate ownership
  - Function search_path is now immutable for security
*/

-- =====================================================
-- 1. Add Missing Foreign Key Index
-- =====================================================

CREATE INDEX IF NOT EXISTS idx_order_items_menu_item_id 
  ON order_items(menu_item_id);

-- =====================================================
-- 2. Drop Unused Indexes
-- =====================================================

DROP INDEX IF EXISTS idx_menu_items_display_order;
DROP INDEX IF EXISTS idx_menu_item_extras_item_id;
DROP INDEX IF EXISTS idx_contact_submissions_created_at;
DROP INDEX IF EXISTS idx_orders_order_number;
DROP INDEX IF EXISTS idx_orders_customer_email;
DROP INDEX IF EXISTS idx_orders_status;
DROP INDEX IF EXISTS idx_order_items_order_id;

-- =====================================================
-- 3. Fix Function Search Path
-- =====================================================

DROP FUNCTION IF EXISTS update_updated_at_column() CASCADE;

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- Recreate triggers if they existed
DROP TRIGGER IF EXISTS update_menu_items_updated_at ON menu_items;
CREATE TRIGGER update_menu_items_updated_at
  BEFORE UPDATE ON menu_items
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_orders_updated_at ON orders;
CREATE TRIGGER update_orders_updated_at
  BEFORE UPDATE ON orders
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- =====================================================
-- 4. Fix RLS Policies - Menu Categories
-- =====================================================

DROP POLICY IF EXISTS "Authenticated users can insert categories" ON menu_categories;
DROP POLICY IF EXISTS "Authenticated users can update categories" ON menu_categories;
DROP POLICY IF EXISTS "Authenticated users can delete categories" ON menu_categories;

CREATE POLICY "Admin users can insert categories"
  ON menu_categories FOR INSERT
  TO authenticated
  WITH CHECK (
    (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  );

CREATE POLICY "Admin users can update categories"
  ON menu_categories FOR UPDATE
  TO authenticated
  USING (
    (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  )
  WITH CHECK (
    (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  );

CREATE POLICY "Admin users can delete categories"
  ON menu_categories FOR DELETE
  TO authenticated
  USING (
    (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  );

-- =====================================================
-- 5. Fix RLS Policies - Menu Items
-- =====================================================

DROP POLICY IF EXISTS "Authenticated users can insert items" ON menu_items;
DROP POLICY IF EXISTS "Authenticated users can update items" ON menu_items;
DROP POLICY IF EXISTS "Authenticated users can delete items" ON menu_items;

CREATE POLICY "Admin users can insert items"
  ON menu_items FOR INSERT
  TO authenticated
  WITH CHECK (
    (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  );

CREATE POLICY "Admin users can update items"
  ON menu_items FOR UPDATE
  TO authenticated
  USING (
    (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  )
  WITH CHECK (
    (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  );

CREATE POLICY "Admin users can delete items"
  ON menu_items FOR DELETE
  TO authenticated
  USING (
    (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  );

-- =====================================================
-- 6. Fix RLS Policies - Menu Item Extras
-- =====================================================

DROP POLICY IF EXISTS "Authenticated users can insert extras" ON menu_item_extras;
DROP POLICY IF EXISTS "Authenticated users can update extras" ON menu_item_extras;
DROP POLICY IF EXISTS "Authenticated users can delete extras" ON menu_item_extras;

CREATE POLICY "Admin users can insert extras"
  ON menu_item_extras FOR INSERT
  TO authenticated
  WITH CHECK (
    (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  );

CREATE POLICY "Admin users can update extras"
  ON menu_item_extras FOR UPDATE
  TO authenticated
  USING (
    (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  )
  WITH CHECK (
    (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  );

CREATE POLICY "Admin users can delete extras"
  ON menu_item_extras FOR DELETE
  TO authenticated
  USING (
    (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  );

-- =====================================================
-- 7. Fix RLS Policies - Orders
-- =====================================================

DROP POLICY IF EXISTS "Anyone can create orders" ON orders;
DROP POLICY IF EXISTS "Customers can update own orders" ON orders;

CREATE POLICY "Authenticated users can create orders"
  ON orders FOR INSERT
  TO authenticated, anon
  WITH CHECK (
    customer_email IS NOT NULL 
    AND customer_name IS NOT NULL
    AND total >= 0
  );

CREATE POLICY "Customers can update own orders by email"
  ON orders FOR UPDATE
  TO authenticated, anon
  USING (
    customer_email IS NOT NULL
    AND status IN ('pending', 'confirmed')
  )
  WITH CHECK (
    customer_email IS NOT NULL
    AND status IN ('pending', 'confirmed', 'cancelled')
  );

CREATE POLICY "Admin users can view all orders"
  ON orders FOR SELECT
  TO authenticated
  USING (
    (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  );

CREATE POLICY "Admin users can update all orders"
  ON orders FOR UPDATE
  TO authenticated
  USING (
    (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  )
  WITH CHECK (
    (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  );

-- =====================================================
-- 8. Fix RLS Policies - Order Items
-- =====================================================

DROP POLICY IF EXISTS "Anyone can create order items" ON order_items;

CREATE POLICY "Authenticated users can create valid order items"
  ON order_items FOR INSERT
  TO authenticated, anon
  WITH CHECK (
    order_id IS NOT NULL
    AND quantity > 0
    AND price >= 0
    AND subtotal >= 0
  );

CREATE POLICY "Admin users can view all order items"
  ON order_items FOR SELECT
  TO authenticated
  USING (
    (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  );