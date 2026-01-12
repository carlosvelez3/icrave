import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type MenuCategory = {
  id: string;
  name: string;
  display_order: number;
  description: string | null;
  created_at: string;
};

export type MenuItem = {
  id: string;
  category_id: string;
  name: string;
  description: string | null;
  base_price: number | null;
  price_small: number | null;
  price_medium: number | null;
  price_large: number | null;
  display_order: number;
  is_available: boolean;
  created_at: string;
  updated_at: string;
  extras?: MenuItemExtra[];
};

export type MenuItemExtra = {
  id: string;
  item_id: string;
  name: string;
  price: number;
  created_at: string;
};
