// src/app/api/orders/create/route.ts
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'
import Razorpay from 'razorpay'
import { z } from 'zod'

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID ?? '',
  key_secret: process.env.RAZORPAY_KEY_SECRET ?? '',
})

const schema = z.object({
  name: z.preprocess(
    (value) => typeof value === 'string' && value.trim() === '' ? undefined : value,
    z.string().min(2).optional()
  ),
  email: z.preprocess(
    (value) => typeof value === 'string' && value.trim() === '' ? undefined : value,
    z.string().email().optional()
  ),
  phone: z.preprocess(
    (value) => typeof value === 'string' && value.trim() === '' ? undefined : value,
    z.string().min(10).optional()
  ),
  items: z.array(z.object({
    productId: z.string(),
    quantity: z.number().int().positive(),
    price: z.number().positive(),
  })),
  deliveryAddress: z.string().min(10),
  total: z.number().positive(),
  subtotal: z.number().positive(),
  deliveryFee: z.number().min(0),
  paymentMethod: z.enum(['razorpay', 'cod']),
  couponCode: z.string().optional(),
  discount: z.number().optional(),
})

export async function POST(req: Request) {
  try {
    const session = await auth()
    const body = await req.json()
    const data = schema.parse(body)
    const normalizedEmail = data.email?.trim().toLowerCase()

    let userId = session?.user?.id

    if (!userId) {
      const guestEmail = normalizedEmail || `guest-${Date.now()}@kaifs.local`
      const existingUser = await prisma.user.findUnique({
        where: { email: guestEmail },
      })

      if (existingUser) {
        userId = existingUser.id
      } else {
        const guestUser = await prisma.user.create({
          data: {
            name: data.name?.trim() || 'Guest Customer',
            email: guestEmail,
            phone: data.phone?.trim(),
          },
        })
        userId = guestUser.id
      }
    }

    // Create order in DB
    const order = await prisma.order.create({
      data: {
        userId,
        total: data.total,
        subtotal: data.subtotal,
        deliveryFee: data.deliveryFee,
        discount: data.discount ?? 0,
        couponCode: data.couponCode,
        deliveryAddress: data.deliveryAddress,
        paymentMethod: data.paymentMethod,
        status: 'PENDING',
        paymentStatus: data.paymentMethod === 'cod' ? 'PENDING' : 'PENDING',
        items: {
          create: data.items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.price,
          })),
        },
      },
    })

    // Create tracking record
    await prisma.tracking.create({
      data: {
        orderId: order.id,
        currentLat: 19.0596,
        currentLng: 72.8295,
        startLat: 19.0596,
        startLng: 72.8295,
        destinationLat: 19.0701,
        destinationLng: 72.8376,
      },
    })

    // Update order status to CONFIRMED for COD
    if (data.paymentMethod === 'cod') {
      await prisma.order.update({
        where: { id: order.id },
        data: { status: 'CONFIRMED' },
      })
      return NextResponse.json({ orderId: order.id })
    }

    // Create Razorpay order
    const rzpOrder = await razorpay.orders.create({
      amount: Math.round(data.total * 100),
      currency: 'INR',
      receipt: order.id,
      notes: { orderId: order.id },
    })

    return NextResponse.json({
      orderId: order.id,
      razorpayOrderId: rzpOrder.id,
    })
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: err.errors[0].message }, { status: 400 })
    }
    console.error('Order creation error:', err)
    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 })
  }
}
