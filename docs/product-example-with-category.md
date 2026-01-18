# Ejemplo: Producto con CategoryId

Este documento muestra un ejemplo completo de cómo crear y almacenar un producto con el `categoryId` mencionado anteriormente.

## 🌳 Árbol de Categorías (Mencionado Anteriormente)

```
Medicamentos (ID: 507f1f77bcf86cd799439011, level: 0)
└── Analgésicos (ID: 507f1f77bcf86cd799439012, level: 1)
    └── Paracetamol (ID: 507f1f77bcf86cd799439013, level: 2) ← Este es el categoryId
```

## 📦 Ejemplo de Producto

### Crear Producto vía API

**POST** `/products`

**Headers:**
```
Authorization: Bearer <tu-token-jwt>
Content-Type: application/json
```

**Body (Request):**
```json
{
  "name": "Paracetamol 500mg",
  "description": "Analgésico y antipirético para el alivio del dolor y reducción de la fiebre",
  "price": 15.50,
  "sku": "SKU-PAR-500-001",
  "categoryId": "507f1f77bcf86cd799439013",
  "activeIngredient": "Paracetamol",
  "laboratory": "Laboratorio Farmacéutico XYZ S.A.",
  "sanitaryRegistration": "RS-12345-2024",
  "presentation": "Tabletas",
  "dosage": "500mg",
  "administrationRoute": "Oral",
  "expirationDate": "2025-12-31T00:00:00.000Z",
  "batchNumber": "LOTE-2024-001",
  "imageUrl": "https://example.com/images/paracetamol-500mg.jpg",
  "barcode": "1234567890123",
  "stock": 150,
  "isActive": true
}
```

### Respuesta de la API

**Status:** `201 Created`

```json
{
  "_id": "507f1f77bcf86cd799439020",
  "name": "Paracetamol 500mg",
  "description": "Analgésico y antipirético para el alivio del dolor y reducción de la fiebre",
  "price": 15.50,
  "sku": "SKU-PAR-500-001",
  "categoryId": "507f1f77bcf86cd799439013",
  "activeIngredient": "Paracetamol",
  "laboratory": "Laboratorio Farmacéutico XYZ S.A.",
  "sanitaryRegistration": "RS-12345-2024",
  "presentation": "Tabletas",
  "dosage": "500mg",
  "administrationRoute": "Oral",
  "expirationDate": "2025-12-31T00:00:00.000Z",
  "batchNumber": "LOTE-2024-001",
  "imageUrl": "https://example.com/images/paracetamol-500mg.jpg",
  "barcode": "1234567890123",
  "stock": 150,
  "isActive": true,
  "createdAt": "2024-01-17T10:15:00.000Z",
  "updatedAt": "2024-01-17T10:15:00.000Z"
}
```

## 💾 Como se Almacena en MongoDB

### Colección: `products`

```javascript
{
  "_id": ObjectId("507f1f77bcf86cd799439020"),
  "name": "Paracetamol 500mg",
  "description": "Analgésico y antipirético para el alivio del dolor y reducción de la fiebre",
  "price": 15.50,
  "sku": "SKU-PAR-500-001",
  "categoryId": ObjectId("507f1f77bcf86cd799439013"), // ← ID de "Paracetamol" (hoja del árbol)
  
  // Campos farmacéuticos
  "activeIngredient": "Paracetamol",
  "laboratory": "Laboratorio Farmacéutico XYZ S.A.",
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

## 🔗 Relación Completa con Categorías

### Estructura en MongoDB

**Colección `categories`:**
```javascript
// Documento 1: Medicamentos (raíz)
{
  "_id": ObjectId("507f1f77bcf86cd799439011"),
  "name": "Medicamentos",
  "type": "farmaceutico",
  "parentId": null,
  "level": 0,
  "path": []
}

