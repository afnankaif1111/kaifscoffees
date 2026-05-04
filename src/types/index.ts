// src/types/index.ts

export type Category = 'COFFEE' | 'BURGER' | 'SNACKS' | 'DESSERTS' | 'BEVERAGES'

export type OrderStatus =
  | 'PENDING'
  | 'CONFIRMED'
  | 'PREPARING'
  | 'PICKED_UP'
  | 'ON_THE_WAY'
  | 'DELIVERED'
  | 'CANCELLED'

export type PaymentStatus = 'PENDING' | 'PAID' | 'FAILED' | 'REFUNDED'

export interface Product {
  id: string
  name: string
  description: string
  price: number
  image: string
  category: Category
  tags: string[]
  rating: number
  reviews: number
  stock: number
  featured: boolean
  isAvailable: boolean
  prepTime: number
  createdAt: string
  updatedAt: string
}

export interface OrderItem {
  id: string
  orderId: string
  productId: string
  quantity: number
  price: number
  product: Product
}

export interface Order {
  id: string
  userId: string
  status: OrderStatus
  total: number
  subtotal: number
  deliveryFee: number
  discount: number
  couponCode?: string
  paymentId?: string
  paymentMethod?: string
  paymentStatus: PaymentStatus
  deliveryAddress: string
  deliveryLat?: number
  deliveryLng?: number
  estimatedTime?: number
  notes?: string
  createdAt: string
  updatedAt: string
  items: OrderItem[]
}

export interface DeliveryTracking {
  id: string
  orderId: string
  agentName: string
  agentPhone: string
  agentImage: string
  currentLat: number
  currentLng: number
  destinationLat: number
  destinationLng: number
  startLat: number
  startLng: number
}

export interface User {
  id: string
  name?: string
  email: string
  phone?: string
  address?: string
  image?: string
  createdAt: string
}

export interface CartItem {
  id: string
  name: string
  price: number
  image: string
  quantity: number
  category: string
}

export interface Coupon {
  id: string
  code: string
  discount: number
  type: 'PERCENT' | 'FLAT'
  minOrder: number
  isActive: boolean
  expiresAt?: string
}
