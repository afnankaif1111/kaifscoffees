// src/hooks/useOrderTracking.ts
'use client'

import { useEffect, useState, useRef } from 'react'
import { io, Socket } from 'socket.io-client'

interface TrackingState {
  status: string
  lat: number
  lng: number
  agentName: string
  isConnected: boolean
  isDelivered: boolean
}

export function useOrderTracking(orderId: string) {
  const [state, setState] = useState<TrackingState>({
    status: 'PENDING',
    lat: 19.0596,
    lng: 72.8295,
    agentName: 'Rahul Kumar',
    isConnected: false,
    isDelivered: false,
  })
  const socketRef = useRef<Socket | null>(null)

  useEffect(() => {
    if (!orderId) return

    const wsUrl = process.env.NEXT_PUBLIC_WS_URL ?? 'http://localhost:3001'
    const socket = io(wsUrl, {
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionAttempts: 5,
    })

    socketRef.current = socket

    socket.on('connect', () => {
      setState((prev) => ({ ...prev, isConnected: true }))
      socket.emit('track_order', orderId)
    })

    socket.on('disconnect', () => {
      setState((prev) => ({ ...prev, isConnected: false }))
    })

    socket.on('status_update', ({ status }: { orderId: string; status: string }) => {
      setState((prev) => ({ ...prev, status }))
    })

    socket.on('location_update', ({
      lat, lng, agentName,
    }: { orderId: string; lat: number; lng: number; agentName: string }) => {
      setState((prev) => ({ ...prev, lat, lng, agentName }))
    })

    socket.on('delivered', () => {
      setState((prev) => ({ ...prev, status: 'DELIVERED', isDelivered: true }))
    })

    return () => {
      socket.disconnect()
    }
  }, [orderId])

  return state
}
