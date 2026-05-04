// src/components/sections/StorySection.tsx
'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'

const milestones = [
  { year: '2019', title: 'The First Pour', desc: 'Started in a tiny 200 sq ft space in Bandra with just 3 coffee recipes and a dream.' },
  { year: '2021', title: 'The Burger Drop', desc: 'Added our now-legendary Kaif Smash Burger. The line stretched around the block.' },
  { year: '2023', title: 'Going Digital', desc: 'Launched delivery. 50,000 orders in the first 3 months. We never looked back.' },
  { year: '2024', title: 'Award-Winning', desc: "Named Mumbai's Best Coffee Experience by Food & Travel Magazine two years running." },
]

export function StorySection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [60, -60])
  const titleRef = useRef<HTMLDivElement>(null)
  const inView = useInView(titleRef, { once: true })

  return (
    <section ref={containerRef} className="py-32 px-4 overflow-hidden relative">
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 60% 80% at 80% 50%, rgba(212,132,42,0.06) 0%, transparent 70%)' }} />

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        {/* Left: Image with parallax */}
        <motion.div style={{ y }} className="relative hidden md:block">
          <div className="relative rounded-3xl overflow-hidden aspect-[3/4]">
            <Image
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80"
              alt="Kaif's story"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d0905]/60 to-transparent" />
          </div>

          {/* Floating badge */}
          <motion.div
            initial={{ scale: 0, rotate: -10 }}
            whileInView={{ scale: 1, rotate: -6 }}
            transition={{ delay: 0.4, type: 'spring', stiffness: 200 }}
            viewport={{ once: true }}
            className="absolute -bottom-6 -right-6 glass rounded-2xl px-5 py-4 border border-kaif-500/30"
          >
            <div className="font-display text-3xl font-bold text-kaif-400">5+</div>
            <div className="text-xs text-cream-300 mt-0.5">Years of craft</div>
          </motion.div>
        </motion.div>

        {/* Right: Content */}
        <div>
          <motion.div
            ref={titleRef}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <span className="badge badge-gold mb-6 inline-flex">Our Story</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-cream-100 leading-tight">
              Brewed with love,<br />
              <span className="gradient-text">served with soul</span>
            </h2>
            <p className="text-cream-300 mt-6 leading-relaxed">
              Kaif&apos;s Coffees was born from a simple obsession: what if every cup of coffee 
              and every bite of food was treated like a work of art? Not just good — 
              unforgettable.
            </p>
          </motion.div>

          {/* Milestones */}
          <div className="mt-10 space-y-6">
            {milestones.map((m, i) => (
              <motion.div
                key={m.year}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="flex gap-4 group"
              >
                <div className="flex-shrink-0 w-14 h-14 glass rounded-xl flex items-center justify-center border border-kaif-700/30 group-hover:border-kaif-500/50 transition-colors">
                  <span className="font-display text-sm font-bold text-kaif-400">{m.year}</span>
                </div>
                <div>
                  <h4 className="font-display font-semibold text-cream-100">{m.title}</h4>
                  <p className="text-cream-400 text-sm mt-0.5 leading-relaxed">{m.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
