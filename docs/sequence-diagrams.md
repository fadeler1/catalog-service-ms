# Diagramas de Secuencia

Este documento contiene los diagramas de secuencia que describen el flujo de las principales operaciones del servicio de catálogo.

## 1. Crear Producto (Con Autenticación)

```mermaid
sequenceDiagram
    participant Client
    participant Controller
    participant JwtAuthGuard
    participant RolesGuard
    participant Service
    participant CategoryService
    participant MongoDB

    Client->>Controller: POST /products (con JWT token)
    Controller->>JwtAuthGuard: Verificar token
    JwtAuthGuard->>JwtAuthGuard: Validar y decodificar JWT
    alt Token inválido
        JwtAuthGuard-->>Client: 401 Unauthorized
    else Token válido
        JwtAuthGuard->>RolesGuard: Verificar rol
        RolesGuard->>RolesGuard: Validar rol = "manager"
        alt Rol incorrecto
            RolesGuard-->>Client: 403 Forbidden
        else Rol correcto
            RolesGuard->>Controller: Continuar
            Controller->>Service: create(createProductDto)
            alt categoryId proporcionado
                Service->>CategoryService: findOne(categoryId)
                CategoryService->>MongoDB: Buscar categoría
                MongoDB-->>CategoryService: Categoría encontrada/no encontrada
                alt Categoría no existe
                    CategoryService-->>Service: NotFoundException
                    Service-->>Controller: BadRequestException
                    Controller-->>Client: 400 Bad Request
                end
            end
            Service->>MongoDB: Crear producto
            MongoDB-->>Service: Producto creado
            Service-->>Controller: Producto
            Controller-->>Client: 201 Created + Producto
        end
    end
```

## 2. Obtener Productos (Sin Autenticación)

```mermaid
sequenceDiagram
    participant Client
    participant Controller
    participant Service
    participant MongoDB

    Client->>Controller: GET /products
    Controller->>Service: findAll()
    Service->>MongoDB: Buscar productos activos
    MongoDB-->>Service: Lista de productos
    Service-->>Controller: Productos[]
    Controller-->>Client: 200 OK + Productos[]
```

## 3. Actualizar Categoría (Con Autenticación)

```mermaid
sequenceDiagram
    participant Client
    participant Controller
    participant JwtAuthGuard
    participant RolesGuard
    participant Service
    participant MongoDB

    Client->>Controller: PATCH /categories/:id (con JWT token)
    Controller->>JwtAuthGuard: Verificar token
    JwtAuthGuard->>JwtAuthGuard: Validar y decodificar JWT
    alt Token inválido
        JwtAuthGuard-->>Client: 401 Unauthorized
    else Token válido
        JwtAuthGuard->>RolesGuard: Verificar rol
        RolesGuard->>RolesGuard: Validar rol = "manager"
        alt Rol incorrecto
            RolesGuard-->>Client: 403 Forbidden
        else Rol correcto
            RolesGuard->>Controller: Continuar
            Controller->>Service: update(id, updateCategoryDto)
            Service->>MongoDB: Buscar y actualizar categoría
            MongoDB-->>Service: Categoría actualizada/no encontrada
            alt Categoría no encontrada
                Service-->>Controller: NotFoundException
                Controller-->>Client: 404 Not Found
            else Categoría actualizada
                Service-->>Controller: Categoría
                Controller-->>Client: 200 OK + Categoría
            end
        end
    end
```

## 4. Eliminar Producto (Con Autenticación)

```mermaid
sequenceDiagram
    participant Client
    participant Controller
    participant JwtAuthGuard
    participant RolesGuard
    participant Service
    participant MongoDB

    Client->>Controller: DELETE /products/:id (con JWT token)
    Controller->>JwtAuthGuard: Verificar token
    JwtAuthGuard->>JwtAuthGuard: Validar y decodificar JWT
    alt Token inválido
        JwtAuthGuard-->>Client: 401 Unauthorized
    else Token válido
        JwtAuthGuard->>RolesGuard: Verificar rol
        RolesGuard->>RolesGuard: Validar rol = "manager"
        alt Rol incorrecto
            RolesGuard-->>Client: 403 Forbidden
        else Rol correcto
            RolesGuard->>Controller: Continuar
            Controller->>Service: remove(id)
            Service->>MongoDB: Eliminar producto
            MongoDB-->>Service: Resultado
            alt Producto no encontrado
                Service-->>Controller: NotFoundException
                Controller-->>Client: 404 Not Found
            else Producto eliminado
                Service-->>Controller: void
                Controller-->>Client: 200 OK
            end
        end
    end
```

## 5. Obtener Productos por Categoría

```mermaid
sequenceDiagram
    participant Client
    participant Controller
    participant Service
    participant CategoryService
    participant MongoDB

    Client->>Controller: GET /products?categoryId=xxx
    Controller->>Service: findByCategory(categoryId)
    Service->>CategoryService: findOne(categoryId)
    CategoryService->>MongoDB: Buscar categoría
    MongoDB-->>CategoryService: Categoría encontrada/no encontrada
    alt Categoría no existe
        CategoryService-->>Service: NotFoundException
        Service-->>Controller: BadRequestException
        Controller-->>Client: 400 Bad Request
    else Categoría existe
        Service->>MongoDB: Buscar productos por categoryId
        MongoDB-->>Service: Lista de productos
        Service-->>Controller: Productos[]
        Controller-->>Client: 200 OK + Productos[]
    end
```

## 6. Flujo de Validación de DTOs

```mermaid
sequenceDiagram
    participant Client
    participant ValidationPipe
    participant Controller
    participant Service

    Client->>ValidationPipe: Request con body
    ValidationPipe->>ValidationPipe: Validar DTOs (class-validator)
    alt Validación falla
        ValidationPipe-->>Client: 400 Bad Request + Errores
    else Validación exitosa
        ValidationPipe->>Controller: DTO validado
        Controller->>Service: Método del servicio
        Service-->>Controller: Resultado
        Controller-->>Client: Response
    end
```

## Notas sobre los Diagramas

- **JwtAuthGuard**: Verifica que el token JWT sea válido y lo decodifica
- **RolesGuard**: Verifica que el usuario tenga el rol requerido (`manager`)
- **ValidationPipe**: Valida automáticamente los DTOs usando class-validator
- **MongoDB**: Representa la base de datos MongoDB donde se almacenan los datos
- Los endpoints de lectura (GET) no requieren autenticación
- Los endpoints de escritura (POST, PATCH, DELETE) requieren JWT + rol `manager`
