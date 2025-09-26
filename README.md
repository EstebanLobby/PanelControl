# 🏨 Hotel Notify Hub - Next.js Version

Sistema de gestión de notificaciones hoteleras escalable construido con Next.js 14, TypeScript y Prisma.

## 🚀 Características

- ✅ **Next.js 14** con App Router y TypeScript
- ✅ **Prisma ORM** con PostgreSQL
- ✅ **NextAuth.js** para autenticación segura
- ✅ **Tailwind CSS** + **shadcn/ui** para UI moderna
- ✅ **React Query** para gestión de estado servidor
- ✅ **Internacionalización** (ES, EN, PT)
- ✅ **Responsive Design** mobile-first
- ✅ **Dashboard** con métricas en tiempo real
- ✅ **Gestión completa** de hoteles y servicios
- ✅ **Sistema de notificaciones** Email/WhatsApp
- ✅ **Multi-tenant** preparado para escala global

## 🛠️ Stack Tecnológico

### Frontend
- **Next.js 14** - Framework React con SSR/SSG
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Componentes UI modernos
- **Lucide React** - Iconos SVG
- **Chart.js** - Gráficos interactivos
- **React Hook Form** - Formularios optimizados
- **Zod** - Validación de esquemas

### Backend
- **Next.js API Routes** - API endpoints
- **Prisma ORM** - Database toolkit
- **PostgreSQL** - Base de datos relacional
- **NextAuth.js** - Autenticación completa
- **bcryptjs** - Hashing de contraseñas

### DevTools
- **ESLint** - Linting de código
- **Prettier** - Formateo de código
- **TypeScript** - Verificación de tipos
- **Prisma Studio** - GUI para base de datos

## 📦 Instalación

### Prerrequisitos
- Node.js 18.x o superior
- PostgreSQL 14.x o superior
- npm o yarn

### Setup del Proyecto

```bash
# 1. Instalar dependencias
npm install

# 2. Configurar variables de entorno
cp .env.example .env.local
# Editar .env.local con tus configuraciones

# 3. Configurar base de datos
npm run db:push
npm run db:seed

# 4. Ejecutar en desarrollo
npm run dev
```

### Variables de Entorno

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/hotel_notify_hub"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="tu-secret-muy-seguro-aqui"

# External APIs
WEBHOOK_BASE_URL="https://automate.golobby.ai/webhook/8486e672-cf9e-4fd6-8eea-09f48babbf1a"

# Email (opcional)
EMAIL_SERVER_HOST="smtp.gmail.com"
EMAIL_SERVER_PORT=587
EMAIL_SERVER_USER="tu-email@gmail.com"
EMAIL_SERVER_PASSWORD="tu-password"
EMAIL_FROM="noreply@hotelnotifyhub.com"
```

## 🏗️ Estructura del Proyecto

```
hotel-notify-nextjs/
├── app/                    # App Router (Next.js 14)
│   ├── (auth)/            # Grupo de rutas de autenticación
│   │   ├── login/         # Página de login
│   │   └── layout.tsx     # Layout para auth
│   ├── (dashboard)/       # Grupo de rutas principales
│   │   ├── dashboard/     # Dashboard principal
│   │   ├── hotels/        # Gestión de hoteles
│   │   ├── services/      # Gestión de servicios
│   │   └── layout.tsx     # Layout principal
│   ├── api/               # API Routes
│   │   ├── auth/          # Endpoints de autenticación
│   │   ├── hotels/        # CRUD de hoteles
│   │   ├── services/      # CRUD de servicios
│   │   └── countries/     # Gestión de países
│   ├── globals.css        # Estilos globales
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Homepage
├── components/            # Componentes reutilizables
│   ├── ui/               # Componentes base (shadcn/ui)
│   ├── forms/            # Formularios específicos
│   ├── tables/           # Tablas de datos
│   ├── charts/           # Componentes de gráficos
│   └── layout/           # Componentes de layout
├── lib/                  # Utilidades y configuraciones
│   ├── auth.ts           # Configuración NextAuth
│   ├── db.ts             # Cliente Prisma
│   ├── utils.ts          # Funciones utilitarias
│   └── validations.ts    # Esquemas Zod
├── prisma/               # Schema y migraciones
│   ├── schema.prisma     # Definición de la DB
│   ├── seed.ts           # Datos iniciales
│   └── migrations/       # Migraciones de DB
├── types/                # Definiciones TypeScript
│   ├── auth.ts           # Tipos de autenticación
│   ├── hotel.ts          # Tipos de hoteles
│   └── service.ts        # Tipos de servicios
└── public/               # Assets estáticos
    ├── icons/            # Iconos personalizados
    └── images/           # Imágenes
