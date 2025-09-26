import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/db"
import { z } from "zod"

const updateHotelSchema = z.object({
  hotelCode: z.string().min(3).max(20).regex(/^[a-zA-Z0-9-_]+$/).optional(),
  hotelName: z.string().min(1).max(200).optional(),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  language: z.enum(['ES', 'EN', 'PT', 'FR', 'DE']).optional(),
  active: z.boolean().optional(),
  countryId: z.number().optional(),
})

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 })
    }

    const hotelId = parseInt(params.id)
    if (isNaN(hotelId)) {
      return NextResponse.json({ error: "ID inválido" }, { status: 400 })
    }

    const hotel = await prisma.hotel.findUnique({
      where: { id: hotelId },
      include: {
        country: true,
        hotelServices: {
          include: {
            service: true,
          },
        },
        notifications: {
          take: 10,
          orderBy: { createdAt: 'desc' },
        },
        _count: {
          select: {
            notifications: true,
          },
        },
      },
    })

    if (!hotel) {
      return NextResponse.json({ error: "Hotel no encontrado" }, { status: 404 })
    }

    return NextResponse.json(hotel)
  } catch (error) {
    console.error('Error fetching hotel:', error)
    return NextResponse.json(
      { error: "Error interno del servidor" },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 })
    }

    const hotelId = parseInt(params.id)
    if (isNaN(hotelId)) {
      return NextResponse.json({ error: "ID inválido" }, { status: 400 })
    }

    const body = await request.json()
    const validatedData = updateHotelSchema.parse(body)

    // Check if hotel exists
    const existingHotel = await prisma.hotel.findUnique({
      where: { id: hotelId },
    })

    if (!existingHotel) {
      return NextResponse.json({ error: "Hotel no encontrado" }, { status: 404 })
    }

    // Check if hotel code is being changed and if it's already taken
    if (validatedData.hotelCode && validatedData.hotelCode !== existingHotel.hotelCode) {
      const hotelWithCode = await prisma.hotel.findUnique({
        where: { hotelCode: validatedData.hotelCode },
      })

      if (hotelWithCode) {
        return NextResponse.json(
          { error: "Ya existe un hotel con este código" },
          { status: 400 }
        )
      }
    }

    // Check if country exists (if being updated)
    if (validatedData.countryId) {
      const country = await prisma.country.findUnique({
        where: { id: validatedData.countryId },
      })

      if (!country) {
        return NextResponse.json(
          { error: "País no encontrado" },
          { status: 400 }
        )
      }
    }

    const hotel = await prisma.hotel.update({
      where: { id: hotelId },
      data: validatedData,
      include: {
        country: true,
        hotelServices: {
          include: {
            service: true,
          },
        },
      },
    })

    return NextResponse.json(hotel)
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Datos inválidos", details: error.errors },
        { status: 400 }
      )
    }

    console.error('Error updating hotel:', error)
    return NextResponse.json(
      { error: "Error interno del servidor" },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 })
    }

    // Only admins can delete hotels
    if (session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: "Sin permisos" }, { status: 403 })
    }

    const hotelId = parseInt(params.id)
    if (isNaN(hotelId)) {
      return NextResponse.json({ error: "ID inválido" }, { status: 400 })
    }

    const existingHotel = await prisma.hotel.findUnique({
      where: { id: hotelId },
    })

    if (!existingHotel) {
      return NextResponse.json({ error: "Hotel no encontrado" }, { status: 404 })
    }

    await prisma.hotel.delete({
      where: { id: hotelId },
    })

    return NextResponse.json({ message: "Hotel eliminado correctamente" })
  } catch (error) {
    console.error('Error deleting hotel:', error)
    return NextResponse.json(
      { error: "Error interno del servidor" },
      { status: 500 }
    )
  }
}
