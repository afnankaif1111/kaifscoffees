// src/components/sections/FeaturedSection.tsx
'use client'

import { useRef, useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { Star, Plus, Clock } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'
import toast from 'react-hot-toast'

interface Product {
  id: string
  name: string
  description: string
  price: number
  image: string
  category: string
  rating: number
  reviews: number
  prepTime: number
  tags: string[]
}

function ProductCard({ product, index }: { product: Product; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const addItem = useCartStore((s) => s.addItem)

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
    })
    toast.success(`${product.name} added to cart!`)
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link href={`/product/${product.id}`}>
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ duration: 0.3 }}
          className="group bg-[#150e07] border border-kaif-800/30 rounded-2xl overflow-hidden hover:border-kaif-600/40 transition-all duration-300 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4),0_0_20px_rgba(212,132,42,0.08)]"
        >
          {/* Image */}
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#150e07]/60 to-transparent" />
            
            {/* Category badge */}
            <div className="absolute top-3 left-3">
              <span className="badge badge-gold">{product.category}</span>
            </div>

            {/* Add to cart button */}
            <motion.button
              onClick={handleAdd}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="absolute bottom-3 right-3 w-10 h-10 bg-kaif-500 hover:bg-kaif-400 rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-lg"
            >
              <Plus className="w-5 h-5 text-[#0d0905]" />
            </motion.button>
          </div>

          {/* Content */}
          <div className="p-4">
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-display text-base font-semibold text-cream-100 leading-tight">
                {product.name}
              </h3>
            </div>
            
            <p className="text-cream-400 text-xs mt-1.5 line-clamp-2 leading-relaxed">
              {product.description}
            </p>

            <div className="mt-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-kaif-400 text-kaif-400" />
                  <span className="text-xs font-medium text-cream-200">{product.rating}</span>
                  <span className="text-xs text-cream-500">({product.reviews})</span>
                </div>
                <div className="flex items-center gap-1 text-cream-500">
                  <Clock className="w-3 h-3" />
                  <span className="text-xs">{product.prepTime}m</span>
                </div>
              </div>
              <span className="font-display font-semibold text-kaif-400 text-lg">
                ₹{product.price}
              </span>
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  )
}

export function FeaturedSection() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const titleRef = useRef<HTMLDivElement>(null)
  const inView = useInView(titleRef, { once: true })

  useEffect(() => {
    fetch('/api/products?featured=true&limit=6')
      .then((r) => r.json())
      .then((data) => { setProducts(data.products || []); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  // Fallback static products for demo
  const demoProducts: Product[] = [
    { id: '1', name: "Kaif's Signature Espresso", description: 'Double-shot espresso with rich crema from Ethiopian Yirgacheffe beans.', price: 249, image: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=600&q=80', category: 'COFFEE', rating: 4.9, reviews: 1240, prepTime: 5, tags: ['espresso'] },
    { id: '2', name: 'Cold Brew Noir', description: 'Steeped 18 hours. Silky smooth with dark chocolate undertones.', price: 299, image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=600&q=80', category: 'COFFEE', rating: 4.8, reviews: 890, prepTime: 3, tags: ['cold brew'] },
    { id: '3', name: 'The Kaif Smash Burger', description: 'Two smash patties, American cheese, house pickles, caramelized onions, secret sauce.', price: 549, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80', category: 'BURGER', rating: 4.9, reviews: 2100, prepTime: 12, tags: ['beef'] },
    { id: '4', name: 'Truffle Mushroom Burger', description: 'Portobello, black truffle aioli, gruyere, arugula on brioche.', price: 499, image: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=600&q=80', category: 'BURGER', rating: 4.7, reviews: 765, prepTime: 10, tags: ['veg'] },
    { id: '5', name: 'Parmesan Truffle Fries', description: 'Hand-cut russets tossed in white truffle oil, shaved parmesan.', price: 249, image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&q=80', category: 'SNACKS', rating: 4.8, reviews: 1560, prepTime: 8, tags: ['veg'] },
    { id: '6', name: 'Espresso Tiramisu', description: 'Classic tiramisu elevated with house espresso and dark chocolate.', price: 349, image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&q=80', category: 'DESSERTS', rating: 4.9, reviews: 567, prepTime: 5, tags: ['sweet'] },
  ]

  const displayProducts = products.length > 0 ? products : demoProducts

  return (
    <section className="py-24 px-4 max-w-7xl mx-auto">
      <motion.div
        ref={titleRef}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="mb-14 text-center"
      >
        <span className="badge badge-gold mb-4 inline-flex">Fan Favourites</span>
        <h2 className="font-display text-4xl md:text-5xl font-bold text-cream-100">
          Our Most Loved <span className="gradient-text">Creations</span>
        </h2>
        <p className="text-cream-400 mt-4 max-w-xl mx-auto">
          Handpicked by thousands of regulars. These dishes have earned their place on our permanent menu.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {displayProducts.map((product, i) => (
          <ProductCard key={product.id} product={product} index={i} />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        viewport={{ once: true }}
        className="text-center mt-12"
      >
        <Link href="/menu">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="btn-primary px-8 py-4 rounded-2xl text-base"
          >
            See Full Menu
          </motion.button>
        </Link>
      </motion.div>
    </section>
  )
}
