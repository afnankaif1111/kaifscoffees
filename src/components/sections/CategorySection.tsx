// src/components/sections/CategorySection.tsx
'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'

const categories = [
  {
    name: 'Coffee',
    slug: 'coffee',
    tagline: 'Single-origin excellence',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80',
    count: '12 items',
    accent: 'from-amber-900/50 to-amber-700/20',
  },
  {
    name: 'Burgers',
    slug: 'burger',
    tagline: 'Gourmet smash crafts',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80',
    count: '8 items',
    accent: 'from-red-900/50 to-red-700/20',
  },
  {
    name: 'Snacks',
    slug: 'snacks',
    tagline: 'Share-worthy bites',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&q=80',
    count: '10 items',
    accent: 'from-yellow-900/50 to-yellow-700/20',
  },
  {
    name: 'Desserts',
    slug: 'desserts',
    tagline: 'Sweet finales',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&q=80',
    count: '6 items',
    accent: 'from-purple-900/50 to-purple-700/20',
  },
]

function CategoryCard({ cat, index }: { cat: typeof categories[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link href={`/menu?category=${cat.slug}`}>
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="group relative rounded-2xl overflow-hidden aspect-[3/4] cursor-pointer card-hover"
        >
          {/* Image */}
          <Image
            src={cat.image}
            alt={cat.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
          
          {/* Gradient overlay */}
          <div className={`absolute inset-0 bg-gradient-to-t ${cat.accent} via-transparent to-transparent opacity-80`} />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d0905]/90 via-transparent to-transparent" />

          {/* Content */}
          <div className="absolute inset-0 p-6 flex flex-col justify-between">
            <div className="self-end opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
              <div className="w-10 h-10 glass rounded-xl flex items-center justify-center">
                <ArrowUpRight className="w-5 h-5 text-kaif-400" />
              </div>
            </div>
            
            <div>
              <span className="badge badge-gold mb-3 block w-fit">{cat.count}</span>
              <h3 className="font-display text-3xl font-bold text-cream-100">{cat.name}</h3>
              <p className="text-cream-300 text-sm mt-1">{cat.tagline}</p>
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  )
}

export function CategorySection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <section className="py-24 px-4 max-w-7xl mx-auto">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-4"
      >
        <div>
          <span className="badge badge-gold mb-4 block w-fit">Explore</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-cream-100">
            What are you<br />
            <span className="gradient-text">craving today?</span>
          </h2>
        </div>
        <Link href="/menu">
          <motion.button
            whileHover={{ scale: 1.03 }}
            className="btn-outline px-6 py-3 rounded-xl text-sm flex items-center gap-2"
          >
            View full menu <ArrowUpRight className="w-4 h-4" />
          </motion.button>
        </Link>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {categories.map((cat, i) => (
          <CategoryCard key={cat.slug} cat={cat} index={i} />
        ))}
      </div>
    </section>
  )
}