// Documento 2: Analgésicos (subcategoría)
{
  "_id": ObjectId("507f1f77bcf86cd799439012"),
  "name": "Analgésicos",
  "type": "farmaceutico",
  "parentId": ObjectId("507f1f77bcf86cd799439011"),
  "level": 1,
  "path": ["507f1f77bcf86cd799439011"]
}

// Documento 3: Paracetamol (sub-subcategoría) ← categoryId del producto
{
  "_id": ObjectId("507f1f77bcf86cd799439013"),
  "name": "Paracetamol",
  "type": "farmaceutico",
  "parentId": ObjectId("507f1f77bcf86cd799439012"),
  "level": 2,
  "path": ["507f1f77bcf86cd799439011", "507f1f77bcf86cd799439012"]
}
```

**Colección `products`:**
```javascript
// Producto asociado a "Paracetamol"
{
  "_id": ObjectId("507f1f77bcf86cd799439020"),
  "name": "Paracetamol 500mg",
  "categoryId": ObjectId("507f1f77bcf86cd799439013"), // ← Referencia a "Paracetamol"
  // ... resto de campos
}
```

## 📊 Visualización de la Relación

```
┌─────────────────────────────────────────────────────┐
│ CATEGORIES                                          │
├─────────────────────────────────────────────────────┤
│                                                      │
│  Medicamentos (ID: 507f1f77...011)                 │
│  ├─ parentId: null                                  │
│  ├─ level: 0                                        │
│  └─ path: []                                        │
│      │                                               │
│      └─ Analgésicos (ID: 507f1f77...012)           │
│         ├─ parentId: 507f1f77...011                │
│         ├─ level: 1                                 │
│         └─ path: ["507f1f77...011"]                │
│             │                                        │
│             └─ Paracetamol (ID: 507f1f77...013) ◄──┼──┐
│                ├─ parentId: 507f1f77...012         │  │
│                ├─ level: 2                          │  │
│                └─ path: ["507f1f77...011", "507..."] │  │
│                                                      │  │
└─────────────────────────────────────────────────────┘  │
                                                         │
┌─────────────────────────────────────────────────────┐  │
│ PRODUCTS                                            │  │
├─────────────────────────────────────────────────────┤  │
│                                                      │  │
│  Paracetamol 500mg                                  │  │
│  ├─ _id: 507f1f77...020                            │  │
│  ├─ name: "Paracetamol 500mg"                      │  │
│  ├─ price: 15.50                                    │  │
│  ├─ categoryId: 507f1f77...013 ──────────────────────┘
│  ├─ activeIngredient: "Paracetamol"                │
│  ├─ laboratory: "Laboratorio XYZ"                  │
│  └─ stock: 150                                      │
│                                                      │
└─────────────────────────────────────────────────────┘
```

## 🔍 Consultas Útiles

### Obtener el producto con su categoría completa

```javascript
db.products.aggregate([
  {
    $match: {
      _id: ObjectId("507f1f77bcf86cd799439020")
    }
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

### Obtener productos de la categoría "Paracetamol"

```javascript
db.products.find({
  categoryId: ObjectId("507f1f77bcf86cd799439013"),
  isActive: true
})
```

### Obtener el árbol completo desde el producto

Usando el campo `path` de la categoría, puedes obtener todos los ancestros:

```javascript
// 1. Obtener la categoría del producto
const category = db.categories.findOne({
  _id: ObjectId("507f1f77bcf86cd799439013")
});

// 2. Usar el path para obtener todos los ancestros
const ancestors = db.categories.find({
  _id: { $in: category.path.map(id => ObjectId(id)) }
}).toArray();

// Resultado:
// - Medicamentos (507f1f77...011)
// - Analgésicos (507f1f77...012)
// - Paracetamol (507f1f77...013) - la categoría actual
```

## ✅ Resumen

- **categoryId del producto:** `507f1f77bcf86cd799439013` (Paracetamol)
- **El producto solo referencia la hoja del árbol** (categoría más específica)
- **No necesitas guardar todo el árbol** en el producto
- **Para obtener el árbol completo**, usa el campo `path` de la categoría o haz un `$lookup`
