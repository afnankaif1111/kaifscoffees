// src/app/api/products/route.ts
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url)
    const category = searchParams.get('category')?.toUpperCase()
    const featured = searchParams.get('featured') === 'true'
    const limit = parseInt(searchParams.get('limit') ?? '50')
    const search = searchParams.get('search')

    const products = await prisma.product.findMany({
      where: {
        ...(category ? { category: category as any } : {}),
        ...(featured ? { featured: true } : {}),
        ...(search
          ? {
              OR: [
                { name: { contains: search, mode: 'insensitive' } },
                { description: { contains: search, mode: 'insensitive' } },
              ],
            }
          : {}),
        isAvailable: true,
      },
      orderBy: featured ? { reviews: 'desc' } : { createdAt: 'desc' },
      take: limit,
    })

    return NextResponse.json({ products })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 })
  }
}
