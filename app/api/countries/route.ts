import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/db"

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const region = searchParams.get('region')
    const active = searchParams.get('active')

    const where: any = {}

    if (region) {
      where.region = region
    }

    if (active !== null && active !== '') {
      where.active = active === 'true'
    }

    const countries = await prisma.country.findMany({
      where,
      orderBy: { name: 'asc' },
      include: {
        _count: {
          select: {
            hotels: true,
          },
        },
      },
    })

    return NextResponse.json(countries)
  } catch (error) {
    console.error('Error fetching countries:', error)
    return NextResponse.json(
      { error: "Error interno del servidor" },
      { status: 500 }
    )
  }
}
