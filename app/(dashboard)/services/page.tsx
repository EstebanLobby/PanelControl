'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table'
import { 
  Settings, 
  Building, 
  Mail, 
  MessageSquare,
  RefreshCw,
  Eye,
  Play,
  Pause,
  CheckCircle,
  XCircle
} from 'lucide-react'
import { formatDate } from '@/lib/utils'
import { useToast } from '@/hooks/use-toast'

interface Service {
  id: number
  serviceCode: string
  serviceName: string
  description: string
  active: boolean
  createdAt: string
  updatedAt: string
  _count: {
    hotelServices: number
  }
}

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const { toast } = useToast()

  const fetchServices = async () => {
    try {
      setIsLoading(true)
      const response = await fetch('/api/services')
      const data = await response.json()

      if (response.ok) {
        setServices(data)
      } else {
        toast({
          title: 'Error',
          description: data.error || 'Error al cargar servicios',
          variant: 'destructive',
        })
      }
    } catch (error) {
      toast({
        title: 'Error de conexión',
        description: 'No se pudo conectar con el servidor',
        variant: 'destructive',
      })
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchServices()
  }, [])

  const getServiceIcon = (serviceCode: string) => {
    switch (serviceCode) {
      case 'BOENGINE':
        return '🏨'
      case 'CHECKOUT':
        return '🚪'
      case 'SELF_IN':
        return '🔑'
      case 'MAINTENANCE':
        return '🔧'
      case 'PAYMENT':
        return '💳'
      case 'WL':
        return '⏳'
      case 'LATE_IN':
        return '⏰'
      case 'LATE_OUT':
        return '🕐'
      case 'BL':
        return '🚫'
      default:
        return '⚙️'
    }
  }

  const getServiceDescription = (serviceCode: string) => {
    switch (serviceCode) {
      case 'BOENGINE':
        return 'Notificaciones de nuevas reservas desde el motor web'
      case 'CHECKOUT':
        return 'Automatización del proceso de check-out y facturación'
      case 'SELF_IN':
        return 'Sistema de auto check-in con URL personalizable'
      case 'MAINTENANCE':
        return 'Alertas de mantenimiento y limpieza de habitaciones'
      case 'PAYMENT':
        return 'Recordatorios de pagos pendientes'
      case 'WL':
        return 'Gestión de lista de espera para reservas'
      case 'LATE_IN':
        return 'Notificaciones de check-in tardío'
      case 'LATE_OUT':
        return 'Alertas de check-out tardío'
      case 'BL':
        return 'Sistema de lista negra de huéspedes'
      default:
        return 'Servicio de notificaciones'
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Gestión de Servicios
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Administra todos los servicios de notificación disponibles
          </p>
        </div>
        <Button
          onClick={fetchServices}
          disabled={isLoading}
          variant="outline"
        >
          <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
          Actualizar
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Settings className="h-5 w-5 text-blue-600" />
              <div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {services.length}
                </p>
                <p className="text-sm text-gray-500">Total Servicios</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {services.filter(s => s.active).length}
                </p>
                <p className="text-sm text-gray-500">Activos</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Building className="h-5 w-5 text-purple-600" />
              <div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {services.reduce((sum, s) => sum + s._count.hotelServices, 0)}
                </p>
                <p className="text-sm text-gray-500">Configuraciones</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <XCircle className="h-5 w-5 text-red-600" />
              <div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {services.filter(s => !s.active).length}
                </p>
                <p className="text-sm text-gray-500">Inactivos</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Services Table */}
      <Card>
        <CardHeader>
          <CardTitle>Lista de Servicios</CardTitle>
          <CardDescription>
            Servicios de notificación disponibles en el sistema
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Servicio</TableHead>
                  <TableHead>Descripción</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead>Hoteles Suscritos</TableHead>
                  <TableHead>Canales</TableHead>
                  <TableHead>Creado</TableHead>
                  <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  Array.from({ length: 5 }).map((_, i) => (
                    <TableRow key={i}>
                      <TableCell colSpan={7} className="h-12">
                        <div className="flex items-center space-x-2">
                          <div className="h-4 bg-gray-200 rounded animate-pulse flex-1"></div>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : services.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-8 text-gray-500">
                      No hay servicios configurados
                    </TableCell>
                  </TableRow>
                ) : (
                  services.map((service) => (
                    <TableRow key={service.id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                      <TableCell>
                        <div className="flex items-center space-x-3">
                          <div className="text-2xl">
                            {getServiceIcon(service.serviceCode)}
                          </div>
                          <div>
                            <div className="font-medium text-gray-900 dark:text-white">
                              {service.serviceName}
                            </div>
                            <div className="text-sm text-gray-500 dark:text-gray-400 font-mono">
                              {service.serviceCode}
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      
                      <TableCell>
                        <div className="max-w-xs">
                          <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2">
                            {service.description || getServiceDescription(service.serviceCode)}
                          </p>
                        </div>
                      </TableCell>
                      
                      <TableCell>
                        <Badge variant={service.active ? 'success' : 'secondary'}>
                          {service.active ? 'Activo' : 'Inactivo'}
                        </Badge>
                      </TableCell>
                      
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Building className="h-4 w-4 text-gray-400" />
                          <span className="font-medium text-gray-900 dark:text-white">
                            {service._count.hotelServices}
                          </span>
                          <span className="text-sm text-gray-500">hoteles</span>
                        </div>
                      </TableCell>
                      
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <div className="flex items-center space-x-1 text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 px-2 py-1 rounded">
                            <Mail className="h-3 w-3" />
                            <span>Email</span>
                          </div>
                          <div className="flex items-center space-x-1 text-xs bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 px-2 py-1 rounded">
                            <MessageSquare className="h-3 w-3" />
                            <span>WhatsApp</span>
                          </div>
                        </div>
                      </TableCell>
                      
                      <TableCell>
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                          {formatDate(service.createdAt)}
                        </span>
                      </TableCell>
                      
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end space-x-1">
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className="h-8 w-8 p-0"
                            title={service.active ? 'Desactivar' : 'Activar'}
                          >
                            {service.active ? (
                              <Pause className="h-3 w-3 text-orange-600" />
                            ) : (
                              <Play className="h-3 w-3 text-green-600" />
                            )}
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Service Details Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.filter(s => s.active).map((service) => (
          <Card key={service.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-center space-x-3">
                <div className="text-3xl">
                  {getServiceIcon(service.serviceCode)}
                </div>
                <div className="flex-1">
                  <CardTitle className="text-lg">{service.serviceName}</CardTitle>
                  <Badge variant="outline" className="text-xs font-mono mt-1">
                    {service.serviceCode}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                {service.description || getServiceDescription(service.serviceCode)}
              </p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-sm text-gray-500">
                  <Building className="h-4 w-4" />
                  <span>{service._count.hotelServices} hoteles</span>
                </div>
                
                <Button variant="outline" size="sm">
                  <Settings className="h-3 w-3 mr-1" />
                  Configurar
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
