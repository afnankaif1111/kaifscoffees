// src/app/tracking/[orderId]/page.tsx
'use client'

import { useMemo } from 'react'
import { useParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { CheckCircle2, Clock, Phone, Star, Package, ChefHat, Bike, Home } from 'lucide-react'
import Link from 'next/link'
import { useOrderTracking } from '@/hooks/useOrderTracking'

const ORDER_STAGES = [
  { id: 'CONFIRMED', label: 'Order Confirmed', icon: CheckCircle2, desc: 'Your order has been received', color: 'text-green-400' },
  { id: 'PREPARING', label: 'Preparing', icon: ChefHat, desc: 'Our chefs are crafting your order', color: 'text-kaif-400' },
  { id: 'PICKED_UP', label: 'Picked Up', icon: Package, desc: 'Delivery partner has your order', color: 'text-blue-400' },
  { id: 'ON_THE_WAY', label: 'On the Way', icon: Bike, desc: 'Your order is almost there!', color: 'text-purple-400' },
  { id: 'DELIVERED', label: 'Delivered', icon: Home, desc: 'Enjoy your meal! 🎉', color: 'text-green-400' },
]

const STAGE_SEQUENCE = ['CONFIRMED', 'PREPARING', 'PICKED_UP', 'ON_THE_WAY', 'DELIVERED'] as const

const ETA_BY_STAGE: Record<string, number> = {
  PENDING: 35,
  CONFIRMED: 30,
  PREPARING: 22,
  PICKED_UP: 14,
  ON_THE_WAY: 8,
  DELIVERED: 0,
}

function MapPlaceholder({ agentPosition, stageIndex }: { agentPosition: { lat: number; lng: number }; stageIndex: number }) {
  // SVG-based map simulation (shows when Mapbox token not configured)
  return (
    <div className="relative w-full h-64 md:h-80 bg-[#1a1008] rounded-2xl overflow-hidden border border-kaif-800/30">
      {/* Dark map background */}
      <svg width="100%" height="100%" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
        {/* Roads */}
        <rect width="400" height="300" fill="#1a1008" />
        <line x1="0" y1="150" x2="400" y2="150" stroke="#2a1a0a" strokeWidth="8" />
        <line x1="200" y1="0" x2="200" y2="300" stroke="#2a1a0a" strokeWidth="6" />
        <line x1="0" y1="80" x2="400" y2="80" stroke="#2a1a0a" strokeWidth="4" />
        <line x1="0" y1="220" x2="400" y2="220" stroke="#2a1a0a" strokeWidth="4" />
        <line x1="100" y1="0" x2="100" y2="300" stroke="#2a1a0a" strokeWidth="3" />
        <line x1="300" y1="0" x2="300" y2="300" stroke="#2a1a0a" strokeWidth="3" />
        {/* Diagonal road */}
        <line x1="0" y1="0" x2="400" y2="300" stroke="#251508" strokeWidth="5" />

        {/* Blocks */}
        {[
          [20, 20, 60, 40], [120, 20, 60, 40], [220, 20, 60, 40], [320, 20, 60, 40],
          [20, 100, 60, 30], [120, 100, 60, 30], [220, 100, 60, 30], [320, 100, 60, 30],
          [20, 170, 60, 30], [120, 170, 60, 30], [220, 170, 60, 30], [320, 170, 60, 30],
          [20, 240, 60, 40], [120, 240, 60, 40], [220, 240, 60, 40], [320, 240, 60, 40],
        ].map(([x, y, w, h], i) => (
          <rect key={i} x={x} y={y} width={w} height={h} fill="#211208" rx="3" />
        ))}

        {/* Delivery path */}
        <polyline
          points="80,250 120,220 160,190 200,160 240,130 290,100 330,70"
          fill="none"
          stroke="rgba(212,132,42,0.3)"
          strokeWidth="3"
          strokeDasharray="6 4"
        />

        {/* Restaurant (start) marker */}
        <circle cx="80" cy="250" r="10" fill="#d4842a" opacity="0.3" />
        <circle cx="80" cy="250" r="6" fill="#d4842a" />
        <text x="95" y="255" fill="#d4842a" fontSize="9" fontFamily="monospace">Kaif&apos;s</text>

        {/* Destination marker */}
        <circle cx="330" cy="70" r="10" fill="rgba(74,222,128,0.3)" />
        <circle cx="330" cy="70" r="6" fill="#4ade80" />
        <text x="340" y="75" fill="#4ade80" fontSize="9" fontFamily="monospace">You</text>

        {/* Animated agent position */}
        {stageIndex >= 2 && (
          <>
            {/* Path progress */}
            <polyline
              points={`80,250 ${80 + ((stageIndex - 1) / 3) * 250},${250 - ((stageIndex - 1) / 3) * 180}`}
              fill="none"
              stroke="#d4842a"
              strokeWidth="3"
            />
            {/* Agent dot */}
            <circle
              cx={80 + ((stageIndex - 1) / 3) * 250}
              cy={250 - ((stageIndex - 1) / 3) * 180}
              r="10"
              fill="rgba(212,132,42,0.3)"
            />
            <circle
              cx={80 + ((stageIndex - 1) / 3) * 250}
              cy={250 - ((stageIndex - 1) / 3) * 180}
              r="6"
              fill="#d4842a"
            />
            <text
              x={90 + ((stageIndex - 1) / 3) * 250}
              y={255 - ((stageIndex - 1) / 3) * 180}
              fill="#f5e6c8"
              fontSize="8"
              fontFamily="monospace"
            >
              🏍️
            </text>
          </>
        )}
      </svg>

      {/* Map overlay label */}
      <div className="absolute top-3 left-3">
        <span className="badge badge-gold text-xs">Live Tracking</span>
      </div>
      {stageIndex < 2 && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="glass rounded-xl px-4 py-3 text-center">
            <p className="text-cream-400 text-xs">Map will activate when order is picked up</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default function TrackingPage() {
  const { orderId } = useParams<{ orderId: string }>()
  const tracking = useOrderTracking(orderId ?? '')
  const stageIndex = useMemo(() => {
    const nextIndex = STAGE_SEQUENCE.indexOf(tracking.status as typeof STAGE_SEQUENCE[number])
    return nextIndex >= 0 ? nextIndex : 0
  }, [tracking.status])
  const eta = ETA_BY_STAGE[tracking.status] ?? 35
  const isDelivered = tracking.isDelivered || tracking.status === 'DELIVERED'
  const initials = tracking.agentName
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <div className="min-h-screen pt-24 pb-24 px-4 max-w-3xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        {/* Header */}
        <div className="mb-6">
          <span className="badge badge-gold mb-3 inline-flex">Order #{orderId?.slice(0, 8).toUpperCase()}</span>
          <h1 className="font-display text-3xl font-bold text-cream-100">
            {isDelivered ? '🎉 Delivered!' : 'Tracking your order'}
          </h1>
          {!isDelivered && (
            <div className="flex items-center gap-2 mt-2 text-cream-400">
              <Clock className="w-4 h-4 text-kaif-400" />
              <span className="text-sm">
                Estimated arrival in <span className="text-kaif-400 font-semibold">{eta} minutes</span>
              </span>
            </div>
          )}
          <div className="mt-2 text-xs text-cream-500">
            {tracking.isConnected ? 'Connected to live updates' : 'Connecting to live updates...'}
          </div>
        </div>

        {/* Map */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <MapPlaceholder agentPosition={{ lat: tracking.lat, lng: tracking.lng }} stageIndex={stageIndex} />
        </motion.div>

        {/* Delivery Agent Card */}
        {stageIndex >= 2 && !isDelivered && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 bg-[#150e07] border border-kaif-800/30 rounded-2xl p-4 flex items-center gap-4"
          >
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-kaif-500 to-kaif-700 flex items-center justify-center flex-shrink-0">
              <span className="font-bold text-[#0d0905]">{initials || 'RK'}</span>
            </div>
            <div className="flex-1">
              <p className="font-semibold text-cream-100">{tracking.agentName}</p>
              <div className="flex items-center gap-1 mt-0.5">
                <Star className="w-3 h-3 fill-kaif-400 text-kaif-400" />
                <span className="text-xs text-cream-400">4.8 · Delivery Partner</span>
              </div>
            </div>
            <a
              href="tel:+919876543210"
              className="flex items-center gap-2 glass px-4 py-2.5 rounded-xl text-sm text-cream-200 hover:text-cream-100 transition-colors border border-kaif-800/30"
            >
              <Phone className="w-4 h-4 text-kaif-400" />
              Call
            </a>
          </motion.div>
        )}

        {/* Stage Timeline */}
        <div className="bg-[#150e07] border border-kaif-800/30 rounded-2xl p-6">
          <h2 className="font-display text-base font-semibold text-cream-100 mb-5">Order Status</h2>

          <div className="relative">
            {/* Progress line */}
            <div className="absolute left-5 top-0 bottom-0 w-px bg-kaif-800/30" />
            <div
              className="absolute left-5 top-0 w-px bg-kaif-500 transition-all duration-1000"
              style={{ height: `${(stageIndex / (ORDER_STAGES.length - 1)) * 100}%` }}
            />

            <div className="space-y-6">
              {ORDER_STAGES.map((stage, i) => {
                const isActive = i === stageIndex
                const isDone = i < stageIndex
                const Icon = stage.icon

                return (
                  <motion.div
                    key={stage.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-4 pl-1"
                  >
                    <div className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-500 ${
                      isDone
                        ? 'bg-kaif-600 border-2 border-kaif-400'
                        : isActive
                        ? 'bg-kaif-900 border-2 border-kaif-400 shadow-glow'
                        : 'bg-[#150e07] border-2 border-kaif-800/40'
                    }`}>
                      {isDone ? (
                        <CheckCircle2 className="w-4 h-4 text-kaif-300" />
                      ) : (
                        <Icon className={`w-4 h-4 ${isActive ? 'text-kaif-400' : 'text-cream-600'}`} />
                      )}
                      {isActive && (
                        <motion.div
                          animate={{ scale: [1, 1.6, 1], opacity: [0.5, 0, 0.5] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="absolute inset-0 rounded-full border border-kaif-400"
                        />
                      )}
                    </div>

                    <div className="pt-0.5">
                      <p className={`font-semibold text-sm ${
                        isActive ? 'text-cream-100' : isDone ? 'text-cream-300' : 'text-cream-600'
                      }`}>
                        {stage.label}
                        {isActive && <span className="ml-2 badge badge-gold text-xs">Now</span>}
                      </p>
                      {(isActive || isDone) && (
                        <p className="text-xs text-cream-500 mt-0.5">{stage.desc}</p>
                      )}
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Post-delivery actions */}
        {isDelivered && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-6 bg-[#150e07] border border-green-700/30 rounded-2xl p-6 text-center"
          >
            <div className="text-4xl mb-3">🎉</div>
            <h3 className="font-display text-xl font-bold text-cream-100">Enjoy your order!</h3>
            <p className="text-cream-400 text-sm mt-1">We hope it&apos;s absolutely delicious.</p>

            <div className="mt-5 flex gap-3 justify-center">
              <Link href="/menu">
                <motion.button whileHover={{ scale: 1.04 }} className="btn-primary px-6 py-3 rounded-xl text-sm">
                  Order Again
                </motion.button>
              </Link>
              <Link href="/dashboard">
                <motion.button whileHover={{ scale: 1.04 }} className="btn-outline px-6 py-3 rounded-xl text-sm">
                  Rate Order
                </motion.button>
              </Link>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  )
}
