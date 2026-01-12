export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: string;
  tags?: string[];
  featured?: boolean;
  image?: string;
  video?: string;
  videoPoster?: string;
}

export const menuCategories = [
  { id: 'coffee-espresso', name: 'Coffee & Espresso', icon: 'coffee' },
  { id: 'specialty-drinks', name: 'Specialty Drinks', icon: 'sparkles' },
  { id: 'bagels', name: 'Bagels', icon: 'circle' },
  { id: 'breakfast-lunch', name: 'Breakfast & Lunch', icon: 'utensils' },
  { id: 'seasonal', name: 'Seasonal Specials', icon: 'star' }
];

export const menuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Classic Espresso',
    description: 'Rich, full-bodied espresso made from our signature blend of ethically sourced beans',
    price: '3.50',
    category: 'coffee-espresso',
    tags: ['hot'],
    featured: true
  },
  {
    id: '2',
    name: 'Cappuccino',
    description: 'Perfectly balanced espresso with velvety steamed milk and a delicate foam layer',
    price: '4.75',
    category: 'coffee-espresso',
    tags: ['hot']
  },
  {
    id: '3',
    name: 'Cold Brew',
    description: 'Smooth, naturally sweet coffee steeped for 18 hours for a refined flavor',
    price: '4.50',
    category: 'coffee-espresso',
    tags: ['iced'],
    featured: true
  },
  {
    id: '4',
    name: 'Flat White',
    description: 'Microfoam perfection with a double shot of espresso and silky steamed milk',
    price: '5.25',
    category: 'coffee-espresso',
    tags: ['hot']
  },
  {
    id: '5',
    name: 'Americano',
    description: 'Bold espresso diluted with hot water for a smooth, robust coffee experience',
    price: '3.75',
    category: 'coffee-espresso',
    tags: ['hot', 'iced']
  },
  {
    id: '6',
    name: 'Lavender Honey Latte',
    description: 'House-made lavender syrup and local honey paired with espresso and steamed milk',
    price: '6.25',
    category: 'specialty-drinks',
    tags: ['hot', 'iced'],
    featured: true,
    video: '/whatsapp_video_2025-12-06_at_13.07.35_f9b88a4f.mp4',
    videoPoster: '/whatsapp_image_2025-12-06_at_13.07.52_a350a10a.jpg'
  },
  {
    id: '7',
    name: 'Caramel Macchiato',
    description: 'Espresso marked with vanilla-infused milk and finished with rich caramel drizzle',
    price: '5.75',
    category: 'specialty-drinks',
    tags: ['hot', 'iced']
  },
  {
    id: '8',
    name: 'Matcha Latte',
    description: 'Premium ceremonial-grade matcha whisked with your choice of milk',
    price: '5.50',
    category: 'specialty-drinks',
    tags: ['hot', 'iced']
  },
  {
    id: '9',
    name: 'Mocha',
    description: 'Rich espresso blended with Belgian dark chocolate and steamed milk',
    price: '5.50',
    category: 'specialty-drinks',
    tags: ['hot', 'iced']
  },
  {
    id: '10',
    name: 'Vanilla Bean Latte',
    description: 'Espresso combined with real vanilla bean paste and perfectly steamed milk',
    price: '5.25',
    category: 'specialty-drinks',
    tags: ['hot', 'iced']
  },
  {
    id: '11',
    name: 'Everything Bagel',
    description: 'Freshly baked daily with sesame, poppy seeds, garlic, and onion. Served with cream cheese',
    price: '4.50',
    category: 'bagels',
    featured: true
  },
  {
    id: '12',
    name: 'Cinnamon Raisin Bagel',
    description: 'Sweet and aromatic with plump raisins and cinnamon swirl. Served with honey butter',
    price: '4.50',
    category: 'bagels'
  },
  {
    id: '13',
    name: 'Plain Bagel',
    description: 'Classic, chewy bagel perfect with your choice of spread',
    price: '3.75',
    category: 'bagels'
  },
  {
    id: '14',
    name: 'Lox & Schmear',
    description: 'Toasted bagel with house-made cream cheese, smoked salmon, capers, and red onion',
    price: '9.95',
    category: 'bagels'
  },
  {
    id: '15',
    name: 'Breakfast Sandwich',
    description: 'Farm-fresh eggs, aged cheddar, and your choice of bacon or sausage on a toasted bagel',
    price: '7.95',
    category: 'breakfast-lunch',
    featured: true
  },
  {
    id: '16',
    name: 'Avocado Toast',
    description: 'Smashed avocado on artisan sourdough with cherry tomatoes, olive oil, and microgreens',
    price: '8.50',
    category: 'breakfast-lunch'
  },
  {
    id: '17',
    name: 'Turkey & Brie Panini',
    description: 'Roasted turkey, creamy brie, fig jam, and arugula pressed on ciabatta',
    price: '10.95',
    category: 'breakfast-lunch'
  },
  {
    id: '18',
    name: 'Caprese Sandwich',
    description: 'Fresh mozzarella, heirloom tomatoes, basil pesto, and balsamic glaze on focaccia',
    price: '9.95',
    category: 'breakfast-lunch'
  },
  {
    id: '19',
    name: 'Greek Yogurt Parfait',
    description: 'House-made granola layered with creamy Greek yogurt, fresh berries, and honey',
    price: '6.95',
    category: 'breakfast-lunch'
  },
  {
    id: '20',
    name: 'Pumpkin Spice Latte',
    description: 'Autumn favorite with house-made pumpkin spice, espresso, and steamed milk topped with cinnamon',
    price: '6.50',
    category: 'seasonal',
    tags: ['hot', 'iced'],
    featured: true
  },
  {
    id: '21',
    name: 'Peppermint Mocha',
    description: 'Rich chocolate and refreshing peppermint with espresso and steamed milk',
    price: '6.50',
    category: 'seasonal',
    tags: ['hot', 'iced']
  },
  {
    id: '22',
    name: 'Maple Pecan Latte',
    description: 'Pure maple syrup and toasted pecan notes blended with espresso and milk',
    price: '6.25',
    category: 'seasonal',
    tags: ['hot', 'iced']
  }
];

export const getFeaturedItems = () => menuItems.filter(item => item.featured);
export const getItemsByCategory = (category: string) => menuItems.filter(item => item.category === category);
