import { useState, useEffect } from 'react';
import { Coffee, Sparkles, Circle, Utensils, Star, ArrowRight } from 'lucide-react';
import Button from '../components/Button';
import Section from '../components/Section';
import { supabase, type MenuCategory, type MenuItem } from '../lib/supabase';

const iconMap: Record<string, typeof Coffee> = {
  Breakfast: Utensils,
  Lunch: Utensils,
  'Mini Pancakes': Circle,
  Coffee: Coffee,
  Specialty: Sparkles,
  Smoothies: Star
};

function MenuItemDisplay({ item }: { item: MenuItem }) {
  const formatPrice = (price: number | null) => {
    if (!price) return null;
    return `$${price.toFixed(2)}`;
  };

  const hasSizes = item.price_small || item.price_medium || item.price_large;

  return (
    <div className="group">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-xl md:text-2xl font-bold text-stone-900 group-hover:text-amber-700 transition-colors">
          {item.name}
        </h3>
        <div className="text-right ml-4">
          {hasSizes ? (
            <div className="flex flex-col gap-1">
              {item.price_small && (
                <div className="text-sm text-stone-600">
                  S: <span className="text-lg font-bold text-amber-700">{formatPrice(item.price_small)}</span>
                </div>
              )}
              {item.price_medium && (
                <div className="text-sm text-stone-600">
                  M: <span className="text-lg font-bold text-amber-700">{formatPrice(item.price_medium)}</span>
                </div>
              )}
              {item.price_large && (
                <div className="text-sm text-stone-600">
                  L: <span className="text-lg font-bold text-amber-700">{formatPrice(item.price_large)}</span>
                </div>
              )}
            </div>
          ) : (
            <span className="text-2xl font-bold text-amber-700">
              {formatPrice(item.base_price)}
            </span>
          )}
        </div>
      </div>
      {item.description && (
        <p className="text-stone-600 leading-relaxed mb-3">
          {item.description}
        </p>
      )}
      {item.extras && item.extras.length > 0 && (
        <div className="mt-3 pt-3 border-t border-stone-200">
          <p className="text-sm font-semibold text-stone-700 mb-2">Add-ons:</p>
          <div className="flex flex-wrap gap-2">
            {item.extras.map(extra => (
              <span
                key={extra.id}
                className="text-sm px-3 py-1 bg-stone-100 text-stone-700 rounded-full"
              >
                {extra.name} {extra.price > 0 && `+${formatPrice(extra.price)}`}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

type CategoryWithItems = MenuCategory & {
  items: MenuItem[];
};

export default function Menu() {
  const [categoriesWithItems, setCategoriesWithItems] = useState<CategoryWithItems[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAllMenuData();
  }, []);

  async function fetchAllMenuData() {
    const { data: categories, error: categoriesError } = await supabase
      .from('menu_categories')
      .select('*')
      .order('display_order');

    if (categoriesError) {
      console.error('Error fetching categories:', categoriesError);
      setLoading(false);
      return;
    }

    if (!categories || categories.length === 0) {
      setLoading(false);
      return;
    }

    const categoriesWithItemsData: CategoryWithItems[] = [];

    for (const category of categories) {
      const { data: items, error: itemsError } = await supabase
        .from('menu_items')
        .select(`
          *,
          extras:menu_item_extras(*)
        `)
        .eq('category_id', category.id)
        .eq('is_available', true)
        .order('display_order');

      if (itemsError) {
        console.error(`Error fetching items for category ${category.name}:`, itemsError);
        continue;
      }

      if (items && items.length > 0) {
        categoriesWithItemsData.push({
          ...category,
          items
        });
      }
    }

    setCategoriesWithItems(categoriesWithItemsData);
    setLoading(false);
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-stone-600">Loading menu...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-br from-amber-700 via-amber-800 to-stone-800 text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Our Menu
          </h1>
          <p className="text-xl md:text-2xl text-amber-100 max-w-3xl mx-auto mb-8">
            Every item is crafted with care using premium ingredients and perfected through
            dedication to our craft
          </p>
          <Button variant="primary" size="lg" onClick={() => window.open('https://www.clover.com/online-ordering/icrave-cafe-batesburgleesville', '_blank')}>
            Order Online Now
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      <Section background="white" padding="lg">
        <div className="max-w-4xl mx-auto space-y-16">
          {categoriesWithItems.map((category, categoryIndex) => {
            const CategoryIcon = iconMap[category.name] || Coffee;
            return (
              <div key={category.id} className={categoryIndex > 0 ? 'pt-16 border-t-2 border-stone-200' : ''}>
                <div className="flex items-center gap-3 mb-8 pb-4 border-b-2 border-amber-700">
                  <CategoryIcon className="h-8 w-8 text-amber-700" />
                  <h2 className="text-3xl md:text-4xl font-bold text-stone-900">
                    {category.name}
                  </h2>
                </div>

                <div className="space-y-8">
                  {category.items.map(item => (
                    <div key={item.id} className="pb-8 border-b border-stone-200 last:border-0">
                      <MenuItemDisplay item={item} />
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </Section>

      <Section background="cream">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-6">
            Ready to Order?
          </h2>
          <p className="text-xl text-stone-600 mb-8 max-w-2xl mx-auto">
            Skip the wait and order ahead for pickup. Your favorites are just a click away.
          </p>
          <Button variant="primary" size="lg" onClick={() => window.open('https://www.clover.com/online-ordering/icrave-cafe-batesburgleesville', '_blank')}>
            Start Your Order
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </Section>
    </div>
  );
}
