# Arquitectura del Servicio de Catálogo

## Visión General

El servicio de catálogo está construido con NestJS siguiendo principios SOLID y una arquitectura modular que permite escalabilidad y mantenibilidad.

## Estructura de Directorios

```
src/
├── app.module.ts              # Módulo raíz de la aplicación
├── main.ts                    # Punto de entrada de la aplicación
├── config/                    # Configuraciones
│   ├── database.config.ts     # Configuración de MongoDB
│   └── jwt.config.ts          # Configuración de JWT
├── common/                    # Recursos compartidos
│   ├── decorators/            # Decoradores personalizados
│   │   ├── roles.decorator.ts # Decorador para roles
│   │   └── current-user.decorator.ts
│   ├── guards/                # Guards de seguridad
│   │   ├── jwt-auth.guard.ts  # Guard de autenticación JWT
│   │   └── roles.guard.ts     # Guard de autorización por roles
│   └── interfaces/            # Interfaces TypeScript
│       └── user.interface.ts
├── products/                  # Módulo de productos
│   ├── dto/                   # Data Transfer Objects
│   │   ├── create-product.dto.ts
│   │   └── update-product.dto.ts
│   ├── schemas/               # Esquemas de MongoDB
│   │   └── product.schema.ts
│   ├── products.controller.ts # Controlador REST
│   ├── products.service.ts    # Lógica de negocio
│   └── products.module.ts     # Módulo de productos
└── categories/                # Módulo de categorías
    ├── dto/                   # Data Transfer Objects
    │   ├── create-category.dto.ts
    │   └── update-category.dto.ts
    ├── schemas/               # Esquemas de MongoDB
    │   └── category.schema.ts
    ├── categories.controller.ts
    ├── categories.service.ts
    └── categories.module.ts
```

## Capas de la Aplicación

### 1. Capa de Presentación (Controllers)

Los controladores manejan las peticiones HTTP y las respuestas. Son responsables de:
- Validar la estructura de las peticiones
- Aplicar guards de autenticación y autorización
- Llamar a los servicios apropiados
- Formatear las respuestas

**Ejemplo:**
```typescript
@Controller('products')
export class ProductsController {
  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('manager')
  create(@Body() createProductDto: CreateProductDto) {
    return this.productsService.create(createProductDto);
  }
}
```

### 2. Capa de Lógica de Negocio (Services)

Los servicios contienen la lógica de negocio y la interacción con la base de datos. Son responsables de:
- Validar reglas de negocio
- Interactuar con MongoDB a través de Mongoose
- Manejar excepciones de negocio
- Coordinar entre diferentes servicios si es necesario

**Ejemplo:**
```typescript
@Injectable()
export class ProductsService {
  async create(createProductDto: CreateProductDto): Promise<Product> {
    if (createProductDto.categoryId) {
      await this.validateCategory(createProductDto.categoryId);
    }
    const createdProduct = new this.productModel(createProductDto);
    return await createdProduct.save();
  }
}
```

### 3. Capa de Datos (Schemas)

Los esquemas definen la estructura de los documentos en MongoDB. Son responsables de:
- Definir la estructura de los datos
- Validar tipos de datos
- Definir índices y relaciones

**Ejemplo:**
```typescript
@Schema({ timestamps: true })
export class Product {
  @Prop({ required: true })
  name: string;
  
  @Prop({ required: true })
  price: number;
}
```

### 4. Capa de Transferencia de Datos (DTOs)

Los DTOs definen la estructura de los datos que se transfieren entre capas. Son responsables de:
- Validar datos de entrada
- Transformar datos
- Documentar la API

**Ejemplo:**
```typescript
export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  name: string;
  
  @IsNumber()
  @Min(0)
  price: number;
}
```

## Seguridad

### Autenticación JWT

La autenticación se realiza mediante tokens JWT:
- El token se envía en el header `Authorization: Bearer <token>`
- El `JwtAuthGuard` valida y decodifica el token
- La información del usuario se almacena en `request.user`

### Autorización por Roles

La autorización se basa en roles:
- El decorador `@Roles('manager')` especifica los roles requeridos
- El `RolesGuard` verifica que el usuario tenga el rol necesario
- Solo usuarios con rol `manager` pueden crear, actualizar o eliminar

## Principios SOLID Aplicados

### Single Responsibility Principle (SRP)

Cada clase tiene una única responsabilidad:
- **Controllers**: Manejar peticiones HTTP
- **Services**: Lógica de negocio
- **Guards**: Autenticación y autorización
- **DTOs**: Validación de datos

### Open/Closed Principle (OCP)

El sistema es extensible sin modificar código existente:
- Nuevos módulos se agregan sin modificar módulos existentes
- Guards y decoradores son reutilizables
- Servicios pueden extenderse mediante herencia o composición

### Liskov Substitution Principle (LSP)

Las interfaces están bien definidas:
- Los servicios implementan contratos claros
- Los DTOs extienden de clases base cuando es apropiado
- Los guards implementan la interfaz `CanActivate`

### Interface Segregation Principle (ISP)

Las interfaces son específicas y pequeñas:
- `IUser` define solo lo necesario para autenticación
- Cada DTO es específico para su caso de uso
- No hay interfaces "gordas" con métodos no utilizados

### Dependency Inversion Principle (DIP)

Las dependencias se inyectan:
- Los servicios dependen de abstracciones (Model de Mongoose)
- Los guards dependen de servicios inyectados
- La configuración se inyecta mediante `ConfigService`

## Flujo de Datos

1. **Cliente** → Envía petición HTTP
2. **ValidationPipe** → Valida el DTO
3. **Guards** → Verifican autenticación/autorización (si aplica)
4. **Controller** → Recibe la petición y llama al servicio
5. **Service** → Ejecuta lógica de negocio
6. **MongoDB** → Almacena/recupera datos
7. **Service** → Retorna resultado
8. **Controller** → Formatea respuesta
9. **Cliente** → Recibe respuesta

## Configuración

### Variables de Entorno

El sistema utiliza variables de entorno para configuración:
- `MONGODB_URI`: URI de conexión a MongoDB
- `JWT_SECRET`: Secreto para firmar tokens JWT
- `JWT_EXPIRES_IN`: Tiempo de expiración de tokens
- `PORT`: Puerto del servidor

### Configuración Modular

Las configuraciones se organizan en archivos separados:
- `database.config.ts`: Configuración de base de datos
- `jwt.config.ts`: Configuración de JWT

## Validación

La validación se realiza en múltiples capas:

1. **DTOs**: Validación de estructura y tipos usando `class-validator`
2. **Schemas**: Validación a nivel de base de datos con Mongoose
3. **Services**: Validación de reglas de negocio

## Manejo de Errores

Los errores se manejan de forma consistente:
- **NotFoundException**: Recurso no encontrado (404)
- **BadRequestException**: Datos inválidos (400)
- **UnauthorizedException**: No autenticado (401)
- **ForbiddenException**: No autorizado (403)

## Escalabilidad

El diseño modular permite:
- Agregar nuevos módulos fácilmente
- Escalar servicios independientemente
- Reutilizar componentes comunes
- Mantener bajo acoplamiento entre módulos
