# Ejemplo Real: Productos en MongoDB

Este documento muestra exactamente cómo se almacenan los productos en MongoDB.

## 📊 Colección `products` en MongoDB

Cada producto es **un documento separado** en la colección `products`.

### Ejemplo: Producto Farmacéutico

```javascript
// Colección: products
{
  "_id": ObjectId("507f1f77bcf86cd799439020"),
  "name": "Paracetamol 500mg",
  "description": "Analgésico y antipirético para el alivio del dolor",
  "price": 15.50,
  "sku": "SKU-PAR-500",
  "categoryId": ObjectId("507f1f77bcf86cd799439013"), // ← ID de la categoría más específica (hoja del árbol)
  
  // Campos específicos farmacéuticos/dermocosméticos
  "activeIngredient": "Paracetamol",
  "laboratory": "Laboratorio XYZ S.A.",
  "sanitaryRegistration": "RS-12345-2024",
  "presentation": "Tabletas",
  "dosage": "500mg",
  "administrationRoute": "Oral",
  "expirationDate": ISODate("2025-12-31T00:00:00.000Z"),
  "batchNumber": "LOTE-2024-001",
  
  "imageUrl": "https://example.com/images/paracetamol-500mg.jpg",
  "barcode": "1234567890123",
  "stock": 150,
  "isActive": true,
  
  "createdAt": ISODate("2024-01-17T10:15:00.000Z"),
  "updatedAt": ISODate("2024-01-17T10:15:00.000Z")
}
```

## 🏗️ Estructura de un Documento de Producto

### Campos Requeridos

```typescript
{
  _id: ObjectId,                    // ID único generado por MongoDB
  name: string,                     // Nombre del producto (requerido)
  price: number,                    // Precio (requerido, mínimo 0)
}
```

### Campos Opcionales

```typescript
{
  description?: string,              // Descripción
  sku?: string,                     // Código SKU único
  categoryId?: ObjectId,            // Referencia a la categoría (hoja del árbol)
  
  // Campos farmacéuticos/dermocosméticos
  activeIngredient?: string,        // Principio activo
  laboratory?: string,              // Laboratorio fabricante
  sanitaryRegistration?: string,    // Registro sanitario
  presentation?: string,            // Presentación (tabletas, crema, etc.)
  dosage?: string,                  // Dosis (500mg, 10ml, etc.)
  administrationRoute?: string,     // Vía de administración
  expirationDate?: Date,            // Fecha de vencimiento
  batchNumber?: string,             // Número de lote
  
  imageUrl?: string,                // URL de imagen
  barcode?: string,                 // Código de barras
  stock: number,                    // Stock (default: 0)
  isActive: boolean,                // Estado activo (default: true)
  
  createdAt: Date,                  // Timestamp (automático)
  updatedAt: Date                   // Timestamp (automático)
}
```

## 📝 Ejemplos Completos de Productos

### 1. Producto Farmacéutico

```javascript
{
  "_id": ObjectId("507f1f77bcf86cd799439020"),
  "name": "Paracetamol 500mg",
  "description": "Analgésico y antipirético",
  "price": 15.50,
  "sku": "SKU-PAR-500",
  "categoryId": ObjectId("507f1f77bcf86cd799439013"), // ← Paracetamol (hoja del árbol)
  "activeIngredient": "Paracetamol",
  "laboratory": "Laboratorio XYZ",
  "sanitaryRegistration": "RS-12345-2024",
  "presentation": "Tabletas",
  "dosage": "500mg",
  "administrationRoute": "Oral",
  "expirationDate": ISODate("2025-12-31T00:00:00.000Z"),
  "batchNumber": "LOTE-2024-001",
  "imageUrl": "https://example.com/images/paracetamol.jpg",
  "barcode": "1234567890123",
  "stock": 150,
  "isActive": true,
  "createdAt": ISODate("2024-01-17T10:15:00.000Z"),
  "updatedAt": ISODate("2024-01-17T10:15:00.000Z")
}
```

### 2. Producto Farmacéutico (Ibuprofeno)

```javascript
{
  "_id": ObjectId("507f1f77bcf86cd799439021"),
  "name": "Ibuprofeno 400mg",
  "description": "Antiinflamatorio no esteroideo",
  "price": 18.75,
  "sku": "SKU-IBU-400",
  "categoryId": ObjectId("507f1f77bcf86cd799439014"), // ← Ibuprofeno (otra sub-subcategoría)
  "activeIngredient": "Ibuprofeno",
  "laboratory": "Laboratorio ABC",
  "sanitaryRegistration": "RS-54321-2024",
  "presentation": "Tabletas recubiertas",
  "dosage": "400mg",
  "administrationRoute": "Oral",
  "expirationDate": ISODate("2026-06-30T00:00:00.000Z"),
  "batchNumber": "LOTE-2024-042",
  "imageUrl": "https://example.com/images/ibuprofeno.jpg",
  "barcode": "7891234567890",
  "stock": 200,
  "isActive": true,
  "createdAt": ISODate("2024-01-17T10:20:00.000Z"),
  "updatedAt": ISODate("2024-01-17T10:20:00.000Z")
}
```

### 3. Producto Dermocosmético

