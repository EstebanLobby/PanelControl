'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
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
  Plus, 
  Search, 
  Building, 
  Mail, 
  Phone, 
  Globe, 
  Settings,
  Edit,
  Trash2,
  RefreshCw,
  Filter
} from 'lucide-react'
import { formatDate, getLanguageLabel, getLanguageFlag } from '@/lib/utils'
import { useToast } from '@/hooks/use-toast'

interface Hotel {
  id: number
  hotelCode: string
  hotelName: string
  email: string
  phone?: string
  language: string
  active: boolean
  countryId: number
  country: {
    id: number
    name: string
    abbreviation: string
  }
  hotelServices: Array<{
    id: number
    service: {
      serviceCode: string
      serviceName: string
    }
  }>
  _count: {
    notifications: number
  }
  createdAt: string
  updatedAt: string
}

interface Pagination {
  page: number
  limit: number
  total: number
  totalPages: number
  hasNext: boolean
  hasPrev: boolean
}

export default function HotelsPage() {
  const [hotels, setHotels] = useState<Hotel[]>([])
  const [pagination, setPagination] = useState<Pagination>({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
    hasNext: false,
    hasPrev: false
  })
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [filters, setFilters] = useState({
    country: '',
    language: '',
    active: ''
  })
  const { toast } = useToast()

  const fetchHotels = async () => {
    try {
      setIsLoading(true)
      
      const params = new URLSearchParams({
        page: pagination.page.toString(),
        limit: pagination.limit.toString(),
        ...(searchQuery && { search: searchQuery }),
        ...(filters.country && { country: filters.country }),
        ...(filters.language && { language: filters.language }),
        ...(filters.active !== '' && { active: filters.active })
      })

      const response = await fetch(`/api/hotels?${params}`)
      const data = await response.json()

      if (response.ok) {
        setHotels(data.hotels)
        setPagination(data.pagination)
      } else {
        toast({
          title: 'Error',
          description: data.error || 'Error al cargar hoteles',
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
    fetchHotels()
  }, [pagination.page, searchQuery, filters])

  const handleSearch = (value: string) => {
    setSearchQuery(value)
    setPagination(prev => ({ ...prev, page: 1 }))
  }

  const handlePageChange = (newPage: number) => {
    setPagination(prev => ({ ...prev, page: newPage }))
  }

  const handleDeleteHotel = async (hotel: Hotel) => {
    if (!confirm(`¿Estás seguro de que quieres eliminar el hotel "${hotel.hotelName}"?`)) {
      return
    }

    try {
      const response = await fetch(`/api/hotels/${hotel.id}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        toast({
          title: 'Hotel eliminado',
          description: `${hotel.hotelName} ha sido eliminado correctamente`,
          variant: 'default',
        })
        fetchHotels()
      } else {
        const data = await response.json()
        toast({
          title: 'Error',
          description: data.error || 'Error al eliminar hotel',
          variant: 'destructive',
        })
      }
    } catch (error) {
      toast({
        title: 'Error de conexión',
        description: 'No se pudo eliminar el hotel',
        variant: 'destructive',
      })
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Gestión de Hoteles
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Administra todos los hoteles y sus configuraciones
          </p>
        </div>
        <Button className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700">
          <Plus className="h-4 w-4 mr-2" />
          Nuevo Hotel
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Building className="h-5 w-5 text-blue-600" />
              <div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {pagination.total}
                </p>
                <p className="text-sm text-gray-500">Total Hoteles</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <div className="h-5 w-5 bg-green-100 rounded-full flex items-center justify-center">
                <div className="h-2 w-2 bg-green-600 rounded-full"></div>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {hotels.filter(h => h.active).length}
                </p>
                <p className="text-sm text-gray-500">Activos</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Settings className="h-5 w-5 text-purple-600" />
              <div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {hotels.reduce((sum, h) => sum + h.hotelServices.length, 0)}
                </p>
                <p className="text-sm text-gray-500">Servicios Config.</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Globe className="h-5 w-5 text-emerald-600" />
              <div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {new Set(hotels.map(h => h.country.name)).size}
                </p>
                <p className="text-sm text-gray-500">Países</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Buscar por nombre, código o email..."
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={fetchHotels}
                disabled={isLoading}
              >
                <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
                Actualizar
              </Button>
              
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filtros
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Hotels Table */}
      <Card>
        <CardHeader>
          <CardTitle>Lista de Hoteles</CardTitle>
          <CardDescription>
            {pagination.total} hoteles encontrados
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Hotel</TableHead>
                  <TableHead>Contacto</TableHead>
                  <TableHead>País</TableHead>
                  <TableHead>Idioma</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead>Servicios</TableHead>
                  <TableHead>Notificaciones</TableHead>
                  <TableHead>Creado</TableHead>
                  <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  Array.from({ length: 5 }).map((_, i) => (
                    <TableRow key={i}>
                      <TableCell colSpan={9} className="h-12">
                        <div className="flex items-center space-x-2">
                          <div className="h-4 bg-gray-200 rounded animate-pulse flex-1"></div>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : hotels.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={9} className="text-center py-8 text-gray-500">
                      {searchQuery ? 'No se encontraron hoteles con ese criterio' : 'No hay hoteles registrados'}
                    </TableCell>
                  </TableRow>
                ) : (
                  hotels.map((hotel) => (
                    <TableRow key={hotel.id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                      <TableCell>
                        <div>
                          <div className="font-medium text-gray-900 dark:text-white">
                            {hotel.hotelName}
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400 font-mono">
                            {hotel.hotelCode}
                          </div>
                        </div>
                      </TableCell>
                      
                      <TableCell>
                        <div className="space-y-1">
                          <div className="flex items-center space-x-1 text-sm">
                            <Mail className="h-3 w-3 text-gray-400" />
                            <span className="text-gray-600 dark:text-gray-300">
                              {hotel.email}
                            </span>
                          </div>
                          {hotel.phone && (
                            <div className="flex items-center space-x-1 text-sm">
                              <Phone className="h-3 w-3 text-gray-400" />
                              <span className="text-gray-600 dark:text-gray-300">
                                {hotel.phone}
                              </span>
                            </div>
                          )}
                        </div>
                      </TableCell>
                      
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <span className="text-lg">
                            {hotel.country.abbreviation === 'AR' ? '🇦🇷' :
                             hotel.country.abbreviation === 'BR' ? '🇧🇷' :
                             hotel.country.abbreviation === 'CL' ? '🇨🇱' :
                             hotel.country.abbreviation === 'CO' ? '🇨🇴' :
                             hotel.country.abbreviation === 'MX' ? '🇲🇽' : '🌍'}
                          </span>
                          <span className="text-sm text-gray-600 dark:text-gray-300">
                            {hotel.country.name}
                          </span>
                        </div>
                      </TableCell>
                      
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <span>{getLanguageFlag(hotel.language)}</span>
                          <span className="text-sm text-gray-600 dark:text-gray-300">
                            {getLanguageLabel(hotel.language)}
                          </span>
                        </div>
                      </TableCell>
                      
                      <TableCell>
                        <Badge variant={hotel.active ? 'success' : 'secondary'}>
                          {hotel.active ? 'Activo' : 'Inactivo'}
                        </Badge>
                      </TableCell>
                      
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <span className="font-medium text-gray-900 dark:text-white">
                            {hotel.hotelServices.length}
                          </span>
                          <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                            <Settings className="h-3 w-3" />
                          </Button>
                        </div>
                      </TableCell>
                      
                      <TableCell>
                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                          {hotel._count.notifications}
                        </span>
                      </TableCell>
                      
                      <TableCell>
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                          {formatDate(hotel.createdAt)}
                        </span>
                      </TableCell>
                      
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end space-x-1">
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <Edit className="h-3 w-3" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50"
                            onClick={() => handleDeleteHotel(hotel)}
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>

          {/* Pagination */}
          {pagination.totalPages > 1 && (
            <div className="flex items-center justify-between mt-6">
              <div className="text-sm text-gray-500 dark:text-gray-400">
                Mostrando {((pagination.page - 1) * pagination.limit) + 1} a{' '}
                {Math.min(pagination.page * pagination.limit, pagination.total)} de{' '}
                {pagination.total} hoteles
              </div>
              
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handlePageChange(pagination.page - 1)}
                  disabled={!pagination.hasPrev}
                >
                  Anterior
                </Button>
                
                <div className="flex items-center space-x-1">
                  {Array.from({ length: Math.min(5, pagination.totalPages) }, (_, i) => {
                    const page = i + 1
                    return (
                      <Button
                        key={page}
                        variant={page === pagination.page ? "default" : "outline"}
                        size="sm"
                        className="w-8 h-8 p-0"
                        onClick={() => handlePageChange(page)}
                      >
                        {page}
                      </Button>
                    )
                  })}
                </div>
                
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handlePageChange(pagination.page + 1)}
                  disabled={!pagination.hasNext}
                >
                  Siguiente
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
