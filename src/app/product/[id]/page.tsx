// src/app/product/[id]/page.tsx
'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { ArrowLeft, Star, Clock, Minus, Plus, ShoppingCart, Heart, Share2, CheckCircle2 } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'
import toast from 'react-hot-toast'
import { Footer } from '@/components/layout/Footer'

// Reuse demo data
const PRODUCTS: Record<string, {
  id: string; name: string; description: string; price: number;
  image: string; category: string; rating: number; reviews: number;
  prepTime: number; tags: string[]; featured: boolean;
  longDescription?: string; nutritionInfo?: Record<string, string>;
}> = {
  '1': { id: '1', name: "Kaif's Signature Espresso", description: 'Double-shot espresso with rich crema from Ethiopian Yirgacheffe beans.', longDescription: 'Our signature espresso is the result of years of sourcing the perfect single-origin Ethiopian Yirgacheffe beans and dialing in our extraction to perfection. Two shots pulled at exactly 9 bars of pressure, 93°C water temperature, 28-second extraction. The result is a cup with bright citrus acidity, wine-like complexity, jasmine floral notes, and a thick, persistent crema that coats the cup. This is not just coffee — it is an experience.', price: 249, image: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=800&q=80', category: 'COFFEE', rating: 4.9, reviews: 1240, prepTime: 5, tags: ['espresso', 'signature', 'strong'], featured: true, nutritionInfo: { Calories: '5 kcal', Caffeine: '125mg', Sugar: '0g', Fat: '0.3g' } },
  '6': { id: '6', name: 'The Kaif Smash Burger', description: 'Two 80/20 beef smash patties, American cheese waterfall, pickles, caramelized onions.', longDescription: 'The burger that started it all. Two 80/20 beef patties smashed thin on a screaming-hot cast iron, creating maximum crust and caramelization through the Maillard reaction. American cheese melt cascades over each patty. Bread-and-butter pickles add acid. Slow caramelized onions bring sweetness. Our secret Kaif sauce (we will never share the recipe) ties everything together. Served on a potato brioche bun toasted in house clarified butter. This is what a burger should taste like.', price: 549, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80', category: 'BURGER', rating: 4.9, reviews: 2100, prepTime: 12, tags: ['smash', 'beef', 'signature'], featured: true, nutritionInfo: { Calories: '780 kcal', Protein: '42g', Carbs: '48g', Fat: '45g' } },
  '10': { id: '10', name: 'Parmesan Truffle Fries', description: 'Hand-cut russet potatoes in white truffle oil, shaved parmesan.', longDescription: 'We hand-cut our fries from fresh russet potatoes every morning, double-fry them for maximum crispiness (blanch at 160°C, finish at 190°C), then immediately toss with Italian white truffle oil, freshly shaved 24-month Parmigiano-Reggiano, crispy rosemary, and fleur de sel. The result is a side dish that often outshines the mains. Order two — you will want to share, but you will not want to.', price: 249, image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800&q=80', category: 'SNACKS', rating: 4.8, reviews: 1560, prepTime: 8, tags: ['fries', 'truffle', 'vegetarian'], featured: true, nutritionInfo: { Calories: '420 kcal', Carbs: '58g', Fat: '18g', Protein: '8g' } },
}

// Fallback for unknown IDs
const DEFAULT_PRODUCT = PRODUCTS['1']

export default function ProductPage() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter()
  const product = PRODUCTS[id as string] ?? { ...DEFAULT_PRODUCT, id: id as string }

  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)
  const addItem = useCartStore((s) => s.addItem)

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        category: product.category,
      })
    }
    setAdded(true)
    toast.success(`${quantity}x ${product.name} added to cart!`)
    setTimeout(() => setAdded(false), 2500)
  }

  return (
    <>
      <div className="min-h-screen pt-20 px-4 max-w-7xl mx-auto">
        {/* Back button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => router.back()}
          className="flex items-center gap-2 text-cream-400 hover:text-cream-100 transition-colors mt-6 mb-10 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm">Back to menu</span>
        </motion.button>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 pb-24">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative rounded-3xl overflow-hidden aspect-square">
              <Image src={product.image} alt={product.name} fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d0905]/30 to-transparent" />
              <div className="absolute top-4 left-4">
                <span className="badge badge-gold">{product.category}</span>
              </div>
              {product.featured && (
                <div className="absolute top-4 right-4">
                  <span className="badge" style={{ background: 'rgba(212,132,42,0.3)', border: '1px solid rgba(212,132,42,0.5)', color: '#f0c060' }}>
                    ⭐ Popular
                  </span>
                </div>
              )}
            </div>
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="flex flex-col"
          >
            <h1 className="font-display text-3xl md:text-4xl font-bold text-cream-100 leading-tight">
              {product.name}
            </h1>

            {/* Rating + Meta */}
            <div className="flex items-center gap-5 mt-4">
              <div className="flex items-center gap-1.5">
                <Star className="w-4 h-4 fill-kaif-400 text-kaif-400" />
                <span className="text-cream-100 font-semibold">{product.rating}</span>
                <span className="text-cream-500 text-sm">({product.reviews.toLocaleString()} reviews)</span>
              </div>
              <div className="flex items-center gap-1.5 text-cream-500">
                <Clock className="w-4 h-4" />
                <span className="text-sm">{product.prepTime} min prep</span>
              </div>
            </div>

            {/* Tags */}
            <div className="flex gap-2 flex-wrap mt-4">
              {product.tags.map((tag) => (
                <span key={tag} className="px-3 py-1 rounded-lg bg-kaif-900/40 border border-kaif-800/30 text-cream-400 text-xs capitalize">
                  {tag}
                </span>
              ))}
            </div>

            {/* Price */}
            <div className="mt-6 flex items-baseline gap-2">
              <span className="font-display text-4xl font-bold text-kaif-400">₹{product.price}</span>
              <span className="text-cream-500 text-sm">per serving</span>
            </div>

            {/* Description */}
            <p className="mt-5 text-cream-300 leading-relaxed text-sm">
              {product.longDescription ?? product.description}
            </p>

            {/* Nutrition (if available) */}
            {product.nutritionInfo && (
              <div className="mt-6 p-4 rounded-xl bg-[#150e07] border border-kaif-800/30">
                <h4 className="text-xs font-semibold text-cream-400 uppercase tracking-wider mb-3">Nutrition Info</h4>
                <div className="grid grid-cols-4 gap-3">
                  {Object.entries(product.nutritionInfo).map(([key, val]) => (
                    <div key={key} className="text-center">
                      <div className="text-kaif-400 font-semibold text-sm">{val}</div>
                      <div className="text-cream-600 text-xs mt-0.5">{key}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity selector */}
            <div className="mt-8 flex items-center gap-4">
              <div className="flex items-center gap-3 glass rounded-xl px-4 py-2">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-8 h-8 flex items-center justify-center text-cream-300 hover:text-cream-100 transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </motion.button>
                <span className="font-display font-semibold text-cream-100 w-6 text-center">{quantity}</span>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setQuantity(Math.min(10, quantity + 1))}
                  className="w-8 h-8 flex items-center justify-center text-cream-300 hover:text-cream-100 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </motion.button>
              </div>

              <span className="text-cream-400 text-sm">
                Total: <span className="text-kaif-400 font-semibold">₹{product.price * quantity}</span>
              </span>
            </div>

            {/* Add to cart */}
            <div className="mt-5 flex gap-3">
              <motion.button
                onClick={handleAddToCart}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl font-display font-semibold text-base transition-all duration-300 ${
                  added
                    ? 'bg-green-600 text-white'
                    : 'btn-primary'
                }`}
              >
                {added ? (
                  <><CheckCircle2 className="w-5 h-5" /> Added to Cart!</>
                ) : (
                  <><ShoppingCart className="w-5 h-5" /> Add to Cart</>
                )}
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-14 h-14 glass rounded-2xl flex items-center justify-center border border-kaif-800/30 hover:border-red-500/30 hover:text-red-400 transition-colors"
              >
                <Heart className="w-5 h-5" />
              </motion.button>
            </div>

            <Link href="/cart">
              <motion.button
                whileHover={{ scale: 1.02 }}
                className="mt-3 w-full btn-outline py-4 rounded-2xl text-base font-display font-medium"
              >
                View Cart & Checkout
              </motion.button>
            </Link>

            {/* Delivery info */}
            <div className="mt-6 flex gap-4 text-xs text-cream-500">
              <span>🚀 Delivery in ~30 min</span>
              <span>🆓 Free delivery above ₹499</span>
              <span>✅ Freshly prepared</span>
            </div>
          </motion.div>
        </div>
      </div>
      <Footer />
    </>
  )
}