```javascript
{
  "_id": ObjectId("507f1f77bcf86cd799439022"),
  "name": "Crema Hidratante con Ácido Hialurónico",
  "description": "Hidratación intensa para piel seca",
  "price": 45.90,
  "sku": "SKU-CREM-HIAL-001",
  "categoryId": ObjectId("507f1f77bcf86cd799439025"), // ← Cremas (categoría dermocosmética)
  "activeIngredient": "Ácido Hialurónico",
  "laboratory": "Laboratorio Dermocosmético XYZ",
  "sanitaryRegistration": "RS-98765-2024",
  "presentation": "Crema",
  "dosage": "2%",
  "administrationRoute": "Tópico",
  "expirationDate": ISODate("2026-12-31T00:00:00.000Z"),
  "batchNumber": "LOTE-2024-100",
  "imageUrl": "https://example.com/images/crema-hialuronica.jpg",
  "barcode": "7899876543210",
  "stock": 80,
  "isActive": true,
  "createdAt": ISODate("2024-01-17T10:25:00.000Z"),
  "updatedAt": ISODate("2024-01-17T10:25:00.000Z")
}
```

## 🔗 Relación con Categorías

### ⚠️ Punto Importante: categoryId referencia la hoja del árbol

El campo `categoryId` en un producto **solo referencia la categoría más específica** (hoja del árbol), NO todo el árbol.

#### Ejemplo: Árbol de Categorías

```
Medicamentos (ID: 507f1f77...011, level: 0)
└── Analgésicos (ID: 507f1f77...012, level: 1)
    └── Paracetamol (ID: 507f1f77...013, level: 2) ← Producto referencia AQUÍ
```

#### Producto asociado:

```javascript
{
  "_id": ObjectId("507f1f77bcf86cd799439020"),
  "name": "Paracetamol 500mg",
  "categoryId": ObjectId("507f1f77bcf86cd799439013"), // ← Solo referencia "Paracetamol"
  // NO necesitas guardar todo el árbol: ["Medicamentos", "Analgésicos", "Paracetamol"]
}
```

**¿Por qué solo la hoja?**
- Si necesitas el árbol completo, puedes hacer un `lookup` o usar el `path` de la categoría
- Simplifica la estructura y evita redundancia
- El `path` de la categoría ya contiene toda la jerarquía

## 🔍 Consultas Útiles en MongoDB

### Obtener todos los productos

```javascript
db.products.find({})
```

### Obtener productos activos

```javascript
db.products.find({ isActive: true })
```

### Obtener productos por categoría

```javascript
db.products.find({ 
  categoryId: ObjectId("507f1f77bcf86cd799439013"),
  isActive: true 
})
```

### Obtener productos con categoría usando $lookup

```javascript
db.products.aggregate([
  {
    $match: { isActive: true }
  },
  {
    $lookup: {
      from: "categories",
      localField: "categoryId",
      foreignField: "_id",
      as: "category"
    }
  },
  {
    $unwind: "$category"
  }
])
```

### Buscar productos por principio activo

```javascript
db.products.find({ 
  activeIngredient: "Paracetamol",
  isActive: true 
})
```

### Buscar productos por laboratorio

```javascript
db.products.find({ 
  laboratory: "Laboratorio XYZ",
  isActive: true 
})
```

### Buscar productos con stock bajo

```javascript
db.products.find({ 
  stock: { $lt: 50 },
  isActive: true 
})
```

### Buscar productos próximos a vencer (ejemplo)

```javascript
db.products.find({
  expirationDate: {
    $gte: ISODate("2024-01-01"),
    $lte: ISODate("2024-12-31")
  },
  isActive: true
})
```

## 📊 Ejemplo Completo: Categoría + Productos

### Estructura en MongoDB

```
Colección: categories (3 documentos)
├── { _id: "...011", name: "Medicamentos", parentId: null, level: 0 }
├── { _id: "...012", name: "Analgésicos", parentId: "...011", level: 1 }
└── { _id: "...013", name: "Paracetamol", parentId: "...012", level: 2 }

Colección: products (2 documentos)
├── { _id: "...020", name: "Paracetamol 500mg", categoryId: "...013" }
└── { _id: "...021", name: "Ibuprofeno 400mg", categoryId: "...014" }
```

### Relación Visual

```
categories                            products
┌─────────────────┐                   ┌─────────────────────────┐
│ Medicamentos    │                   │ Paracetamol 500mg       │
│ _id: ...011     │                   │ categoryId: ...013  ────┼──┐
│ parentId: null  │                   └─────────────────────────┘  │
└────────┬────────┘                                                  │
         │                                                           │
         └───┬─────────────────┐                                    │
             │                 │                                    │
┌────────────▼─────────┐   ┌───▼───────────────────┐               │
│ Analgésicos          │   │ Paracetamol           │               │
│ _id: ...012          │   │ _id: ...013           │◄──────────────┘
│ parentId: ...011     │   │ parentId: ...012      │
└──────────┬───────────┘   └───────────────────────┘
           │
           └───┐
```

## ✅ Resumen

1. **Cada producto = 1 documento** en MongoDB
2. **categoryId** referencia solo la categoría más específica (hoja del árbol)
3. **No necesitas guardar todo el árbol** en el producto
4. **Si necesitas el árbol**, usa el campo `path` de la categoría o haz un `$lookup`

## 📝 Notas Importantes

- **SKU debe ser único** si se proporciona
- **categoryId** debe ser un ObjectId válido que exista en `categories`
- **expirationDate** se guarda como `Date` (MongoDB lo convierte de ISO string)
- **price** y **stock** son números (no strings)
- Los campos `createdAt` y `updatedAt` se generan automáticamente
