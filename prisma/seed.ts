// prisma/seed.ts
import { PrismaClient, Category } from '@prisma/client'

const prisma = new PrismaClient()

const products = [
  // COFFEE
  {
    name: "Kaif's Signature Espresso",
    description: 'Our signature double-shot espresso with rich crema, sourced from single-origin Ethiopian Yirgacheffe beans. Bold, complex, unforgettable.',
    price: 249,
    image: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=800&q=80',
    category: Category.COFFEE,
    tags: ['espresso', 'signature', 'strong'],
    rating: 4.9,
    reviews: 1240,
    featured: true,
    prepTime: 5,
  },
  {
    name: 'Cold Brew Noir',
    description: 'Steeped for 18 hours in cold water. Silky smooth with zero bitterness. Dark chocolate undertones. Served over hand-chipped ice.',
    price: 299,
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=800&q=80',
    category: Category.COFFEE,
    tags: ['cold brew', 'iced', 'smooth'],
    rating: 4.8,
    reviews: 890,
    featured: true,
    prepTime: 3,
  },
  {
    name: 'Oat Milk Latte',
    description: 'Velvety oat milk steamed to perfection with our house blend espresso. Naturally sweet, dairy-free, and absolutely gorgeous.',
    price: 329,
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=800&q=80',
    category: Category.COFFEE,
    tags: ['latte', 'oat milk', 'vegan'],
    rating: 4.7,
    reviews: 654,
    prepTime: 7,
  },
  {
    name: 'Caramel Cloud Cappuccino',
    description: 'Artisan cappuccino crowned with salted caramel foam, dusted with smoked paprika. A drink that looks as good as it tastes.',
    price: 349,
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=800&q=80',
    category: Category.COFFEE,
    tags: ['cappuccino', 'caramel', 'sweet'],
    rating: 4.6,
    reviews: 432,
    featured: true,
    prepTime: 8,
  },
  {
    name: 'Matcha Espresso Fusion',
    description: 'Premium ceremonial grade matcha meets our single-origin espresso. A perfect East-meets-West harmony. Served hot or iced.',
    price: 379,
    image: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=800&q=80',
    category: Category.COFFEE,
    tags: ['matcha', 'fusion', 'premium'],
    rating: 4.8,
    reviews: 321,
    prepTime: 6,
  },

  // BURGERS
  {
    name: 'The Kaif Smash Burger',
    description: 'Two 80/20 beef smash patties, American cheese waterfall, house-made pickles, caramelized onions, secret Kaif sauce. A masterpiece.',
    price: 549,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80',
    category: Category.BURGER,
    tags: ['smash', 'beef', 'signature'],
    rating: 4.9,
    reviews: 2100,
    featured: true,
    prepTime: 12,
  },
  {
    name: 'Truffle Mushroom Burger',
    description: 'Portobello mushroom stack, black truffle aioli, gruyere cheese, arugula on a brioche bun. Vegetarian luxury.',
    price: 499,
    image: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=800&q=80',
    category: Category.BURGER,
    tags: ['vegetarian', 'truffle', 'gourmet'],
    rating: 4.7,
    reviews: 765,
    featured: true,
    prepTime: 10,
  },
  {
    name: 'Crispy Nashville Chicken',
    description: 'Nashville hot fried chicken, coleslaw, dill pickles, honey drizzle on a toasted potato bun. Fire level: your choice.',
    price: 529,
    image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=800&q=80',
    category: Category.BURGER,
    tags: ['chicken', 'spicy', 'crispy'],
    rating: 4.8,
    reviews: 987,
    prepTime: 14,
  },
  {
    name: 'Black Bean Beast',
    description: 'House-made black bean patty, avocado smash, pico de gallo, chipotle mayo, jalapeños. Plant-based perfection.',
    price: 479,
    image: 'https://images.unsplash.com/photo-1550317138-10000687a72b?w=800&q=80',
    category: Category.BURGER,
    tags: ['vegan', 'plant-based', 'spicy'],
    rating: 4.5,
    reviews: 543,
    prepTime: 11,
  },

  // SNACKS
  {
    name: 'Parmesan Truffle Fries',
    description: 'Hand-cut russet potatoes fried to golden perfection, tossed in white truffle oil, shaved parmesan, fresh herbs. Addictive.',
    price: 249,
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800&q=80',
    category: Category.SNACKS,
    tags: ['fries', 'truffle', 'sharing'],
    rating: 4.8,
    reviews: 1560,
    featured: true,
    prepTime: 8,
  },
  {
    name: 'Chicken Wings Trio',
    description: 'Six wings, three sauces: Classic Buffalo, Korean BBQ, Lemon Pepper. Served with blue cheese dip and celery.',
    price: 399,
    image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=800&q=80',
    category: Category.SNACKS,
    tags: ['wings', 'chicken', 'sharing'],
    rating: 4.7,
    reviews: 892,
    prepTime: 15,
  },
  {
    name: 'Loaded Nachos',
    description: 'Crispy tortilla chips loaded with pulled pork, three-cheese blend, jalapeños, sour cream, guacamole, pico de gallo.',
    price: 449,
    image: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=800&q=80',
    category: Category.SNACKS,
    tags: ['nachos', 'sharing', 'loaded'],
    rating: 4.6,
    reviews: 678,
    prepTime: 10,
  },
  {
    name: 'Mozzarella Sticks',
    description: 'Hand-battered premium mozzarella, fried golden, served with house marinara and spicy aioli. Crispy outside, molten inside.',
    price: 299,
    image: 'https://images.unsplash.com/photo-1531749668029-2db88e4276c7?w=800&q=80',
    category: Category.SNACKS,
    tags: ['vegetarian', 'cheese', 'fried'],
    rating: 4.5,
    reviews: 445,
    prepTime: 7,
  },

  // DESSERTS
  {
    name: 'Espresso Tiramisu',
    description: 'Classic Italian tiramisu elevated with our house espresso, mascarpone, lady fingers, dark chocolate shavings. Sublime.',
    price: 349,
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800&q=80',
    category: Category.DESSERTS,
    tags: ['dessert', 'italian', 'coffee'],
    rating: 4.9,
    reviews: 567,
    featured: true,
    prepTime: 5,
  },
  {
    name: 'Molten Chocolate Lava',
    description: 'Warm dark chocolate cake with liquid center, vanilla bean gelato, raspberry coulis. Best eaten within 2 minutes.',
    price: 379,
    image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=800&q=80',
    category: Category.DESSERTS,
    tags: ['chocolate', 'warm', 'indulgent'],
    rating: 4.8,
    reviews: 432,
    prepTime: 12,
  },

  // BEVERAGES
  {
    name: 'Kaif Lemonade',
    description: 'Fresh-pressed lemon, mint, ginger, honey, sparkling water. House-made, never bottled. Refreshing and bright.',
    price: 199,
    image: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=800&q=80',
    category: Category.BEVERAGES,
    tags: ['lemonade', 'fresh', 'non-alcoholic'],
    rating: 4.6,
    reviews: 321,
    prepTime: 4,
  },
  {
    name: 'Mango Passion Smoothie',
    description: 'Alphonso mango, passion fruit, coconut water, chia seeds. No added sugar, no preservatives. Pure tropical bliss.',
    price: 279,
    image: 'https://images.unsplash.com/photo-1553530666-ba11a90bb212?w=800&q=80',
    category: Category.BEVERAGES,
    tags: ['smoothie', 'mango', 'healthy'],
    rating: 4.7,
    reviews: 234,
    prepTime: 5,
  },
]

const coupons = [
  { code: 'KAIF10', discount: 10, type: 'PERCENT', minOrder: 0 },
  { code: 'FIRST50', discount: 50, type: 'FLAT', minOrder: 299 },
  { code: 'COFFEE20', discount: 20, type: 'PERCENT', minOrder: 499 },
]

async function main() {
  console.log('🌱 Seeding database...')

  await prisma.product.deleteMany()
  await prisma.coupon.deleteMany()

  for (const product of products) {
    await prisma.product.create({ data: product })
  }

  for (const coupon of coupons) {
    await prisma.coupon.create({ data: coupon })
  }

  console.log(`✅ Seeded ${products.length} products and ${coupons.length} coupons`)
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
