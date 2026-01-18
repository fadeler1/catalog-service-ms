# Ejemplo Real: Categorías en MongoDB

Este documento muestra exactamente cómo se almacenan las categorías jerárquicas en MongoDB.

## 📊 Colección `categories` en MongoDB

Sí, **TODAS las categorías** del árbol deben estar guardadas como documentos separados en MongoDB.

### Ejemplo: Árbol de Categorías

```
Medicamentos (raíz)
└── Analgésicos (subcategoría)
    └── Paracetamol (sub-subcategoría)
```

### 📝 Cómo se almacenan en MongoDB

**Colección: `categories`**

```javascript
// Documento 1: Categoría Raíz
{
  "_id": ObjectId("507f1f77bcf86cd799439011"),
  "name": "Medicamentos",
  "type": "farmaceutico",
  "description": "Categoría principal de medicamentos",
  "code": "FARM-MED-001",
  "parentId": null,              // ← Es raíz, no tiene padre
  "level": 0,                    // ← Nivel 0 = raíz
  "path": [],                    // ← Array vacío porque es raíz
  "imageUrl": "https://example.com/medicamentos.jpg",
  "isActive": true,
  "createdAt": ISODate("2024-01-17T10:00:00.000Z"),
  "updatedAt": ISODate("2024-01-17T10:00:00.000Z")
}

// Documento 2: Subcategoría
{
  "_id": ObjectId("507f1f77bcf86cd799439012"),
  "name": "Analgésicos",
  "type": "farmaceutico",
  "description": "Medicamentos para el alivio del dolor",
  "code": "FARM-ANAL-001",
  "parentId": ObjectId("507f1f77bcf86cd799439011"), // ← ID de "Medicamentos"
  "level": 1,                    // ← Nivel 1 = subcategoría
  "path": ["507f1f77bcf86cd799439011"], // ← ID del padre en el path
  "imageUrl": "https://example.com/analgesicos.jpg",
  "isActive": true,
  "createdAt": ISODate("2024-01-17T10:05:00.000Z"),
  "updatedAt": ISODate("2024-01-17T10:05:00.000Z")
}

// Documento 3: Sub-Subcategoría
{
  "_id": ObjectId("507f1f77bcf86cd799439013"),
  "name": "Paracetamol",
  "type": "farmaceutico",
  "description": "Subcategoría específica de paracetamol",
  "code": "FARM-PAR-001",
  "parentId": ObjectId("507f1f77bcf86cd799439012"), // ← ID de "Analgésicos"
  "level": 2,                    // ← Nivel 2 = sub-subcategoría
  "path": ["507f1f77bcf86cd799439011", "507f1f77bcf86cd799439012"], // ← Todos los ancestros
  "imageUrl": "https://example.com/paracetamol.jpg",
  "isActive": true,
  "createdAt": ISODate("2024-01-17T10:10:00.000Z"),
  "updatedAt": ISODate("2024-01-17T10:10:00.000Z")
}
```

## ✅ Resumen: Todas las Categorías son Documentos Separados

| Categoría | ID en MongoDB | parentId | level | path |
|-----------|---------------|----------|-------|------|
| Medicamentos | `507f1f77...011` | `null` | 0 | `[]` |
| Analgésicos | `507f1f77...012` | `507f1f77...011` | 1 | `["507f1f77...011"]` |
| Paracetamol | `507f1f77...013` | `507f1f77...012` | 2 | `["507f1f77...011", "507f1f77...012"]` |

**Total: 3 documentos en la colección `categories`**

## 🔍 Consultas en MongoDB

### Ver todas las categorías

```javascript
db.categories.find({})
```

**Resultado:**
```
3 documentos (uno por cada nivel del árbol)
```

### Ver solo las categorías raíz

```javascript
db.categories.find({ parentId: null })
```

**Resultado:**
```
1 documento: "Medicamentos"
```

### Ver subcategorías de "Medicamentos"

```javascript
db.categories.find({ 
  parentId: ObjectId("507f1f77bcf86cd799439011") 
})
```

**Resultado:**
```
1 documento: "Analgésicos"
```

### Ver sub-subcategorías de "Analgésicos"

```javascript
db.categories.find({ 
  parentId: ObjectId("507f1f77bcf86cd799439012") 
})
```

**Resultado:**
```
1 documento: "Paracetamol"
```

## 🎯 Puntos Clave

1. **Cada nivel = 1 documento separado** en MongoDB
2. **Relación mediante `parentId`**: cada documento referencia a su padre
3. **Campo `path`**: contiene todos los IDs de los ancestros (facilita búsquedas)
4. **Campo `level`**: indica la profundidad (0, 1, 2)

## 📦 Ejemplo Completo con Productos

Si tienes productos asociados a "Paracetamol", el producto solo referencia la última categoría:

```javascript
// Colección: products
{
  "_id": ObjectId("507f1f77bcf86cd799439020"),
  "name": "Paracetamol 500mg",
  "categoryId": ObjectId("507f1f77bcf86cd799439013"), // ← Solo referencia "Paracetamol"
  // ... otros campos
}
```

**No necesitas referenciar todo el árbol** en el producto, solo la categoría más específica (hoja del árbol).
