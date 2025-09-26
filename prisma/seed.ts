import { PrismaClient, UserRole, Language, NotificationChannel, NotificationStatus } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Iniciando seed de la base de datos...')

  // =============================================
  // 1. Crear países de LATAM
  // =============================================
  console.log('📍 Creando países...')
  
  const countries = await Promise.all([
    prisma.country.upsert({
      where: { abbreviation: 'AR' },
      update: {},
      create: {
        name: 'Argentina',
        abbreviation: 'AR',
        region: 'LATAM',
        active: true,
      },
    }),
    prisma.country.upsert({
      where: { abbreviation: 'BO' },
      update: {},
      create: {
        name: 'Bolivia',
        abbreviation: 'BO',
        region: 'LATAM',
        active: true,
      },
    }),
    prisma.country.upsert({
      where: { abbreviation: 'BR' },
      update: {},
      create: {
        name: 'Brasil',
        abbreviation: 'BR',
        region: 'LATAM',
        active: true,
      },
    }),
    prisma.country.upsert({
      where: { abbreviation: 'CL' },
      update: {},
      create: {
        name: 'Chile',
        abbreviation: 'CL',
        region: 'LATAM',
        active: true,
      },
    }),
    prisma.country.upsert({
      where: { abbreviation: 'CO' },
      update: {},
      create: {
        name: 'Colombia',
        abbreviation: 'CO',
        region: 'LATAM',
        active: true,
      },
    }),
    prisma.country.upsert({
      where: { abbreviation: 'CR' },
      update: {},
      create: {
        name: 'Costa Rica',
        abbreviation: 'CR',
        region: 'LATAM',
        active: true,
      },
    }),
    prisma.country.upsert({
      where: { abbreviation: 'EC' },
      update: {},
      create: {
        name: 'Ecuador',
        abbreviation: 'EC',
        region: 'LATAM',
        active: true,
      },
    }),
    prisma.country.upsert({
      where: { abbreviation: 'GT' },
      update: {},
      create: {
        name: 'Guatemala',
        abbreviation: 'GT',
        region: 'LATAM',
        active: true,
      },
    }),
    prisma.country.upsert({
      where: { abbreviation: 'MX' },
      update: {},
      create: {
        name: 'México',
        abbreviation: 'MX',
        region: 'LATAM',
        active: true,
      },
    }),
    prisma.country.upsert({
      where: { abbreviation: 'PA' },
      update: {},
      create: {
        name: 'Panamá',
        abbreviation: 'PA',
        region: 'LATAM',
        active: true,
      },
    }),
    prisma.country.upsert({
      where: { abbreviation: 'PE' },
      update: {},
      create: {
        name: 'Perú',
        abbreviation: 'PE',
        region: 'LATAM',
        active: true,
      },
    }),
    prisma.country.upsert({
      where: { abbreviation: 'UY' },
      update: {},
      create: {
        name: 'Uruguay',
        abbreviation: 'UY',
        region: 'LATAM',
        active: true,
      },
    }),
    prisma.country.upsert({
      where: { abbreviation: 'VE' },
      update: {},
      create: {
        name: 'Venezuela',
        abbreviation: 'VE',
        region: 'LATAM',
        active: true,
      },
    }),
  ])

  console.log(`✅ Creados ${countries.length} países`)

  // =============================================
  // 2. Crear servicios predefinidos
  // =============================================
  console.log('⚙️ Creando servicios...')
  
  const services = await Promise.all([
    prisma.service.upsert({
      where: { serviceCode: 'BOENGINE' },
      update: {},
      create: {
        serviceCode: 'BOENGINE',
        serviceName: 'Nuevas Reservas Motor Web',
        description: 'Notificaciones de reservas nuevas desde el motor de reservas web',
        active: true,
      },
    }),
    prisma.service.upsert({
      where: { serviceCode: 'CHECKOUT' },
      update: {},
      create: {
        serviceCode: 'CHECKOUT',
        serviceName: 'Check-out Automático',
        description: 'Notificaciones de check-out automático y facturación',
        active: true,
      },
    }),
    prisma.service.upsert({
      where: { serviceCode: 'MAINTENANCE' },
      update: {},
      create: {
        serviceCode: 'MAINTENANCE',
        serviceName: 'Mantenimiento Habitaciones',
        description: 'Alertas de mantenimiento y limpieza de habitaciones',
        active: true,
      },
    }),
    prisma.service.upsert({
      where: { serviceCode: 'PAYMENT' },
      update: {},
      create: {
        serviceCode: 'PAYMENT',
        serviceName: 'Pagos Pendientes',
        description: 'Notificaciones de pagos pendientes y recordatorios',
        active: true,
      },
    }),
    prisma.service.upsert({
      where: { serviceCode: 'SELF_IN' },
      update: {},
      create: {
        serviceCode: 'SELF_IN',
        serviceName: 'Self Check-in',
        description: 'Sistema de auto check-in con URL personalizable',
        active: true,
      },
    }),
    prisma.service.upsert({
      where: { serviceCode: 'WL' },
      update: {},
      create: {
        serviceCode: 'WL',
        serviceName: 'Waitlist',
        description: 'Lista de espera para reservas',
        active: true,
      },
    }),
    prisma.service.upsert({
      where: { serviceCode: 'LATE_IN' },
      update: {},
      create: {
        serviceCode: 'LATE_IN',
        serviceName: 'Late Check-in',
        description: 'Notificaciones de check-in tardío',
        active: true,
      },
    }),
    prisma.service.upsert({
      where: { serviceCode: 'LATE_OUT' },
      update: {},
      create: {
        serviceCode: 'LATE_OUT',
        serviceName: 'Late Check-out',
        description: 'Notificaciones de check-out tardío',
        active: true,
      },
    }),
    prisma.service.upsert({
      where: { serviceCode: 'BL' },
      update: {},
      create: {
        serviceCode: 'BL',
        serviceName: 'Blacklist',
        description: 'Sistema de lista negra de huéspedes',
        active: true,
      },
    }),
  ])

  console.log(`✅ Creados ${services.length} servicios`)

  // =============================================
  // 3. Crear usuario administrador
  // =============================================
  console.log('👤 Creando usuario administrador...')

  const hashedPassword = await bcrypt.hash('admin123', 12)
  
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@hotelnotifyhub.com' },
    update: {},
    create: {
      email: 'admin@hotelnotifyhub.com',
      name: 'Administrador',
      role: UserRole.ADMIN,
      active: true,
    },
  })

  console.log(`✅ Usuario administrador creado: ${adminUser.email}`)

  // =============================================
  // 4. Crear hoteles de ejemplo
  // =============================================
  console.log('🏨 Creando hoteles de ejemplo...')

  const argentinaCountry = countries.find(c => c.abbreviation === 'AR')!
  const brasilCountry = countries.find(c => c.abbreviation === 'BR')!
  const chileCountry = countries.find(c => c.abbreviation === 'CL')!
  const colombiaCountry = countries.find(c => c.abbreviation === 'CO')!
  const mexicoCountry = countries.find(c => c.abbreviation === 'MX')!

  const hotels = await Promise.all([
    prisma.hotel.upsert({
      where: { hotelCode: 'grand-plaza' },
      update: {},
      create: {
        hotelCode: 'grand-plaza',
        hotelName: 'Grand Plaza Hotel',
        email: 'reservas@grandplaza.com',
        phone: '+541123456789',
        language: Language.ES,
        active: true,
        countryId: argentinaCountry.id,
        createdById: adminUser.id,
      },
    }),
    prisma.hotel.upsert({
      where: { hotelCode: 'beach-resort' },
      update: {},
      create: {
        hotelCode: 'beach-resort',
        hotelName: 'Beach Resort & Spa',
        email: 'info@beachresort.com.br',
        phone: '+5511987654321',
        language: Language.PT,
        active: true,
        countryId: brasilCountry.id,
        createdById: adminUser.id,
      },
    }),
    prisma.hotel.upsert({
      where: { hotelCode: 'mountain-lodge' },
      update: {},
      create: {
        hotelCode: 'mountain-lodge',
        hotelName: 'Mountain Lodge',
        email: 'contacto@mountainlodge.cl',
        phone: '+56912345678',
        language: Language.ES,
        active: true,
        countryId: chileCountry.id,
        createdById: adminUser.id,
      },
    }),
    prisma.hotel.upsert({
      where: { hotelCode: 'urban-suites' },
      update: {},
      create: {
        hotelCode: 'urban-suites',
        hotelName: 'Urban Suites',
        email: 'gerencia@urbansuites.co',
        phone: '+573001234567',
        language: Language.ES,
        active: true,
        countryId: colombiaCountry.id,
        createdById: adminUser.id,
      },
    }),
    prisma.hotel.upsert({
      where: { hotelCode: 'maya-palace' },
      update: {},
      create: {
        hotelCode: 'maya-palace',
        hotelName: 'Maya Palace',
        email: 'reservaciones@mayapalace.mx',
        phone: '+525512345678',
        language: Language.ES,
        active: true,
        countryId: mexicoCountry.id,
        createdById: adminUser.id,
      },
    }),
  ])

  console.log(`✅ Creados ${hotels.length} hoteles`)

  // =============================================
  // 5. Asignar servicios a hoteles
  // =============================================
  console.log('🔗 Asignando servicios a hoteles...')

  const boengineService = services.find(s => s.serviceCode === 'BOENGINE')!
  const checkoutService = services.find(s => s.serviceCode === 'CHECKOUT')!
  const selfInService = services.find(s => s.serviceCode === 'SELF_IN')!
  const maintenanceService = services.find(s => s.serviceCode === 'MAINTENANCE')!

  const hotelServices = await Promise.all([
    // Grand Plaza Hotel - BOENGINE y CHECKOUT
    prisma.hotelService.upsert({
      where: {
        hotelId_serviceId: {
          hotelId: hotels[0].id,
          serviceId: boengineService.id,
        },
      },
      update: {},
      create: {
        hotelId: hotels[0].id,
        serviceId: boengineService.id,
        sendByEmail: true,
        sendByWhatsapp: false,
        active: true,
      },
    }),
    prisma.hotelService.upsert({
      where: {
        hotelId_serviceId: {
          hotelId: hotels[0].id,
          serviceId: checkoutService.id,
        },
      },
      update: {},
      create: {
        hotelId: hotels[0].id,
        serviceId: checkoutService.id,
        sendByEmail: true,
        sendByWhatsapp: true,
        active: true,
      },
    }),
    
    // Beach Resort - SELF_IN con URL
    prisma.hotelService.upsert({
      where: {
        hotelId_serviceId: {
          hotelId: hotels[1].id,
          serviceId: selfInService.id,
        },
      },
      update: {},
      create: {
        hotelId: hotels[1].id,
        serviceId: selfInService.id,
        sendByEmail: true,
        sendByWhatsapp: true,
        statusIn: true,
        selfInUrl: 'https://beachresort.com.br/checkin',
        active: true,
      },
    }),
    
    // Mountain Lodge - MAINTENANCE
    prisma.hotelService.upsert({
      where: {
        hotelId_serviceId: {
          hotelId: hotels[2].id,
          serviceId: maintenanceService.id,
        },
      },
      update: {},
      create: {
        hotelId: hotels[2].id,
        serviceId: maintenanceService.id,
        sendByEmail: true,
        sendByWhatsapp: false,
        active: true,
      },
    }),
    
    // Urban Suites - BOENGINE
    prisma.hotelService.upsert({
      where: {
        hotelId_serviceId: {
          hotelId: hotels[3].id,
          serviceId: boengineService.id,
        },
      },
      update: {},
      create: {
        hotelId: hotels[3].id,
        serviceId: boengineService.id,
        sendByEmail: true,
        sendByWhatsapp: true,
        active: true,
      },
    }),
    
    // Maya Palace - SELF_IN
    prisma.hotelService.upsert({
      where: {
        hotelId_serviceId: {
          hotelId: hotels[4].id,
          serviceId: selfInService.id,
        },
      },
      update: {},
      create: {
        hotelId: hotels[4].id,
        serviceId: selfInService.id,
        sendByEmail: true,
        sendByWhatsapp: false,
        statusIn: false,
        selfInUrl: 'https://mayapalace.mx/auto-checkin',
        active: true,
      },
    }),
  ])

  console.log(`✅ Creadas ${hotelServices.length} asignaciones de servicios`)

  // =============================================
  // 6. Crear notificaciones de ejemplo
  // =============================================
  console.log('📧 Creando notificaciones de ejemplo...')

  const notifications = await Promise.all([
    prisma.notification.create({
      data: {
        hotelId: hotels[0].id,
        hotelServiceId: hotelServices[0].id,
        channel: NotificationChannel.EMAIL,
        status: NotificationStatus.SENT,
        message: 'Nueva reserva recibida desde el motor web',
        sentAt: new Date(Date.now() - 1000 * 60 * 60 * 2), // Hace 2 horas
      },
    }),
    prisma.notification.create({
      data: {
        hotelId: hotels[1].id,
        hotelServiceId: hotelServices[2].id,
        channel: NotificationChannel.WHATSAPP,
        status: NotificationStatus.DELIVERED,
        message: 'Enlace de auto check-in enviado',
        sentAt: new Date(Date.now() - 1000 * 60 * 30), // Hace 30 minutos
      },
    }),
    prisma.notification.create({
      data: {
        hotelId: hotels[2].id,
        hotelServiceId: hotelServices[3].id,
        channel: NotificationChannel.EMAIL,
        status: NotificationStatus.PENDING,
        message: 'Solicitud de mantenimiento habitación 205',
      },
    }),
  ])

  console.log(`✅ Creadas ${notifications.length} notificaciones`)

  // =============================================
  // 7. Crear métricas del dashboard
  // =============================================
  console.log('📊 Creando métricas del dashboard...')

  const today = new Date()
  const yesterday = new Date(today.getTime() - 24 * 60 * 60 * 1000)
  const twoDaysAgo = new Date(today.getTime() - 2 * 24 * 60 * 60 * 1000)

  const metrics = await Promise.all([
    // Métricas de hoy
    prisma.dashboardMetric.upsert({
      where: {
        date_metric: {
          date: today,
          metric: 'total_hotels',
        },
      },
      update: {},
      create: {
        date: today,
        metric: 'total_hotels',
        value: hotels.length,
      },
    }),
    prisma.dashboardMetric.upsert({
      where: {
        date_metric: {
          date: today,
          metric: 'total_notifications',
        },
      },
      update: {},
      create: {
        date: today,
        metric: 'total_notifications',
        value: 45,
      },
    }),
    prisma.dashboardMetric.upsert({
      where: {
        date_metric: {
          date: today,
          metric: 'success_rate',
        },
      },
      update: {},
      create: {
        date: today,
        metric: 'success_rate',
        value: 94.5,
      },
    }),
    
    // Métricas de ayer
    prisma.dashboardMetric.upsert({
      where: {
        date_metric: {
          date: yesterday,
          metric: 'total_notifications',
        },
      },
      update: {},
      create: {
        date: yesterday,
        metric: 'total_notifications',
        value: 38,
      },
    }),
    
    // Métricas de hace 2 días
    prisma.dashboardMetric.upsert({
      where: {
        date_metric: {
          date: twoDaysAgo,
          metric: 'total_notifications',
        },
      },
      update: {},
      create: {
        date: twoDaysAgo,
        metric: 'total_notifications',
        value: 52,
      },
    }),
  ])

  console.log(`✅ Creadas ${metrics.length} métricas`)

  console.log('🎉 ¡Seed completado exitosamente!')
  console.log('\n📋 Resumen:')
  console.log(`   • ${countries.length} países creados`)
  console.log(`   • ${services.length} servicios creados`)
  console.log(`   • 1 usuario administrador creado`)
  console.log(`   • ${hotels.length} hoteles de ejemplo creados`)
  console.log(`   • ${hotelServices.length} asignaciones de servicios creadas`)
  console.log(`   • ${notifications.length} notificaciones de ejemplo creadas`)
  console.log(`   • ${metrics.length} métricas del dashboard creadas`)
  console.log('\n🔑 Credenciales de acceso:')
  console.log('   Email: admin@hotelnotifyhub.com')
  console.log('   Password: admin123')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error('❌ Error durante el seed:', e)
    await prisma.$disconnect()
    process.exit(1)
  })
