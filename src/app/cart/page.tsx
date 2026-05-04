// src/app/cart/page.tsx
'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Minus, Plus, Trash2, Tag, ArrowRight, ShoppingBag, ArrowLeft } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'
import { Footer } from '@/components/layout/Footer'
import toast from 'react-hot-toast'

const VALID_COUPONS: Record<string, { discount: number; type: 'PERCENT' | 'FLAT'; minOrder: number }> = {
  'KAIF10': { discount: 10, type: 'PERCENT', minOrder: 0 },
  'FIRST50': { discount: 50, type: 'FLAT', minOrder: 299 },
  'COFFEE20': { discount: 20, type: 'PERCENT', minOrder: 499 },
}

export default function CartPage() {
  const router = useRouter()
  const { items, updateQuantity, removeItem, getSubtotal } = useCartStore()
  const [couponInput, setCouponInput] = useState('')
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null)
  const [couponError, setCouponError] = useState('')

  const subtotal = getSubtotal()
  const deliveryFee = subtotal >= 499 ? 0 : 49
  const coupon = appliedCoupon ? VALID_COUPONS[appliedCoupon] : null
  const discount = coupon
    ? coupon.type === 'PERCENT'
      ? Math.round(subtotal * (coupon.discount / 100))
      : coupon.discount
    : 0
  const total = subtotal + deliveryFee - discount

  const handleApplyCoupon = () => {
    const code = couponInput.trim().toUpperCase()
    if (!code) return
    const c = VALID_COUPONS[code]
    if (!c) { setCouponError('Invalid coupon code'); return }
    if (subtotal < c.minOrder) { setCouponError(`Minimum order ₹${c.minOrder} required`); return }
    setAppliedCoupon(code)
    setCouponError('')
    toast.success(`Coupon ${code} applied!`)
  }

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null)
    setCouponInput('')
    setCouponError('')
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-sm"
        >
          <div className="text-7xl mb-6">🛒</div>
          <h2 className="font-display text-2xl font-bold text-cream-100">Your cart is empty</h2>
          <p className="text-cream-400 mt-2 text-sm">Add some amazing items from our menu to get started!</p>
          <Link href="/menu">
            <motion.button whileHover={{ scale: 1.05 }} className="btn-primary mt-8 px-8 py-4 rounded-2xl text-base">
              Explore Menu
            </motion.button>
          </Link>
        </motion.div>
      </div>
    )
  }

  return (
    <>
      <div className="min-h-screen pt-24 pb-24 px-4 max-w-6xl mx-auto">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <button onClick={() => router.back()} className="flex items-center gap-2 text-cream-400 hover:text-cream-100 transition-colors mb-6 group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm">Continue Shopping</span>
          </button>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-cream-100">
            Your Cart <span className="gradient-text">({items.reduce((a, i) => a + i.quantity, 0)} items)</span>
          </h1>
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_380px] gap-8">
          {/* Cart Items */}
          <div className="space-y-4">
            <AnimatePresence>
              {items.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20, height: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.3 }}
                  className="flex gap-4 bg-[#150e07] border border-kaif-800/30 rounded-2xl p-4 group hover:border-kaif-600/30 transition-colors"
                >
                  {/* Image */}
                  <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden flex-shrink-0">
                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display font-semibold text-cream-100 leading-tight text-sm sm:text-base">{item.name}</h3>
                        <span className="badge badge-gold mt-1 inline-flex text-xs">{item.category}</span>
                      </div>
                      <span className="font-display font-bold text-kaif-400 text-lg flex-shrink-0">
                        ₹{item.price * item.quantity}
                      </span>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center gap-2 glass rounded-lg px-3 py-1.5">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="text-cream-400 hover:text-cream-100 transition-colors"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </motion.button>
                        <span className="font-semibold text-cream-100 text-sm w-5 text-center">{item.quantity}</span>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="text-cream-400 hover:text-cream-100 transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </motion.button>
                      </div>

                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => removeItem(item.id)}
                        className="text-red-500/50 hover:text-red-400 transition-colors p-2"
                      >
                        <Trash2 className="w-4 h-4" />
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="h-fit"
          >
            <div className="bg-[#150e07] border border-kaif-800/30 rounded-2xl p-6 sticky top-24">
              <h2 className="font-display text-lg font-bold text-cream-100 mb-6">Order Summary</h2>

              {/* Coupon */}
              <div className="mb-6">
                {!appliedCoupon ? (
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cream-500" />
                      <input
                        type="text"
                        placeholder="Coupon code"
                        value={couponInput}
                        onChange={(e) => { setCouponInput(e.target.value); setCouponError('') }}
                        onKeyDown={(e) => e.key === 'Enter' && handleApplyCoupon()}
                        className="input-field w-full pl-9 pr-3 py-2.5 rounded-xl text-sm"
                      />
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={handleApplyCoupon}
                      className="btn-outline px-4 py-2.5 rounded-xl text-sm flex-shrink-0"
                    >
                      Apply
                    </motion.button>
                  </div>
                ) : (
                  <div className="flex items-center justify-between p-3 rounded-xl bg-green-900/20 border border-green-700/30">
                    <div className="flex items-center gap-2">
                      <Tag className="w-4 h-4 text-green-400" />
                      <span className="text-green-400 text-sm font-mono font-bold">{appliedCoupon}</span>
                      <span className="text-green-400/70 text-xs">applied</span>
                    </div>
                    <button onClick={handleRemoveCoupon} className="text-cream-500 hover:text-cream-200 text-xs transition-colors">Remove</button>
                  </div>
                )}
                {couponError && <p className="text-red-400 text-xs mt-1.5">{couponError}</p>}
                {!appliedCoupon && (
                  <p className="text-cream-600 text-xs mt-1.5">Try: KAIF10, FIRST50, COFFEE20</p>
                )}
              </div>

              {/* Price breakdown */}
              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-cream-300">
                  <span>Subtotal ({items.reduce((a, i) => a + i.quantity, 0)} items)</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-cream-300">
                  <span>Delivery fee</span>
                  {deliveryFee === 0
                    ? <span className="text-green-400">FREE</span>
                    : <span>₹{deliveryFee}</span>
                  }
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-400">
                    <span>Discount</span>
                    <span>-₹{discount}</span>
                  </div>
                )}
                <div className="border-t border-kaif-800/30 pt-3 flex justify-between">
                  <span className="font-display font-bold text-cream-100 text-base">Total</span>
                  <span className="font-display font-bold text-kaif-400 text-xl">₹{total}</span>
                </div>
              </div>

              {subtotal < 499 && (
                <p className="text-xs text-kaif-500 mt-3">
                  Add ₹{499 - subtotal} more for free delivery
                </p>
              )}

              <Link href="/checkout">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="btn-primary w-full py-4 rounded-2xl text-base mt-5 flex items-center justify-center gap-2 group"
                >
                  Proceed to Checkout
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </Link>

              <div className="mt-4 flex items-center justify-center gap-4 text-cream-600 text-xs">
                <span>🔒 Secure checkout</span>
                <span>💳 Multiple payments</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      <Footer />
    </>
  )
}
