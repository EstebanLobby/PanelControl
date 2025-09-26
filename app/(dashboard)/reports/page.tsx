'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  FileText, 
  Download, 
  Calendar, 
  TrendingUp,
  BarChart3,
  PieChart,
  Activity,
  Clock
} from 'lucide-react'

export default function ReportsPage() {
  const reportTypes = [
    {
      id: 'hotels-summary',
      title: 'Resumen de Hoteles',
      description: 'Estadísticas generales de todos los hoteles registrados',
      icon: '🏨',
      color: 'blue',
      status: 'Disponible'
    },
    {
      id: 'notifications-analytics',
      title: 'Análisis de Notificaciones',
      description: 'Métricas detalladas de envío y entrega de notificaciones',
      icon: '📊',
      color: 'green',
      status: 'Disponible'
    },
    {
      id: 'services-usage',
      title: 'Uso de Servicios',
      description: 'Análisis de adopción y uso de servicios por hotel',
      icon: '⚙️',
      color: 'purple',
      status: 'Disponible'
    },
    {
      id: 'performance-metrics',
      title: 'Métricas de Rendimiento',
      description: 'Indicadores de rendimiento del sistema',
      icon: '📈',
      color: 'orange',
      status: 'En desarrollo'
    },
    {
      id: 'financial-report',
      title: 'Reporte Financiero',
      description: 'Costos y facturación por servicios utilizados',
      icon: '💰',
      color: 'emerald',
      status: 'Próximamente'
    },
    {
      id: 'compliance-audit',
      title: 'Auditoría de Cumplimiento',
      description: 'Reporte de cumplimiento y logs del sistema',
      icon: '🔍',
      color: 'red',
      status: 'Próximamente'
    }
  ]

  const quickStats = [
    {
      title: 'Reportes Generados',
      value: '1,234',
      change: '+12%',
      icon: FileText,
      color: 'blue'
    },
    {
      title: 'Descargas del Mes',
      value: '456',
      change: '+8%',
      icon: Download,
      color: 'green'
    },
    {
      title: 'Tiempo Promedio',
      value: '2.3s',
      change: '-5%',
      icon: Clock,
      color: 'purple'
    },
    {
      title: 'Datos Procesados',
      value: '89.2GB',
      change: '+15%',
      icon: Activity,
      color: 'orange'
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Disponible':
        return 'success'
      case 'En desarrollo':
        return 'warning'
      case 'Próximamente':
        return 'secondary'
      default:
        return 'secondary'
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Reportes y Análisis
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Genera y descarga reportes detallados del sistema
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline">
            <Calendar className="h-4 w-4 mr-2" />
            Programar Reporte
          </Button>
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Exportar Todo
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {quickStats.map((stat) => (
          <Card key={stat.title}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {stat.title}
                  </p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                    {stat.value}
                  </p>
                  <div className="flex items-center mt-1">
                    <TrendingUp className="h-3 w-3 text-green-600 mr-1" />
                    <span className="text-xs text-green-600">
                      {stat.change}
                    </span>
                  </div>
                </div>
                <div className={`h-12 w-12 bg-${stat.color}-100 dark:bg-${stat.color}-900/30 rounded-lg flex items-center justify-center`}>
                  <stat.icon className={`h-6 w-6 text-${stat.color}-600 dark:text-${stat.color}-400`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Report Types */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reportTypes.map((report) => (
          <Card key={report.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="text-3xl">{report.icon}</div>
                  <div>
                    <CardTitle className="text-lg">{report.title}</CardTitle>
                    <Badge variant={getStatusColor(report.status)} className="mt-1">
                      {report.status}
                    </Badge>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription className="mb-4">
                {report.description}
              </CardDescription>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  {report.status === 'Disponible' ? (
                    <>
                      <Button size="sm" variant="outline">
                        <BarChart3 className="h-3 w-3 mr-1" />
                        Ver
                      </Button>
                      <Button size="sm">
                        <Download className="h-3 w-3 mr-1" />
                        Descargar
                      </Button>
                    </>
                  ) : (
                    <Button size="sm" variant="outline" disabled>
                      {report.status}
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Reports */}
      <Card>
        <CardHeader>
          <CardTitle>Reportes Recientes</CardTitle>
          <CardDescription>
            Últimos reportes generados en el sistema
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              {
                name: 'Resumen Mensual - Noviembre 2024',
                type: 'Análisis de Notificaciones',
                generated: '2024-11-01 09:30',
                size: '2.4 MB',
                status: 'Completado'
              },
              {
                name: 'Reporte de Hoteles - Q3 2024',
                type: 'Resumen de Hoteles',
                generated: '2024-10-15 14:22',
                size: '1.8 MB',
                status: 'Completado'
              },
              {
                name: 'Uso de Servicios - Octubre',
                type: 'Uso de Servicios',
                generated: '2024-10-01 11:45',
                size: '3.1 MB',
                status: 'Completado'
              }
            ].map((report, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="h-10 w-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                    <FileText className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <div className="font-medium text-gray-900 dark:text-white">
                      {report.name}
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      {report.type} • {report.generated} • {report.size}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="success">{report.status}</Badge>
                  <Button size="sm" variant="outline">
                    <Download className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
