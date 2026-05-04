// src/components/sections/HeroSection.tsx
'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 600], [0, 120])
  const opacity = useTransform(scrollY, [0, 400], [1, 0])

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[#0d0905]">
        {/* Radial glow */}
        <div className="absolute inset-0 bg-gradient-radial from-kaif-900/40 via-transparent to-transparent" 
             style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 40%, rgba(212,132,42,0.12) 0%, transparent 70%)' }} />
        {/* Grid lines */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'linear-gradient(rgba(212,132,42,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(212,132,42,0.5) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }} />
      </div>

      {/* Parallax hero content */}
      <motion.div style={{ y, opacity }} className="relative z-10 text-center px-4 max-w-6xl mx-auto pt-20">
        {/* Headline */}
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: 120, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold leading-none tracking-tight"
          >
            <span className="block text-cream-100">Kaif&apos;s</span>
            <span className="block gradient-text glow-text">Coffees</span>
          </motion.h1>
        </div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.7 }}
          className="mt-6 text-lg md:text-xl text-cream-300 max-w-2xl mx-auto leading-relaxed"
        >
          Premium coffee meets gourmet comfort food. Handcrafted with obsession,
          delivered in minutes.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.7 }}
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Link href="/menu">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="btn-primary px-8 py-4 rounded-2xl text-base flex items-center gap-2 group"
            >
              Order Now
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </Link>
          <Link href="/menu">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="btn-outline px-8 py-4 rounded-2xl text-base"
            >
              Explore Menu
            </motion.button>
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3, duration: 0.7 }}
          className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto border-t border-kaif-800/30 pt-8"
        >
          {[
            { value: '4.9★', label: 'Rating' },
            { value: '20min', label: 'Avg Delivery' },
            { value: '50K+', label: 'Happy Orders' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display text-2xl font-semibold text-kaif-400">{stat.value}</div>
              <div className="text-xs text-cream-400 mt-1 tracking-wider uppercase">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

    </section>
  )
}