```

## 🎯 Funcionalidades Principales

### 🏨 Gestión de Hoteles
- ✅ CRUD completo con validaciones
- ✅ Búsqueda avanzada y filtros
- ✅ Paginación server-side
- ✅ Importación masiva CSV
- ✅ Exportación de datos
- ✅ Vista de tarjetas y tabla
- ✅ Soporte multi-idioma

### ⚙️ Servicios de Notificación
- ✅ 8 tipos de servicios predefinidos
- ✅ Configuración por hotel
- ✅ Canales Email/WhatsApp
- ✅ URLs personalizables (SELF_IN)
- ✅ Estados activo/inactivo
- ✅ Historial de cambios

### 📊 Dashboard y Analytics
- ✅ Métricas en tiempo real
- ✅ Gráficos interactivos
- ✅ Filtros por fecha y región
- ✅ Exportación de reportes
- ✅ KPIs principales
- ✅ Tendencias de uso

### 🔐 Autenticación y Seguridad
- ✅ Login seguro con NextAuth
- ✅ Sesiones JWT
- ✅ Roles y permisos
- ✅ Protección de rutas
- ✅ Rate limiting
- ✅ Validación de entrada

## 🌍 Internacionalización

El sistema soporta múltiples idiomas:
- 🇪🇸 **Español** (por defecto)
- 🇺🇸 **English**
- 🇧🇷 **Português**

## 📱 Responsive Design

- ✅ **Mobile First** - Optimizado para móviles
- ✅ **Tablet** - Experiencia adaptada
- ✅ **Desktop** - Interfaz completa
- ✅ **Dark Mode** - Tema oscuro/claro

## 🚀 Deploy

### Vercel (Recomendado)
```bash
# 1. Conectar con Vercel
vercel --prod

# 2. Configurar variables de entorno en Vercel Dashboard
# 3. El deploy es automático con cada push a main
```

### Docker
```bash
# 1. Build de la imagen
docker build -t hotel-notify-hub .

# 2. Ejecutar contenedor
docker run -p 3000:3000 hotel-notify-hub
```

## 🧪 Testing

```bash
# Tests unitarios
npm run test

# Tests con coverage
npm run test:coverage

# Tests en modo watch
npm run test:watch
```

## 📈 Performance

- ✅ **SSR/SSG** - Renderizado optimizado
- ✅ **Code Splitting** - Carga bajo demanda
- ✅ **Image Optimization** - Imágenes optimizadas
- ✅ **Caching** - Estrategias de caché
- ✅ **Bundle Analysis** - Análisis de tamaño

## 🤝 Contribución

1. Fork del proyecto
2. Crear feature branch (`git checkout -b feature/nueva-funcionalidad`)
3. Commit cambios (`git commit -am 'Agregar nueva funcionalidad'`)
4. Push al branch (`git push origin feature/nueva-funcionalidad`)
5. Crear Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia GoLobby - ver archivo [LICENSE](LICENSE) para detalles.

## 🆘 Soporte

Para soporte técnico o preguntas:
- 📧 Email: esteban@golobby.com
- 💬 Slack: #hotel-notify-hub
- 📚 Docs: [Documentación completa](./docs/)

---

**¡Construido with ❤️ by Esteban Villalba para GoLobby!**
