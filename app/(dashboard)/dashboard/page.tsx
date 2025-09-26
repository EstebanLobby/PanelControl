'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  Building, 
  Send, 
  CheckCircle, 
  Settings,
  TrendingUp,
  TrendingDown,
  Minus,
  RefreshCw,
  Calendar,
  Globe
} from 'lucide-react'
import { cn, formatNumber, formatPercentage } from '@/lib/utils'

interface DashboardMetrics {
  totalHotels: number
  activeHotels: number
  totalServices: number
  totalNotifications: number
  recentNotifications: number
  successRate: number
}

interface ChartData {
  dailyNotifications: Array<{
    date: string
    count: number
    label: string
  }>
  notificationsByStatus: Array<{
    status: string
    count: number
  }>
  notificationsByChannel: Array<{
    channel: string
    count: number
  }>
  servicesUsage: Array<{
    serviceName: string
    serviceCode: string
    count: number
  }>
}

interface TopHotel {
  id: number
  hotelName: string
  hotelCode: string
  country: string
  notificationsCount: number
}

export default function DashboardPage() {
  const [metrics, setMetrics] = useState<DashboardMetrics>({
    totalHotels: 0,
    activeHotels: 0,
    totalServices: 0,
    totalNotifications: 0,
    recentNotifications: 0,
    successRate: 0
  })
  
  const [charts, setCharts] = useState<ChartData>({
    dailyNotifications: [],
    notificationsByStatus: [],
    notificationsByChannel: [],
    servicesUsage: []
  })
  
  const [topHotels, setTopHotels] = useState<TopHotel[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date())

  const fetchDashboardData = async () => {
    try {
      setIsLoading(true)
      const response = await fetch('/api/dashboard?days=7')
      const data = await response.json()
      
      if (response.ok) {
        setMetrics(data.metrics)
        setCharts(data.charts)
        setTopHotels(data.topHotels)
        setLastUpdated(new Date())
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'SENT':
      case 'DELIVERED':
        return 'success'
      case 'PENDING':
        return 'warning'
      case 'FAILED':
        return 'destructive'
      default:
        return 'secondary'
    }
  }

  const getChannelIcon = (channel: string) => {
    switch (channel) {
      case 'EMAIL':
        return '📧'
      case 'WHATSAPP':
        return '📱'
      case 'SMS':
        return '💬'
      default:
        return '📌'
    }
  }

  const getTrendIcon = (current: number, previous: number) => {
    if (current > previous) return <TrendingUp className="h-4 w-4 text-green-600" />
    if (current < previous) return <TrendingDown className="h-4 w-4 text-red-600" />
    return <Minus className="h-4 w-4 text-gray-400" />
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Resumen general del sistema de notificaciones hoteleras
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <div className="text-sm text-gray-500 dark:text-gray-400">
            Actualizado: {lastUpdated.toLocaleTimeString()}
          </div>
          <Button
            onClick={fetchDashboardData}
            disabled={isLoading}
            size="sm"
            variant="outline"
          >
            <RefreshCw className={cn("h-4 w-4 mr-2", isLoading && "animate-spin")} />
            Actualizar
          </Button>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="metric-card metric-card-primary">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Hoteles Activos
                </p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                  {formatNumber(metrics.activeHotels)}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  de {formatNumber(metrics.totalHotels)} totales
                </p>
              </div>
              <div className="h-12 w-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                <Building className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="metric-card metric-card-success">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Notificaciones (Mes)
                </p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                  {formatNumber(metrics.recentNotifications)}
                </p>
                <div className="flex items-center mt-1">
                  {getTrendIcon(metrics.recentNotifications, metrics.totalNotifications)}
                  <span className="text-xs text-gray-500 dark:text-gray-400 ml-1">
                    vs mes anterior
                  </span>
                </div>
              </div>
              <div className="h-12 w-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                <Send className="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="metric-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Tasa de Éxito
                </p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                  {formatPercentage(metrics.successRate)}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  últimos 30 días
                </p>
              </div>
              <div className="h-12 w-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center">
                <CheckCircle className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="metric-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Servicios Activos
                </p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                  {formatNumber(metrics.totalServices)}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  configurados
                </p>
              </div>
              <div className="h-12 w-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
                <Settings className="h-6 w-6 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts and Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Notifications by Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="h-5 w-5" />
              <span>Estado de Notificaciones</span>
            </CardTitle>
            <CardDescription>
              Distribución por estado en los últimos 30 días
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {charts.notificationsByStatus.map((item) => (
                <div key={item.status} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Badge variant={getStatusColor(item.status)} className="min-w-0">
                      {item.status}
                    </Badge>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {item.status === 'SENT' ? 'Enviado' :
                       item.status === 'DELIVERED' ? 'Entregado' :
                       item.status === 'PENDING' ? 'Pendiente' :
                       item.status === 'FAILED' ? 'Fallido' : item.status}
                    </span>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-semibold text-gray-900 dark:text-white">
                      {formatNumber(item.count)}
                    </div>
                    <div className="text-xs text-gray-500">
                      {formatPercentage((item.count / metrics.totalNotifications) * 100)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Notifications by Channel */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Send className="h-5 w-5" />
              <span>Canales de Comunicación</span>
            </CardTitle>
            <CardDescription>
              Distribución por canal de notificación
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {charts.notificationsByChannel.map((item) => (
                <div key={item.channel} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <span className="text-lg">{getChannelIcon(item.channel)}</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {item.channel === 'EMAIL' ? 'Email' :
                       item.channel === 'WHATSAPP' ? 'WhatsApp' :
                       item.channel === 'SMS' ? 'SMS' : item.channel}
                    </span>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-semibold text-gray-900 dark:text-white">
                      {formatNumber(item.count)}
                    </div>
                    <div className="text-xs text-gray-500">
                      {formatPercentage((item.count / metrics.totalNotifications) * 100)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Hotels */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Building className="h-5 w-5" />
              <span>Hoteles Más Activos</span>
            </CardTitle>
            <CardDescription>
              Top 5 hoteles por cantidad de notificaciones
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {topHotels.map((hotel, index) => (
                <div key={hotel.id} className="flex items-center space-x-4 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {index + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-gray-900 dark:text-white truncate">
                      {hotel.hotelName}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      {hotel.hotelCode} • {hotel.country}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-semibold text-gray-900 dark:text-white">
                      {formatNumber(hotel.notificationsCount)}
                    </div>
                    <div className="text-xs text-gray-500">
                      notificaciones
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Services Usage */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Settings className="h-5 w-5" />
              <span>Servicios Más Utilizados</span>
            </CardTitle>
            <CardDescription>
              Servicios con mayor adopción por hoteles
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {charts.servicesUsage.slice(0, 5).map((service) => (
                <div key={service.serviceCode} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Badge variant="outline" className="font-mono text-xs">
                      {service.serviceCode}
                    </Badge>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {service.serviceName}
                    </span>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-semibold text-gray-900 dark:text-white">
                      {formatNumber(service.count)}
                    </div>
                    <div className="text-xs text-gray-500">
                      hoteles
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
