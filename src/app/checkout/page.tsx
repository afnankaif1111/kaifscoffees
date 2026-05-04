// src/app/checkout/page.tsx
'use client'

import { useState } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { MapPin, CreditCard, Smartphone, Wallet, ArrowRight, CheckCircle2, Loader2, ArrowLeft } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'
import { useSession } from 'next-auth/react'
import Link from 'next/link'
import toast from 'react-hot-toast'

const PAYMENT_METHODS = [
  { id: 'razorpay', label: 'Razorpay', icon: '⚡', desc: 'UPI, Cards, Wallets & more', recommended: true },
  { id: 'cod', label: 'Cash on Delivery', icon: '💵', desc: 'Pay when order arrives', recommended: false },
]

declare global {
  interface Window { Razorpay: any }
}

export default function CheckoutPage() {
  const router = useRouter()
  const { data: session } = useSession()
  const { items, getSubtotal, clearCart } = useCartStore()

  const [paymentMethod, setPaymentMethod] = useState('razorpay')
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    name: session?.user?.name ?? '',
    email: session?.user?.email ?? '',
    phone: '',
    address: '',
    landmark: '',
    city: 'Mumbai',
    pincode: '',
  })

  const subtotal = getSubtotal()
  const deliveryFee = subtotal >= 499 ? 0 : 49
  const total = subtotal + deliveryFee

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const validateForm = () => {
    if (!form.name.trim()) { toast.error('Please enter your name'); return false }
    if (!form.phone.trim() || form.phone.length < 10) { toast.error('Please enter a valid phone number'); return false }
    if (!form.address.trim()) { toast.error('Please enter your delivery address'); return false }
    if (!form.pincode.trim() || form.pincode.length !== 6) { toast.error('Please enter a valid 6-digit pincode'); return false }
    return true
  }

  const loadRazorpay = () => {
    return new Promise<boolean>((resolve) => {
      if (window.Razorpay) { resolve(true); return }
      const script = document.createElement('script')
      script.src = 'https://checkout.razorpay.com/v1/checkout.js'
      script.onload = () => resolve(true)
      script.onerror = () => resolve(false)
      document.head.appendChild(script)
    })
  }

  const handlePlaceOrder = async () => {
    if (!validateForm()) return
    if (items.length === 0) { toast.error('Your cart is empty'); return }

    setLoading(true)

    try {
      if (paymentMethod === 'razorpay') {
        const loaded = await loadRazorpay()
        if (!loaded) { toast.error('Failed to load payment gateway'); setLoading(false); return }

        // Create order on backend
        const res = await fetch('/api/orders/create', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: form.name,
            email: form.email,
            phone: form.phone,
            items: items.map((i) => ({ productId: i.id, quantity: i.quantity, price: i.price })),
            deliveryAddress: `${form.address}, ${form.landmark}, ${form.city} - ${form.pincode}`,
            total,
            subtotal,
            deliveryFee,
            paymentMethod: 'razorpay',
          }),
        })

        if (!res.ok) throw new Error('Failed to create order')
        const { orderId, razorpayOrderId } = await res.json()

        const options = {
          key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
          amount: total * 100,
          currency: 'INR',
          name: "Kaif's Coffees",
          description: `Order #${orderId}`,
          order_id: razorpayOrderId,
          handler: async (response: any) => {
            // Verify payment
            const verifyRes = await fetch('/api/orders/verify-payment', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                orderId,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_order_id: response.razorpay_order_id,
                razorpay_signature: response.razorpay_signature,
              }),
            })
            if (verifyRes.ok) {
              clearCart()
              toast.success('Order placed successfully! 🎉')
              router.push(`/tracking/${orderId}`)
            } else {
              toast.error('Payment verification failed')
            }
          },
          prefill: { name: form.name, email: form.email, contact: form.phone },
          theme: { color: '#d4842a', background_color: '#0d0905' },
          modal: { ondismiss: () => setLoading(false) },
        }

        const rzp = new window.Razorpay(options)
        rzp.open()
      } else {
        // COD
        const res = await fetch('/api/orders/create', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: form.name,
            email: form.email,
            phone: form.phone,
            items: items.map((i) => ({ productId: i.id, quantity: i.quantity, price: i.price })),
            deliveryAddress: `${form.address}, ${form.landmark}, ${form.city} - ${form.pincode}`,
            total, subtotal, deliveryFee, paymentMethod: 'cod',
          }),
        })
        if (!res.ok) throw new Error('Failed to place order')
        const { orderId } = await res.json()
        clearCart()
        toast.success('Order placed! Cash on delivery 💵')
        router.push(`/tracking/${orderId}`)
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Something went wrong. Please try again.'
      toast.error(message)
    } finally {
      setLoading(false)
    }
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <p className="text-cream-400">Your cart is empty.</p>
        <Link href="/menu" className="text-kaif-400 mt-3 hover:underline">Go to menu</Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-24 pb-24 px-4 max-w-5xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <Link href="/cart" className="flex items-center gap-2 text-cream-400 hover:text-cream-100 transition-colors mb-5 group w-fit">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm">Back to Cart</span>
        </Link>
        <h1 className="font-display text-3xl md:text-4xl font-bold text-cream-100">
          Checkout
        </h1>
      </motion.div>

      <div className="grid lg:grid-cols-[1fr_360px] gap-8">
        {/* Left */}
        <div className="space-y-6">
          {/* Delivery Address */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-[#150e07] border border-kaif-800/30 rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 mb-5">
              <MapPin className="w-5 h-5 text-kaif-400" />
              <h2 className="font-display text-lg font-semibold text-cream-100">Delivery Address</h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-cream-400 mb-1.5 font-medium">Full Name *</label>
                <input name="name" value={form.name} onChange={handleChange} placeholder="Your name" className="input-field w-full px-4 py-3 rounded-xl text-sm" />
              </div>
              <div>
                <label className="block text-xs text-cream-400 mb-1.5 font-medium">Phone *</label>
                <input name="phone" value={form.phone} onChange={handleChange} placeholder="+91 98765 43210" type="tel" className="input-field w-full px-4 py-3 rounded-xl text-sm" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs text-cream-400 mb-1.5 font-medium">Email</label>
                <input name="email" value={form.email} onChange={handleChange} placeholder="your@email.com" type="email" className="input-field w-full px-4 py-3 rounded-xl text-sm" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs text-cream-400 mb-1.5 font-medium">Address *</label>
                <textarea name="address" value={form.address} onChange={handleChange as any} placeholder="House/Flat No., Street, Area" rows={2} className="input-field w-full px-4 py-3 rounded-xl text-sm resize-none" />
              </div>
              <div>
                <label className="block text-xs text-cream-400 mb-1.5 font-medium">Landmark</label>
                <input name="landmark" value={form.landmark} onChange={handleChange} placeholder="Near..." className="input-field w-full px-4 py-3 rounded-xl text-sm" />
              </div>
              <div>
                <label className="block text-xs text-cream-400 mb-1.5 font-medium">City</label>
                <input name="city" value={form.city} onChange={handleChange} className="input-field w-full px-4 py-3 rounded-xl text-sm" />
              </div>
              <div>
                <label className="block text-xs text-cream-400 mb-1.5 font-medium">Pincode *</label>
                <input name="pincode" value={form.pincode} onChange={handleChange} placeholder="400001" maxLength={6} className="input-field w-full px-4 py-3 rounded-xl text-sm" />
              </div>
            </div>
          </motion.div>

          {/* Payment Method */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-[#150e07] border border-kaif-800/30 rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 mb-5">
              <CreditCard className="w-5 h-5 text-kaif-400" />
              <h2 className="font-display text-lg font-semibold text-cream-100">Payment Method</h2>
            </div>

            <div className="space-y-3">
              {PAYMENT_METHODS.map((method) => (
                <motion.label
                  key={method.id}
                  whileHover={{ scale: 1.01 }}
                  className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all ${
                    paymentMethod === method.id
                      ? 'border-kaif-500/60 bg-kaif-900/20'
                      : 'border-kaif-800/30 hover:border-kaif-700/40'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={method.id}
                    checked={paymentMethod === method.id}
                    onChange={() => setPaymentMethod(method.id)}
                    className="accent-kaif-400"
                  />
                  <span className="text-2xl">{method.icon}</span>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-cream-100 text-sm">{method.label}</span>
                      {method.recommended && (
                        <span className="badge badge-gold text-xs">Recommended</span>
                      )}
                    </div>
                    <span className="text-cream-500 text-xs">{method.desc}</span>
                  </div>
                </motion.label>
              ))}
            </div>

            {paymentMethod === 'razorpay' && (
              <div className="mt-4 flex items-center gap-3 p-3 rounded-xl bg-kaif-900/20 border border-kaif-800/20">
                <span className="text-xs text-cream-400">Accepts:</span>
                <div className="flex gap-2">
                  {['UPI', 'Visa', 'MasterCard', 'RuPay', 'Wallets'].map((p) => (
                    <span key={p} className="text-xs px-2 py-0.5 rounded-md bg-[#1a1008] border border-kaif-800/30 text-cream-400">{p}</span>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>

        {/* Order Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="h-fit sticky top-24"
        >
          <div className="bg-[#150e07] border border-kaif-800/30 rounded-2xl p-6">
            <h2 className="font-display text-lg font-bold text-cream-100 mb-5">Order Summary</h2>

            <div className="space-y-3 max-h-48 overflow-y-auto scrollbar-none">
              {items.map((item) => (
                <div key={item.id} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0 relative">
                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-cream-200 text-xs font-medium truncate">{item.name}</p>
                    <p className="text-cream-500 text-xs">×{item.quantity}</p>
                  </div>
                  <span className="text-cream-200 text-sm font-medium">₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-kaif-800/30 mt-4 pt-4 space-y-2 text-sm">
              <div className="flex justify-between text-cream-400">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-cream-400">
                <span>Delivery</span>
                {deliveryFee === 0 ? <span className="text-green-400">FREE</span> : <span>₹{deliveryFee}</span>}
              </div>
              <div className="flex justify-between font-bold text-cream-100 text-base pt-2 border-t border-kaif-800/30">
                <span>Total</span>
                <span className="text-kaif-400 font-display text-xl">₹{total}</span>
              </div>
            </div>

            <motion.button
              onClick={handlePlaceOrder}
              disabled={loading}
              whileHover={{ scale: loading ? 1 : 1.02 }}
              whileTap={{ scale: loading ? 1 : 0.97 }}
              className="btn-primary w-full py-4 rounded-2xl text-base mt-6 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? (
                <><Loader2 className="w-5 h-5 animate-spin" /> Processing...</>
              ) : (
                <>Place Order · ₹{total} <ArrowRight className="w-4 h-4" /></>
              )}
            </motion.button>

            <p className="text-center text-xs text-cream-600 mt-3">
              🔒 Secured by Razorpay · SSL Encrypted
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
