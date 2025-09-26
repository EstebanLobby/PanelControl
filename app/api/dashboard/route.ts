import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/db"
import { subDays, format } from "date-fns"

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const days = parseInt(searchParams.get('days') || '7')

    // Get basic metrics
    const [
      totalHotels,
      activeHotels,
      totalServices,
      totalNotifications,
      recentNotifications,
    ] = await Promise.all([
      prisma.hotel.count(),
      prisma.hotel.count({ where: { active: true } }),
      prisma.service.count({ where: { active: true } }),
      prisma.notification.count(),
      prisma.notification.count({
        where: {
          createdAt: {
            gte: subDays(new Date(), 30),
          },
        },
      }),
    ])

    // Get notifications by status
    const notificationsByStatus = await prisma.notification.groupBy({
      by: ['status'],
      _count: {
        id: true,
      },
    })

    // Get notifications by channel
    const notificationsByChannel = await prisma.notification.groupBy({
      by: ['channel'],
      _count: {
        id: true,
      },
    })

    // Get daily notifications for the chart
    const dailyNotifications = await prisma.notification.groupBy({
      by: ['createdAt'],
      _count: {
        id: true,
      },
      where: {
        createdAt: {
          gte: subDays(new Date(), days),
        },
      },
      orderBy: {
        createdAt: 'asc',
      },
    })

    // Process daily data for chart
    const chartData = []
    for (let i = days - 1; i >= 0; i--) {
      const date = subDays(new Date(), i)
      const dateStr = format(date, 'yyyy-MM-dd')
      
      const dayNotifications = dailyNotifications.filter(n => 
        format(new Date(n.createdAt), 'yyyy-MM-dd') === dateStr
      )
      
      const count = dayNotifications.reduce((sum, n) => sum + n._count.id, 0)
      
      chartData.push({
        date: dateStr,
        count,
        label: format(date, 'dd/MM'),
      })
    }

    // Get top hotels by notifications
    const topHotels = await prisma.hotel.findMany({
      include: {
        _count: {
          select: {
            notifications: true,
          },
        },
        country: true,
      },
      orderBy: {
        notifications: {
          _count: 'desc',
        },
      },
      take: 5,
    })

    // Calculate success rate
    const sentNotifications = notificationsByStatus.find(s => s.status === 'SENT')?._count.id || 0
    const deliveredNotifications = notificationsByStatus.find(s => s.status === 'DELIVERED')?._count.id || 0
    const successfulNotifications = sentNotifications + deliveredNotifications
    const successRate = totalNotifications > 0 ? (successfulNotifications / totalNotifications) * 100 : 0

    // Get services usage
    const servicesUsage = await prisma.service.findMany({
      include: {
        _count: {
          select: {
            hotelServices: true,
          },
        },
      },
      orderBy: {
        hotelServices: {
          _count: 'desc',
        },
      },
    })

    return NextResponse.json({
      metrics: {
        totalHotels,
        activeHotels,
        totalServices,
        totalNotifications,
        recentNotifications,
        successRate: Math.round(successRate * 10) / 10,
      },
      charts: {
        dailyNotifications: chartData,
        notificationsByStatus: notificationsByStatus.map(s => ({
          status: s.status,
          count: s._count.id,
        })),
        notificationsByChannel: notificationsByChannel.map(c => ({
          channel: c.channel,
          count: c._count.id,
        })),
        servicesUsage: servicesUsage.map(s => ({
          serviceName: s.serviceName,
          serviceCode: s.serviceCode,
          count: s._count.hotelServices,
        })),
      },
      topHotels: topHotels.map(h => ({
        id: h.id,
        hotelName: h.hotelName,
        hotelCode: h.hotelCode,
        country: h.country.name,
        notificationsCount: h._count.notifications,
      })),
    })
  } catch (error) {
    console.error('Error fetching dashboard data:', error)
    return NextResponse.json(
      { error: "Error interno del servidor" },
      { status: 500 }
    )
  }
}
