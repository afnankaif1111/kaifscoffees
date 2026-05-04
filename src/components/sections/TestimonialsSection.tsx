// src/components/sections/TestimonialsSection.tsx
'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Food Blogger',
    avatar: 'PS',
    rating: 5,
    text: 'The Kaif Smash Burger is genuinely life-changing. I have ordered it 12 times this month and I have zero regrets. The cold brew is perfection.',
  },
  {
    name: 'Arjun Mehta',
    role: 'Software Engineer',
    avatar: 'AM',
    rating: 5,
    text: 'Coffee so good I cancelled my office subscription. The delivery is always under 25 minutes and the packaging is beautiful. This is premium done right.',
  },
  {
    name: 'Zara Khan',
    role: 'Interior Designer',
    avatar: 'ZK',
    rating: 5,
    text: 'The aesthetic of the brand matches the quality of the food. Truffle Mushroom Burger is my Sunday ritual. Cannot imagine weekends without it.',
  },
  {
    name: 'Rahul Gupta',
    role: 'Marketing Director',
    avatar: 'RG',
    rating: 5,
    text: 'We ordered for a team lunch — 15 people — and everyone was silent for 5 minutes. Just eating. That says everything about the quality.',
  },
  {
    name: 'Ananya Iyer',
    role: 'Doctor',
    avatar: 'AI',
    rating: 5,
    text: 'After a 12-hour shift, the Kaif Signature Espresso is what I live for. It hits different. Everything on the menu is consistently excellent.',
  },
]

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="w-3.5 h-3.5 fill-kaif-400 text-kaif-400" />
      ))}
    </div>
  )
}

export function TestimonialsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })

  return (
    <section className="py-24 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="badge badge-gold mb-4 inline-flex">Reviews</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-cream-100">
            They said it,<br />
            <span className="gradient-text">not us</span>
          </h2>
        </motion.div>

        {/* Marquee-style scroll */}
        <div className="relative">
          <div className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-none">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.6 }}
                viewport={{ once: true }}
                className="flex-shrink-0 w-80 snap-start bg-[#150e07] border border-kaif-800/30 rounded-2xl p-6 hover:border-kaif-600/40 transition-colors"
              >
                <Quote className="w-8 h-8 text-kaif-700 mb-4" />
                <p className="text-cream-300 text-sm leading-relaxed">{t.text}</p>
                <div className="mt-5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-kaif-500 to-kaif-700 flex items-center justify-center">
                      <span className="text-xs font-bold text-[#0d0905]">{t.avatar}</span>
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-cream-100">{t.name}</div>
                      <div className="text-xs text-cream-500">{t.role}</div>
                    </div>
                  </div>
                  <StarRating count={t.rating} />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-4 w-20 bg-gradient-to-r from-[#0d0905] to-transparent pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-4 w-20 bg-gradient-to-l from-[#0d0905] to-transparent pointer-events-none" />
        </div>

        {/* Overall rating */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-8 border-t border-kaif-800/30 pt-10"
        >
          <div className="text-center">
            <div className="font-display text-6xl font-bold gradient-text">4.9</div>
            <StarRating count={5} />
            <div className="text-cream-400 text-sm mt-1">out of 5</div>
          </div>
          <div className="hidden sm:block w-px h-16 bg-kaif-800/40" />
          <div className="text-center sm:text-left">
            <div className="font-display text-3xl font-bold text-cream-100">50,000+</div>
            <div className="text-cream-400 text-sm">Happy customers</div>
          </div>
          <div className="hidden sm:block w-px h-16 bg-kaif-800/40" />
          <div className="text-center sm:text-left">
            <div className="font-display text-3xl font-bold text-cream-100">98%</div>
            <div className="text-cream-400 text-sm">Would reorder</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
