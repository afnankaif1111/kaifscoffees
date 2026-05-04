// src/app/menu/page.tsx
'use client'

import { useState, useEffect, useCallback, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Star, Clock, Plus, SlidersHorizontal, X } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'
import toast from 'react-hot-toast'
import { Footer } from '@/components/layout/Footer'

const CATEGORIES = ['ALL', 'COFFEE', 'BURGER', 'SNACKS', 'DESSERTS', 'BEVERAGES']

const SORT_OPTIONS = [
  { value: 'popular', label: 'Most Popular' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'fastest', label: 'Fastest Delivery' },
]

// Demo products (replace with API fetch)
const DEMO_PRODUCTS = [
  { id: '1', name: "Kaif's Signature Espresso", description: 'Double-shot espresso with rich crema from Ethiopian Yirgacheffe beans.', price: 249, image: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=600&q=80', category: 'COFFEE', rating: 4.9, reviews: 1240, prepTime: 5, tags: ['espresso', 'signature', 'strong'], featured: true },
  { id: '2', name: 'Cold Brew Noir', description: 'Steeped 18 hours. Silky smooth with dark chocolate undertones.', price: 299, image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=600&q=80', category: 'COFFEE', rating: 4.8, reviews: 890, prepTime: 3, tags: ['cold brew', 'iced'], featured: true },
  { id: '3', name: 'Oat Milk Latte', description: 'Velvety oat milk with house blend espresso. Dairy-free and gorgeous.', price: 329, image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=600&q=80', category: 'COFFEE', rating: 4.7, reviews: 654, prepTime: 7, tags: ['latte', 'vegan'], featured: false },
  { id: '4', name: 'Caramel Cloud Cappuccino', description: 'Artisan cappuccino with salted caramel foam, dusted with smoked paprika.', price: 349, image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600&q=80', category: 'COFFEE', rating: 4.6, reviews: 432, prepTime: 8, tags: ['cappuccino', 'sweet'], featured: true },
  { id: '5', name: 'Matcha Espresso Fusion', description: 'Ceremonial matcha meets single-origin espresso. East-meets-West harmony.', price: 379, image: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=600&q=80', category: 'COFFEE', rating: 4.8, reviews: 321, prepTime: 6, tags: ['matcha', 'fusion'], featured: false },
  { id: '6', name: 'The Kaif Smash Burger', description: 'Two smash patties, American cheese waterfall, pickles, caramelized onions, secret sauce.', price: 549, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80', category: 'BURGER', rating: 4.9, reviews: 2100, prepTime: 12, tags: ['smash', 'beef', 'signature'], featured: true },
  { id: '7', name: 'Truffle Mushroom Burger', description: 'Portobello mushroom, black truffle aioli, gruyere, arugula on brioche.', price: 499, image: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=600&q=80', category: 'BURGER', rating: 4.7, reviews: 765, prepTime: 10, tags: ['vegetarian', 'truffle'], featured: true },
  { id: '8', name: 'Crispy Nashville Chicken', description: 'Nashville hot fried chicken, coleslaw, pickles, honey drizzle.', price: 529, image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=600&q=80', category: 'BURGER', rating: 4.8, reviews: 987, prepTime: 14, tags: ['chicken', 'spicy'], featured: false },
  { id: '9', name: 'Black Bean Beast', description: 'House-made black bean patty, avocado smash, pico de gallo, chipotle mayo.', price: 479, image: 'https://images.unsplash.com/photo-1550317138-10000687a72b?w=600&q=80', category: 'BURGER', rating: 4.5, reviews: 543, prepTime: 11, tags: ['vegan', 'plant-based'], featured: false },
  { id: '10', name: 'Parmesan Truffle Fries', description: 'Hand-cut fries tossed in white truffle oil, shaved parmesan, fresh herbs.', price: 249, image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&q=80', category: 'SNACKS', rating: 4.8, reviews: 1560, prepTime: 8, tags: ['fries', 'truffle'], featured: true },
  { id: '11', name: 'Chicken Wings Trio', description: 'Six wings, three sauces: Buffalo, Korean BBQ, Lemon Pepper.', price: 399, image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=600&q=80', category: 'SNACKS', rating: 4.7, reviews: 892, prepTime: 15, tags: ['wings', 'chicken'], featured: false },
  { id: '12', name: 'Loaded Nachos', description: 'Crispy tortilla chips with pulled pork, three-cheese, jalapeños, guacamole.', price: 449, image: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=600&q=80', category: 'SNACKS', rating: 4.6, reviews: 678, prepTime: 10, tags: ['nachos', 'sharing'], featured: false },
  { id: '13', name: 'Mozzarella Sticks', description: 'Hand-battered mozzarella, golden fried, with marinara and spicy aioli.', price: 299, image: 'https://images.unsplash.com/photo-1531749668029-2db88e4276c7?w=600&q=80', category: 'SNACKS', rating: 4.5, reviews: 445, prepTime: 7, tags: ['vegetarian', 'cheese'], featured: false },
  { id: '14', name: 'Espresso Tiramisu', description: 'Classic Italian tiramisu with house espresso and dark chocolate shavings.', price: 349, image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&q=80', category: 'DESSERTS', rating: 4.9, reviews: 567, prepTime: 5, tags: ['dessert', 'coffee'], featured: true },
  { id: '15', name: 'Molten Chocolate Lava', description: 'Warm dark chocolate cake with liquid center, vanilla gelato, raspberry coulis.', price: 379, image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=600&q=80', category: 'DESSERTS', rating: 4.8, reviews: 432, prepTime: 12, tags: ['chocolate', 'warm'], featured: false },
  { id: '16', name: 'Kaif Lemonade', description: 'Fresh-pressed lemon, mint, ginger, honey, sparkling water. House-made.', price: 199, image: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=600&q=80', category: 'BEVERAGES', rating: 4.6, reviews: 321, prepTime: 4, tags: ['lemonade', 'fresh'], featured: false },
  { id: '17', name: 'Mango Passion Smoothie', description: 'Alphonso mango, passion fruit, coconut water, chia seeds. Pure tropical bliss.', price: 279, image: 'https://images.unsplash.com/photo-1553530666-ba11a90bb212?w=600&q=80', category: 'BEVERAGES', rating: 4.7, reviews: 234, prepTime: 5, tags: ['smoothie', 'mango'], featured: false },
]

function ProductCard({ product }: { product: typeof DEMO_PRODUCTS[0] }) {
  const addItem = useCartStore((s) => s.addItem)

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
    >
      <Link href={`/product/${product.id}`}>
        <motion.div
          whileHover={{ y: -3 }}
          className="group bg-[#150e07] border border-kaif-800/30 rounded-2xl overflow-hidden hover:border-kaif-600/40 transition-all duration-300 h-full"
        >
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image src={product.image} alt={product.name} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#150e07]/60 to-transparent" />
            <div className="absolute top-3 left-3 flex gap-2">
              <span className="badge badge-gold">{product.category}</span>
              {product.featured && (
                <span className="badge" style={{ background: 'rgba(212,132,42,0.3)', border: '1px solid rgba(212,132,42,0.5)', color: '#f0c060' }}>Popular</span>
              )}
            </div>
            <motion.button
              onClick={(e) => {
                e.preventDefault()
                addItem({ id: product.id, name: product.name, price: product.price, image: product.image, category: product.category })
                toast.success(`${product.name} added!`)
              }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="absolute bottom-3 right-3 w-10 h-10 bg-kaif-500 hover:bg-kaif-400 rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-lg"
            >
              <Plus className="w-5 h-5 text-[#0d0905]" />
            </motion.button>
          </div>
          <div className="p-4">
            <h3 className="font-display font-semibold text-cream-100 leading-tight">{product.name}</h3>
            <p className="text-cream-400 text-xs mt-1.5 line-clamp-2 leading-relaxed">{product.description}</p>
            <div className="mt-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-kaif-400 text-kaif-400" />
                  <span className="text-xs font-medium text-cream-200">{product.rating}</span>
                </div>
                <div className="flex items-center gap-1 text-cream-500">
                  <Clock className="w-3 h-3" />
                  <span className="text-xs">{product.prepTime}m</span>
                </div>
              </div>
              <span className="font-display font-semibold text-kaif-400 text-lg">₹{product.price}</span>
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  )
}

function MenuContent() {
  const searchParams = useSearchParams()
  const initialCategory = searchParams.get('category')?.toUpperCase() ?? 'ALL'

  const [activeCategory, setActiveCategory] = useState(initialCategory)
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('popular')
  const [showFilters, setShowFilters] = useState(false)

  const filtered = DEMO_PRODUCTS
    .filter((p) => {
      const matchCategory = activeCategory === 'ALL' || p.category === activeCategory
      const matchSearch = search === '' ||
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()))
      return matchCategory && matchSearch
    })
    .sort((a, b) => {
      if (sort === 'price_asc') return a.price - b.price
      if (sort === 'price_desc') return b.price - a.price
      if (sort === 'rating') return b.rating - a.rating
      if (sort === 'fastest') return a.prepTime - b.prepTime
      return b.reviews - a.reviews
    })

  return (
    <>
      {/* Header */}
      <div className="pt-28 pb-8 px-4 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="badge badge-gold mb-3 inline-flex">Our Menu</span>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-cream-100">
            Every dish, a <span className="gradient-text">masterpiece</span>
          </h1>
          <p className="text-cream-400 mt-3 max-w-xl">
            {DEMO_PRODUCTS.length} items crafted with obsession. Filter by category or search for your craving.
          </p>
        </motion.div>
      </div>

      {/* Search + Sort bar */}
      <div className="px-4 max-w-7xl mx-auto mb-6">
        <div className="flex gap-3 flex-wrap md:flex-nowrap">
          <div className="relative flex-1 min-w-0">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-cream-500" />
            <input
              type="text"
              placeholder="Search coffee, burgers, snacks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-field w-full pl-11 pr-4 py-3.5 rounded-xl text-sm"
            />
            {search && (
              <button onClick={() => setSearch('')} className="absolute right-4 top-1/2 -translate-y-1/2">
                <X className="w-4 h-4 text-cream-500" />
              </button>
            )}
          </div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="input-field px-4 py-3.5 rounded-xl text-sm min-w-[180px]"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Category tabs */}
      <div className="px-4 max-w-7xl mx-auto mb-10">
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
          {CATEGORIES.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className={`flex-shrink-0 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-kaif-500 text-[#0d0905] shadow-glow'
                  : 'glass text-cream-300 hover:text-cream-100 border border-kaif-800/30'
              }`}
            >
              {cat === 'ALL' ? 'All Items' : cat.charAt(0) + cat.slice(1).toLowerCase()}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      <div className="px-4 max-w-7xl mx-auto pb-24">
        <div className="flex items-center justify-between mb-5">
          <p className="text-cream-400 text-sm">
            Showing <span className="text-cream-100 font-medium">{filtered.length}</span> items
          </p>
        </div>

        <AnimatePresence mode="popLayout">
          {filtered.length > 0 ? (
            <motion.div
              key="grid"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
            >
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-24"
            >
              <div className="text-5xl mb-4">☕</div>
              <h3 className="font-display text-xl text-cream-300">Nothing found</h3>
              <p className="text-cream-500 text-sm mt-2">Try a different search or category</p>
              <button
                onClick={() => { setSearch(''); setActiveCategory('ALL') }}
                className="mt-6 btn-outline px-6 py-2.5 rounded-xl text-sm"
              >
                Clear filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  )
}

export default function MenuPage() {
  return (
    <>
      <Suspense fallback={<div className="min-h-screen" />}>
        <MenuContent />
      </Suspense>
      <Footer />
    </>
  )
}
