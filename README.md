# Catalog Service

Servicio de catálogo para gestión de productos y categorías con autenticación JWT y autorización basada en roles.

## 🚀 Características

- **CRUD completo** para Productos y Categorías
- **Base de datos NoSQL** con MongoDB
- **Autenticación JWT** para operaciones de escritura
- **Autorización por roles** (requiere rol `manager` para crear, actualizar y eliminar)
- **Arquitectura modular** siguiendo principios SOLID
- **Validación de datos** con class-validator
- **TypeScript** con tipado fuerte

## 📋 Requisitos Previos

- Node.js (v18 o superior)
- MongoDB (local o remoto)
- npm o yarn

## 🔧 Instalación

1. Clonar el repositorio:
```bash
git clone <repository-url>
cd catalog-service
```

2. Instalar dependencias:
```bash
npm install
```

3. Configurar variables de entorno:
```bash
cp .env.example .env
```

Editar el archivo `.env` con tus configuraciones:
```env
MONGODB_URI=mongodb://localhost:27017/catalog-service
JWT_SECRET=your-secret-key-change-in-production
JWT_EXPIRES_IN=1h
PORT=3000
```

## 🏃 Ejecución

### Desarrollo
```bash
npm run start:dev
```

### Producción
```bash
npm run build
npm run start:prod
```

## 📚 API Endpoints

### Productos

#### Obtener todos los productos activos
```
GET /products
```

#### Obtener todos los productos (incluyendo inactivos)
```
GET /products/all
```

#### Obtener productos por categoría
```
GET /products?categoryId=<categoryId>
```

#### Obtener un producto por ID
```
GET /products/:id
```

#### Crear un producto (Requiere JWT + rol manager)
```
POST /products
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Producto ejemplo",
  "description": "Descripción del producto",
  "price": 99.99,
  "sku": "SKU-001",
  "categoryId": "categoryId",
  "imageUrl": "https://example.com/image.jpg",
  "stock": 100,
  "isActive": true
}
```

#### Actualizar un producto (Requiere JWT + rol manager)
```
PATCH /products/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "price": 89.99,
  "stock": 150
}
```

#### Eliminar un producto (Requiere JWT + rol manager)
```
DELETE /products/:id
Authorization: Bearer <token>
```

### Categorías

#### Obtener todas las categorías activas
```
GET /categories
```

#### Obtener todas las categorías (incluyendo inactivas)
```
GET /categories/all
```

#### Obtener una categoría por ID
```
GET /categories/:id
```

#### Crear una categoría (Requiere JWT + rol manager)
```
POST /categories
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Categoría ejemplo",
  "description": "Descripción de la categoría",
  "imageUrl": "https://example.com/image.jpg",
  "isActive": true
}
```

#### Actualizar una categoría (Requiere JWT + rol manager)
```
PATCH /categories/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "description": "Nueva descripción"
}
```

#### Eliminar una categoría (Requiere JWT + rol manager)
```
DELETE /categories/:id
Authorization: Bearer <token>
```

## 🔐 Autenticación

Para realizar operaciones de creación, actualización o eliminación, necesitas:

1. Un token JWT válido
2. El token debe incluir un campo `role` con valor `manager`
3. El token debe enviarse en el header `Authorization` con el formato: `Bearer <token>`

### Ejemplo de payload JWT:
```json
{
  "sub": "user-id",
  "role": "manager",
  "email": "user@example.com"
}
```

## 🏗️ Arquitectura

El proyecto sigue una arquitectura modular basada en principios SOLID:

```
src/
├── categories/          # Módulo de categorías
│   ├── dto/            # Data Transfer Objects
│   ├── schemas/        # Esquemas de MongoDB
│   ├── categories.controller.ts
│   ├── categories.service.ts
│   └── categories.module.ts
├── products/           # Módulo de productos
│   ├── dto/            # Data Transfer Objects
│   ├── schemas/        # Esquemas de MongoDB
│   ├── products.controller.ts
│   ├── products.service.ts
│   └── products.module.ts
├── common/             # Recursos compartidos
│   ├── decorators/     # Decoradores personalizados
│   ├── guards/         # Guards de autenticación y autorización
│   └── interfaces/     # Interfaces TypeScript
├── config/             # Configuraciones
└── app.module.ts       # Módulo principal
```

### Principios SOLID aplicados:

- **Single Responsibility**: Cada clase tiene una única responsabilidad
- **Open/Closed**: Extensible mediante módulos sin modificar código existente
- **Liskov Substitution**: Interfaces bien definidas
- **Interface Segregation**: Interfaces específicas y pequeñas
- **Dependency Inversion**: Dependencias inyectadas mediante decoradores

## 🧪 Testing

```bash
# Tests unitarios
npm run test

# Tests e2e
npm run test:e2e

# Coverage
npm run test:cov
```

## 📝 Scripts Disponibles

- `npm run build` - Compilar el proyecto
- `npm run start` - Iniciar en modo producción
- `npm run start:dev` - Iniciar en modo desarrollo con hot-reload
- `npm run start:debug` - Iniciar en modo debug
- `npm run lint` - Ejecutar linter
- `npm run format` - Formatear código con Prettier

## 📖 Documentación Adicional

Ver la carpeta `docs/` para:
- Diagramas de secuencia
- Documentación de arquitectura
- Guías de desarrollo

## 🤝 Contribución

1. Crear una rama para tu feature
2. Realizar tus cambios
3. Ejecutar tests y linter
4. Crear un Pull Request

## 📄 Licencia

Este proyecto es privado y no tiene licencia pública.
