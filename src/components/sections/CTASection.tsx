// src/components/sections/CTASection.tsx
'use client'

import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight, Zap } from 'lucide-react'

export function CTASection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })

  return (
    <section className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-3xl overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #2a1510 0%, #1a0d05 50%, #0d0905 100%)',
            border: '1px solid rgba(212,132,42,0.2)',
          }}
        >
          {/* Glow */}
          <div className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(212,132,42,0.15) 0%, transparent 70%)' }} />

          {/* Grid */}
          <div className="absolute inset-0 opacity-5" style={{
            backgroundImage: 'linear-gradient(rgba(212,132,42,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(212,132,42,0.5) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }} />

          <div className="relative z-10 text-center px-8 py-16 md:py-24">
            <motion.div
              initial={{ scale: 0 }}
              animate={inView ? { scale: 1 } : {}}
              transition={{ delay: 0.2, type: 'spring' }}
              className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-kaif-500/20 border border-kaif-500/30 mb-6 mx-auto"
            >
              <Zap className="w-8 h-8 text-kaif-400" />
            </motion.div>

            <h2 className="font-display text-4xl md:text-6xl font-bold text-cream-100 leading-tight">
              Ready to experience<br />
              <span className="gradient-text">premium?</span>
            </h2>
            <p className="mt-4 text-cream-300 max-w-md mx-auto">
              Your first order is waiting. Free delivery on orders above ₹499.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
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
              <Link href="/login">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  className="btn-outline px-8 py-4 rounded-2xl text-base"
                >
                  Create Account
                </motion.button>
              </Link>
            </div>

            <p className="mt-6 text-cream-500 text-xs">
              Use code <span className="text-kaif-400 font-mono font-bold">FIRST50</span> for ₹50 off your first order
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
