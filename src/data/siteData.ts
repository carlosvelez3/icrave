export interface Testimonial {
  id: string;
  name: string;
  text: string;
  rating: number;
  video?: string;
  videoPoster?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  category: string;
  video?: string;
  videoPoster?: string;
}

export const locationInfo = {
  name: 'iCrave Café',
  address: '108 Main St',
  city: 'Leesville',
  state: 'SC',
  zip: '29070',
  phone: '(803) 307-0179',
  email: 'icravecafe@gmail.com',
  hours: {
    'Monday': '6:00 AM - 2:00 PM',
    'Tuesday': '6:00 AM - 2:00 PM',
    'Wednesday': '6:00 AM - 2:00 PM',
    'Thursday': '6:00 AM - 2:00 PM',
    'Friday': '6:00 AM - 2:00 PM',
    'Saturday': '7:00 AM - 2:00 PM',
    'Sunday': '7:00 AM - 12:00 PM'
  }
};

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Mitchell',
    text: 'The attention to detail here is remarkable. From the perfectly pulled espresso to the warm atmosphere, iCrave has become my daily ritual.',
    rating: 5
  },
  {
    id: '2',
    name: 'James Reynolds',
    text: 'Finally, a coffee shop in Leesville that rivals anything in Columbia. The lavender honey latte is exceptional, and the breakfast sandwiches are made with real care.',
    rating: 5
  },
  {
    id: '3',
    name: 'Emily Chen',
    text: 'iCrave strikes the perfect balance between upscale quality and neighborhood warmth. The staff knows my order, and every visit feels special.',
    rating: 5
  },
  {
    id: '4',
    name: 'Michael Davis',
    text: 'As someone who travels for work, I can confidently say iCrave serves some of the best coffee in the state. The cold brew is smooth perfection.',
    rating: 5
  }
];

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'The Art of the Perfect Espresso',
    excerpt: 'Discover what goes into crafting the perfect shot of espresso, from bean selection to extraction timing.',
    content: `At iCrave Café, we believe that great espresso is both an art and a science. Our baristas undergo extensive training to master the delicate balance of grind size, water temperature, and extraction time.

We source our beans from sustainable farms that share our commitment to quality. Each batch is roasted to bring out the unique characteristics of the origin, whether it's the bright acidity of Ethiopian beans or the chocolatey notes of Colombian varietals.

The extraction process is where magic happens. We aim for a 25-30 second pull that yields a rich, syrupy shot with a golden crema on top. This requires constant attention and adjustment throughout the day as humidity and temperature change.

When you order an espresso at iCrave, you're not just getting a caffeine boost—you're experiencing the culmination of months of sourcing, days of roasting, and years of barista expertise.`,
    date: '2024-11-15',
    author: 'Maria Santos',
    category: 'Coffee Culture'
  },
  {
    id: '2',
    title: 'Seasonal Specials: Fall Flavors',
    excerpt: 'Explore our autumn-inspired menu featuring locally sourced ingredients and warm, comforting flavors.',
    content: `As the leaves change and temperatures drop, we're excited to introduce our fall seasonal menu at iCrave Café. This year, we've partnered with local farms to source the freshest ingredients.

Our pumpkin spice isn't from a bottle—it's a house-made blend of cinnamon, nutmeg, ginger, and cloves combined with real pumpkin puree. The maple pecan latte features pure South Carolina maple syrup and pecans from a family orchard just 20 miles away.

We believe seasonal drinks should celebrate the harvest, not just follow trends. That's why our autumn menu changes slightly each year based on what's available locally. This year, we're particularly excited about our apple cider chai, made with fresh-pressed cider from a nearby orchard.

Visit us this season to taste the difference that local, fresh ingredients make.`,
    date: '2024-10-28',
    author: 'David Park',
    category: 'Menu Updates'
  },
  {
    id: '3',
    title: 'Meet Our Baristas: Spotlight on Alex',
    excerpt: 'Get to know the talented people behind your morning coffee. This month, we feature Alex Thompson.',
    content: `Alex Thompson has been with iCrave Café since we opened our doors two years ago. With a background in culinary arts, Alex brings a unique perspective to coffee preparation.

"I see coffee as an ingredient, not just a beverage," Alex explains. "The same principles that apply to cooking—balance, technique, quality ingredients—all apply to making great coffee."

Alex is particularly passionate about latte art, having competed in regional barista competitions. But more than the accolades, Alex loves the daily connection with customers. "There's something special about being part of someone's morning routine, about knowing exactly how they like their drink."

When not behind the bar, Alex experiments with new flavor combinations and helps train new team members. Stop by and say hello—Alex would love to make your next drink.`,
    date: '2024-10-10',
    author: 'Sarah Johnson',
    category: 'Our Team'
  }
];
