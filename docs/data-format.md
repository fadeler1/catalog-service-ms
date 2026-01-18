# Formato de Datos - Categorías y Productos Farmacéuticos/Dermocosméticos

Este documento describe el formato esperado para las categorías y productos del catálogo farmacéutico.

## 📦 Categorías

### Estructura de Categoría

```json
{
  "name": "Analgésicos",
  "description": "Medicamentos para el alivio del dolor",
  "type": "farmaceutico",
  "code": "CAT-001",
  "imageUrl": "https://example.com/images/analgesicos.jpg",
  "isActive": true
}
```

### Campos Requeridos

- **name** (string, requerido): Nombre de la categoría (único)
- **type** (enum, requerido): Tipo de categoría
  - `"farmaceutico"` - Para productos farmacéuticos
  - `"dermocosmetico"` - Para productos dermocosméticos

### Campos Opcionales

- **description** (string): Descripción de la categoría
- **code** (string): Código único de la categoría
- **imageUrl** (string): URL de la imagen de la categoría
- **isActive** (boolean, default: true): Indica si la categoría está activa

### Ejemplos de Categorías

#### Categoría Farmacéutica
```json
{
  "name": "Antibióticos",
  "description": "Medicamentos antibacterianos",
  "type": "farmaceutico",
  "code": "FARM-ANT-001",
  "isActive": true
}
```

#### Categoría Dermocosmética
```json
{
  "name": "Protectores Solares",
  "description": "Productos para protección solar",
  "type": "dermocosmetico",
  "code": "DERMO-SOL-001",
  "isActive": true
}
```

## 💊 Productos

### Estructura de Producto

```json
{
  "name": "Paracetamol 500mg",
  "description": "Analgésico y antipirético",
  "price": 15.50,
  "sku": "SKU-PAR-500",
  "categoryId": "507f1f77bcf86cd799439011",
  "activeIngredient": "Paracetamol",
  "laboratory": "Laboratorio XYZ",
  "sanitaryRegistration": "RS-12345-2024",
  "presentation": "Tabletas",
  "dosage": "500mg",
  "administrationRoute": "Oral",
  "expirationDate": "2025-12-31T00:00:00.000Z",
  "batchNumber": "LOTE-2024-001",
  "imageUrl": "https://example.com/images/paracetamol.jpg",
  "stock": 150,
  "barcode": "1234567890123",
  "isActive": true
}
```

### Campos Requeridos

- **name** (string, requerido): Nombre del producto
- **price** (number, requerido, mínimo 0): Precio del producto

### Campos Opcionales

#### Información Básica
- **description** (string): Descripción del producto
- **sku** (string): Código SKU único del producto
- **categoryId** (string, ObjectId): ID de la categoría a la que pertenece
- **imageUrl** (string): URL de la imagen del producto
- **stock** (number, default: 0, mínimo 0): Cantidad en stock
- **barcode** (string): Código de barras del producto
- **isActive** (boolean, default: true): Indica si el producto está activo

#### Información Farmacéutica/Dermocosmética
- **activeIngredient** (string): Principio activo del producto
  - Ejemplo: "Paracetamol", "Ibuprofeno", "Ácido Hialurónico"
  
- **laboratory** (string): Laboratorio o fabricante
  - Ejemplo: "Laboratorio ABC", "Pfizer", "Roche"
  
- **sanitaryRegistration** (string): Número de registro sanitario
  - Ejemplo: "RS-12345-2024", "INVIMA-2024-001"
  
- **presentation** (string): Forma de presentación
  - Ejemplos: "Tabletas", "Cápsulas", "Crema", "Gel", "Jarabe", "Ampollas"
  
- **dosage** (string): Dosis o concentración
  - Ejemplos: "500mg", "10ml", "1%", "50mg/ml"
  
- **administrationRoute** (string): Vía de administración
  - Ejemplos: "Oral", "Tópico", "Intramuscular", "Intravenoso", "Sublingual"
  
- **expirationDate** (string, ISO 8601): Fecha de vencimiento
  - Formato: "YYYY-MM-DDTHH:mm:ss.sssZ"
  - Ejemplo: "2025-12-31T00:00:00.000Z"
  
- **batchNumber** (string): Número de lote
  - Ejemplo: "LOTE-2024-001", "BATCH-2024-ABC"

### Ejemplos de Productos

#### Producto Farmacéutico
```json
{
  "name": "Ibuprofeno 400mg",
  "description": "Antiinflamatorio no esteroideo",
  "price": 18.75,
  "sku": "SKU-IBU-400",
  "categoryId": "507f1f77bcf86cd799439011",
  "activeIngredient": "Ibuprofeno",
  "laboratory": "Laboratorio Farmacéutico ABC",
  "sanitaryRegistration": "RS-54321-2024",
  "presentation": "Tabletas recubiertas",
  "dosage": "400mg",
  "administrationRoute": "Oral",
  "expirationDate": "2026-06-30T00:00:00.000Z",
  "batchNumber": "LOTE-2024-042",
  "stock": 200,
  "barcode": "7891234567890",
  "isActive": true
}
```

#### Producto Dermocosmético
```json
{
  "name": "Crema Hidratante con Ácido Hialurónico",
  "description": "Hidratación intensa para piel seca",
  "price": 45.90,
  "sku": "SKU-CREM-HIAL-001",
  "categoryId": "507f1f77bcf86cd799439012",
  "activeIngredient": "Ácido Hialurónico",
  "laboratory": "Laboratorio Dermocosmético XYZ",
  "sanitaryRegistration": "RS-98765-2024",
  "presentation": "Crema",
  "dosage": "2%",
  "administrationRoute": "Tópico",
  "expirationDate": "2026-12-31T00:00:00.000Z",
  "batchNumber": "LOTE-2024-100",
  "stock": 80,
  "barcode": "7899876543210",
  "isActive": true
}
```

## 🔍 Consultas Disponibles

### Categorías

- `GET /categories` - Obtener todas las categorías activas
- `GET /categories?type=farmaceutico` - Filtrar por tipo farmacéutico
- `GET /categories?type=dermocosmetico` - Filtrar por tipo dermocosmético
- `GET /categories/all` - Obtener todas las categorías (incluyendo inactivas)
- `GET /categories/:id` - Obtener una categoría por ID

### Productos

- `GET /products` - Obtener todos los productos activos
- `GET /products?categoryId=xxx` - Filtrar productos por categoría
- `GET /products/all` - Obtener todos los productos (incluyendo inactivos)
- `GET /products/:id` - Obtener un producto por ID

## 📝 Notas Importantes

1. **SKU**: Debe ser único si se proporciona. Se recomienda usar un formato consistente (ej: "SKU-TIPO-CODIGO")

2. **categoryId**: Debe ser un ObjectId válido de MongoDB. Asegúrate de que la categoría exista antes de crear el producto.

3. **expirationDate**: Debe enviarse como string en formato ISO 8601. El sistema lo convertirá automáticamente a Date.

4. **price**: Debe ser un número positivo. Se recomienda usar 2 decimales para representar moneda.

5. **stock**: Se actualiza manualmente o mediante integración con sistema de inventario.

6. **barcode**: Código de barras estándar (EAN-13, UPC, etc.)

7. **Campos de Auditoría**: Los campos `createdAt` y `updatedAt` se generan automáticamente por MongoDB.

## 🔐 Autenticación

Para crear, actualizar o eliminar categorías y productos, se requiere:
- Token JWT válido en el header `Authorization: Bearer <token>`
- El token debe incluir el rol `manager` en el payload
