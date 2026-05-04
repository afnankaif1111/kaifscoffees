// server/socket.ts
// Standalone Socket.io server for real-time delivery tracking
// Run: npx tsx server/socket.ts

import { createServer } from 'http'
import { Server } from 'socket.io'

const httpServer = createServer()

const io = new Server(httpServer, {
  cors: {
    origin: process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000',
    methods: ['GET', 'POST'],
  },
})

interface OrderRoom {
  orderId: string
  status: string
  lat: number
  lng: number
  agentName: string
}

const activeOrders = new Map<string, OrderRoom>()

// Simulate delivery path between two coordinates
function interpolate(
  startLat: number,
  startLng: number,
  endLat: number,
  endLng: number,
  steps: number
): Array<{ lat: number; lng: number }> {
  const path = []
  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    // Add slight randomness for realistic movement
    const jitter = (Math.random() - 0.5) * 0.0003
    path.push({
      lat: startLat + (endLat - startLat) * t + jitter,
      lng: startLng + (endLng - startLng) * t + jitter,
    })
  }
  return path
}

const ORDER_STAGES = [
  { status: 'CONFIRMED',  duration: 3000  },
  { status: 'PREPARING',  duration: 8000  },
  { status: 'PICKED_UP',  duration: 4000  },
  { status: 'ON_THE_WAY', duration: 30000 },
  { status: 'DELIVERED',  duration: 0     },
]

// Simulate full delivery lifecycle for an order
async function simulateDelivery(orderId: string, room: OrderRoom) {
  const deliveryPath = interpolate(
    19.0596, 72.8295, // Restaurant (start)
    19.0701, 72.8376, // Customer (end)
    20 // steps
  )

  let pathIndex = 0

  for (const stage of ORDER_STAGES) {
    room.status = stage.status
    io.to(orderId).emit('status_update', { orderId, status: stage.status })
    console.log(`[${orderId}] → ${stage.status}`)

    if (stage.status === 'ON_THE_WAY') {
      // Move agent along path
      const moveInterval = setInterval(() => {
        if (pathIndex >= deliveryPath.length - 1) {
          clearInterval(moveInterval)
          return
        }
        pathIndex++
        const pos = deliveryPath[pathIndex]
        room.lat = pos.lat
        room.lng = pos.lng
        io.to(orderId).emit('location_update', {
          orderId,
          lat: pos.lat,
          lng: pos.lng,
          agentName: room.agentName,
        })
      }, stage.duration / deliveryPath.length)

      await new Promise((r) => setTimeout(r, stage.duration))
      clearInterval(moveInterval)
    } else if (stage.duration > 0) {
      await new Promise((r) => setTimeout(r, stage.duration))
    }
  }

  io.to(orderId).emit('delivered', { orderId })
  activeOrders.delete(orderId)
}

io.on('connection', (socket) => {
  console.log(`[socket] Client connected: ${socket.id}`)

  // Client subscribes to order updates
  socket.on('track_order', (orderId: string) => {
    socket.join(orderId)
    console.log(`[socket] ${socket.id} tracking order ${orderId}`)

    // Send current state if order is already being simulated
    const existing = activeOrders.get(orderId)
    if (existing) {
      socket.emit('status_update', { orderId, status: existing.status })
      socket.emit('location_update', {
        orderId,
        lat: existing.lat,
        lng: existing.lng,
        agentName: existing.agentName,
      })
    } else {
      // Start simulation for this order
      const room: OrderRoom = {
        orderId,
        status: 'PENDING',
        lat: 19.0596,
        lng: 72.8295,
        agentName: 'Rahul Kumar',
      }
      activeOrders.set(orderId, room)
      simulateDelivery(orderId, room)
    }
  })

  socket.on('disconnect', () => {
    console.log(`[socket] Client disconnected: ${socket.id}`)
  })
})

const PORT = process.env.SOCKET_PORT ?? 3001
httpServer.listen(PORT, () => {
  console.log(`✅ Socket.io server running on port ${PORT}`)
})
