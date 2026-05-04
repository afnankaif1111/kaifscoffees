// src/app/api/tracking/[orderId]/route.ts
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'

export async function GET(
  req: Request,
  { params }: { params: { orderId: string } }
) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const order = await prisma.order.findFirst({
      where: {
        id: params.orderId,
        userId: session.user.id,
      },
      include: { tracking: true },
    })

    if (!order) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 })
    }

    return NextResponse.json({
      orderId: order.id,
      status: order.status,
      tracking: order.tracking,
    })
  } catch (err) {
    return NextResponse.json({ error: 'Failed to fetch tracking' }, { status: 500 })
  }
}

export async function PATCH(
  req: Request,
  { params }: { params: { orderId: string } }
) {
  // Called by delivery agent app / simulation to update position
  try {
    const { lat, lng, status } = await req.json()

    await prisma.tracking.update({
      where: { orderId: params.orderId },
      data: { currentLat: lat, currentLng: lng },
    })

    if (status) {
      await prisma.order.update({
        where: { id: params.orderId },
        data: { status },
      })
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    return NextResponse.json({ error: 'Update failed' }, { status: 500 })
  }
}
