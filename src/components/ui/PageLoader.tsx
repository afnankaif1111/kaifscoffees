// src/components/ui/PageLoader.tsx
'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export function PageLoader() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1800)
    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
          className="fixed inset-0 z-[999] flex flex-col items-center justify-center"
          style={{ background: '#0d0905' }}
        >
          {/* Animated rings */}
          <div className="relative flex items-center justify-center">
            <motion.div
              className="absolute w-24 h-24 rounded-full border border-kaif-400/20"
              animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.div
              className="absolute w-16 h-16 rounded-full border border-kaif-400/30"
              animate={{ scale: [1, 1.3, 1], opacity: [0.6, 0, 0.6] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
            />
            {/* Logo */}
            <motion.div
              className="w-12 h-12 rounded-full bg-gradient-to-br from-kaif-400 to-kaif-600 flex items-center justify-center"
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            >
              <span className="text-[#0d0905] font-display font-bold text-xl">K</span>
            </motion.div>
          </div>
          
          {/* Brand name */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-8 text-center"
          >
            <h1 className="font-display text-2xl gradient-text font-semibold">
              Kaif&apos;s Coffees
            </h1>
            <motion.p
              className="text-cream-400 text-sm mt-2 tracking-widest uppercase"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              Premium Coffee & Bites
            </motion.p>
          </motion.div>

          {/* Loading bar */}
          <motion.div className="mt-8 w-48 h-px bg-kaif-700/30 relative overflow-hidden">
            <motion.div
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-kaif-600 to-kaif-400"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 1.5, ease: 'easeInOut' }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
