import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/db"
import { z } from "zod"

const createHotelSchema = z.object({
  hotelCode: z.string().min(3).max(20).regex(/^[a-zA-Z0-9-_]+$/),
  hotelName: z.string().min(1).max(200),
  email: z.string().email(),
  phone: z.string().optional(),
  language: z.enum(['ES', 'EN', 'PT', 'FR', 'DE']).default('ES'),
  active: z.boolean().default(true),
  countryId: z.number(),
})

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const search = searchParams.get('search') || ''
    const country = searchParams.get('country') || ''
    const language = searchParams.get('language') || ''
    const active = searchParams.get('active')

    const skip = (page - 1) * limit

    const where: any = {}

    if (search) {
      where.OR = [
        { hotelName: { contains: search, mode: 'insensitive' } },
        { hotelCode: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } },
      ]
    }

    if (country) {
      where.countryId = parseInt(country)
    }

    if (language) {
      where.language = language
    }

    if (active !== null && active !== '') {
      where.active = active === 'true'
    }

    const [hotels, total] = await Promise.all([
      prisma.hotel.findMany({
        where,
        include: {
          country: true,
          hotelServices: {
            include: {
              service: true,
            },
          },
          _count: {
            select: {
              notifications: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      }),
      prisma.hotel.count({ where }),
    ])

    const totalPages = Math.ceil(total / limit)

    return NextResponse.json({
      hotels,
      pagination: {
        page,
        limit,
        total,
        totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1,
      },
    })
  } catch (error) {
    console.error('Error fetching hotels:', error)
    return NextResponse.json(
      { error: "Error interno del servidor" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 })
    }

    const body = await request.json()
    const validatedData = createHotelSchema.parse(body)

    // Check if hotel code already exists
    const existingHotel = await prisma.hotel.findUnique({
      where: { hotelCode: validatedData.hotelCode },
    })

    if (existingHotel) {
      return NextResponse.json(
        { error: "Ya existe un hotel con este código" },
        { status: 400 }
      )
    }

    // Check if country exists
    const country = await prisma.country.findUnique({
      where: { id: validatedData.countryId },
    })

    if (!country) {
      return NextResponse.json(
        { error: "País no encontrado" },
        { status: 400 }
      )
    }

    const hotel = await prisma.hotel.create({
      data: {
        ...validatedData,
        createdById: session.user.id,
      },
      include: {
        country: true,
        hotelServices: {
          include: {
            service: true,
          },
        },
      },
    })

    return NextResponse.json(hotel, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Datos inválidos", details: error.errors },
        { status: 400 }
      )
    }

    console.error('Error creating hotel:', error)
    return NextResponse.json(
      { error: "Error interno del servidor" },
      { status: 500 }
    )
  }
}
