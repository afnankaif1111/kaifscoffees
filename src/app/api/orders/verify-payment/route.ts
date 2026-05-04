// src/app/api/orders/verify-payment/route.ts
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import crypto from 'crypto'

export async function POST(req: Request) {
  try {
    const {
      orderId,
      razorpay_payment_id,
      razorpay_order_id,
      razorpay_signature,
    } = await req.json()

    // Verify signature
    const secret = process.env.RAZORPAY_KEY_SECRET ?? ''
    const body = `${razorpay_order_id}|${razorpay_payment_id}`
    const expectedSignature = crypto
      .createHmac('sha256', secret)
      .update(body)
      .digest('hex')

    if (expectedSignature !== razorpay_signature) {
      return NextResponse.json({ error: 'Invalid payment signature' }, { status: 400 })
    }

    // Update order
    await prisma.order.update({
      where: { id: orderId },
      data: {
        status: 'CONFIRMED',
        paymentStatus: 'PAID',
        paymentId: razorpay_payment_id,
      },
    })

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('Payment verification error:', err)
    return NextResponse.json({ error: 'Verification failed' }, { status: 500 })
  }
}
