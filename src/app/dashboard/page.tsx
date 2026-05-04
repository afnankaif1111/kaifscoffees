// src/app/dashboard/page.tsx
'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Package, Clock, CheckCircle2, XCircle, User, Settings, ShoppingBag, TrendingUp, ArrowRight, MapPin } from 'lucide-react'
import Link from 'next/link'
import { Footer } from '@/components/layout/Footer'

const ORDER_STATUS_STYLES: Record<string, { label: string; color: string; bg: string }> = {
  PENDING: { label: 'Pending', color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
  CONFIRMED: { label: 'Confirmed', color: 'text-blue-400', bg: 'bg-blue-400/10' },
  PREPARING: { label: 'Preparing', color: 'text-kaif-400', bg: 'bg-kaif-400/10' },
  PICKED_UP: { label: 'Picked Up', color: 'text-purple-400', bg: 'bg-purple-400/10' },
  ON_THE_WAY: { label: 'On the Way', color: 'text-indigo-400', bg: 'bg-indigo-400/10' },
  DELIVERED: { label: 'Delivered', color: 'text-green-400', bg: 'bg-green-400/10' },
  CANCELLED: { label: 'Cancelled', color: 'text-red-400', bg: 'bg-red-400/10' },
}

// Demo orders for display
const DEMO_ORDERS = [
  { id: 'ord_01', status: 'DELIVERED', total: 1097, createdAt: '2024-11-15T10:30:00Z', items: [{ name: "Kaif's Signature Espresso", quantity: 2 }, { name: 'Truffle Fries', quantity: 1 }] },
  { id: 'ord_02', status: 'DELIVERED', total: 848, createdAt: '2024-11-12T14:15:00Z', items: [{ name: 'Kaif Smash Burger', quantity: 1 }, { name: 'Cold Brew Noir', quantity: 1 }] },
  { id: 'ord_03', status: 'ON_THE_WAY', total: 1198, createdAt: '2024-11-16T19:45:00Z', items: [{ name: 'Nashville Chicken Burger', quantity: 2 }, { name: 'Oat Milk Latte', quantity: 1 }] },
]

const STATS = [
  { label: 'Total Orders', value: '12', icon: ShoppingBag, color: 'text-kaif-400' },
  { label: 'Avg Order Value', value: '₹892', icon: TrendingUp, color: 'text-green-400' },
  { label: 'Active Orders', value: '1', icon: Clock, color: 'text-yellow-400' },
  { label: 'Saved Addresses', value: '2', icon: MapPin, color: 'text-blue-400' },
]

export default function DashboardPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'profile'>('overview')

  useEffect(() => {
    if (status === 'unauthenticated') router.push('/login')
  }, [status, router])

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 loader-ring" />
      </div>
    )
  }

  const userName = session?.user?.name ?? 'Coffee Lover'
  const userEmail = session?.user?.email ?? ''
  const userInitials = userName.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase()

  return (
    <>
      <div className="min-h-screen pt-24 pb-24 px-4 max-w-6xl mx-auto">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-kaif-400 to-kaif-700 flex items-center justify-center">
              <span className="font-display font-bold text-[#0d0905] text-xl">{userInitials}</span>
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold text-cream-100">
                Hey, {userName.split(' ')[0]}! 👋
              </h1>
              <p className="text-cream-400 text-sm">{userEmail}</p>
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 border-b border-kaif-800/30 pb-1">
          {(['overview', 'orders', 'profile'] as const).map((tab) => (
            <motion.button
              key={tab}
              onClick={() => setActiveTab(tab)}
              whileHover={{ scale: 1.02 }}
              className={`px-5 py-2.5 rounded-t-xl text-sm font-medium capitalize transition-colors relative ${
                activeTab === tab ? 'text-kaif-400' : 'text-cream-500 hover:text-cream-300'
              }`}
            >
              {tab}
              {activeTab === tab && (
                <motion.div
                  layoutId="tab-indicator"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-kaif-400 rounded-full"
                />
              )}
            </motion.button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {STATS.map((stat, i) => {
                const Icon = stat.icon
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="bg-[#150e07] border border-kaif-800/30 rounded-2xl p-5"
                  >
                    <div className={`w-9 h-9 rounded-xl bg-[#1a1008] flex items-center justify-center mb-3 ${stat.color}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="font-display text-2xl font-bold text-cream-100">{stat.value}</div>
                    <div className="text-cream-500 text-xs mt-0.5">{stat.label}</div>
                  </motion.div>
                )
              })}
            </div>

            {/* Active order */}
            {DEMO_ORDERS.find((o) => o.status === 'ON_THE_WAY') && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-[#150e07] border border-kaif-500/30 rounded-2xl p-5"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-kaif-400 animate-pulse" />
                    <span className="font-semibold text-cream-100 text-sm">Active Order</span>
                  </div>
                  <span className="badge badge-gold">On the Way</span>
                </div>
                <p className="text-cream-400 text-sm">Your order is on its way! Estimated arrival in ~15 min</p>
                <Link href={`/tracking/ord_03`}>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    className="mt-3 flex items-center gap-2 text-kaif-400 text-sm font-medium hover:text-kaif-300 transition-colors"
                  >
                    Track Order <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </Link>
              </motion.div>
            )}

            {/* Recent orders preview */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display text-lg font-semibold text-cream-100">Recent Orders</h2>
                <button onClick={() => setActiveTab('orders')} className="text-kaif-400 text-sm hover:text-kaif-300 transition-colors">
                  See all
                </button>
              </div>
              <div className="space-y-3">
                {DEMO_ORDERS.slice(0, 2).map((order, i) => {
                  const style = ORDER_STATUS_STYLES[order.status]
                  return (
                    <motion.div
                      key={order.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="flex items-center justify-between bg-[#150e07] border border-kaif-800/30 rounded-xl p-4 hover:border-kaif-600/30 transition-colors"
                    >
                      <div>
                        <p className="text-cream-100 text-sm font-medium">
                          {order.items.map((it) => `${it.name}${it.quantity > 1 ? ` ×${it.quantity}` : ''}`).join(', ')}
                        </p>
                        <p className="text-cream-500 text-xs mt-0.5">
                          {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                          {' · '}₹{order.total}
                        </p>
                      </div>
                      <span className={`text-xs font-medium px-2.5 py-1 rounded-lg ${style.color} ${style.bg}`}>
                        {style.label}
                      </span>
                    </motion.div>
                  )
                })}
              </div>
            </div>
          </motion.div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
            {DEMO_ORDERS.map((order, i) => {
              const style = ORDER_STATUS_STYLES[order.status]
              return (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="bg-[#150e07] border border-kaif-800/30 rounded-2xl p-5 hover:border-kaif-600/30 transition-colors"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-cream-400 text-xs font-mono">#{order.id.toUpperCase()}</span>
                        <span className={`text-xs font-medium px-2.5 py-1 rounded-lg ${style.color} ${style.bg}`}>
                          {style.label}
                        </span>
                      </div>
                      <p className="text-cream-100 text-sm leading-relaxed">
                        {order.items.map((it) => `${it.name}${it.quantity > 1 ? ` ×${it.quantity}` : ''}`).join(', ')}
                      </p>
                      <p className="text-cream-500 text-xs mt-1">
                        {new Date(order.createdAt).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}
                      </p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className="font-display font-bold text-kaif-400 text-lg">₹{order.total}</div>
                      <div className="flex gap-2 mt-2 justify-end">
                        {order.status === 'ON_THE_WAY' && (
                          <Link href={`/tracking/${order.id}`}>
                            <button className="text-xs px-3 py-1.5 rounded-lg bg-kaif-500/20 border border-kaif-500/30 text-kaif-400 hover:bg-kaif-500/30 transition-colors">
                              Track
                            </button>
                          </Link>
                        )}
                        {order.status === 'DELIVERED' && (
                          <button className="text-xs px-3 py-1.5 rounded-lg bg-green-500/10 border border-green-500/20 text-green-400 hover:bg-green-500/20 transition-colors">
                            Reorder
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        )}

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-lg space-y-4">
            <div className="bg-[#150e07] border border-kaif-800/30 rounded-2xl p-6 space-y-4">
              <h2 className="font-display font-semibold text-cream-100 mb-4">Personal Information</h2>
              <div>
                <label className="block text-xs text-cream-400 mb-1.5">Full Name</label>
                <input defaultValue={userName} className="input-field w-full px-4 py-3 rounded-xl text-sm" />
              </div>
              <div>
                <label className="block text-xs text-cream-400 mb-1.5">Email</label>
                <input defaultValue={userEmail} disabled className="input-field w-full px-4 py-3 rounded-xl text-sm opacity-60 cursor-not-allowed" />
              </div>
              <div>
                <label className="block text-xs text-cream-400 mb-1.5">Phone</label>
                <input placeholder="+91 98765 43210" className="input-field w-full px-4 py-3 rounded-xl text-sm" />
              </div>
              <motion.button whileHover={{ scale: 1.02 }} className="btn-primary px-6 py-3 rounded-xl text-sm">
                Save Changes
              </motion.button>
            </div>
          </motion.div>
        )}
      </div>
      <Footer />
    </>
  )
}
