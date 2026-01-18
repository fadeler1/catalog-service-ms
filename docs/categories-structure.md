# Estructura de Categorías en MongoDB

Este documento describe cómo se almacenan las categorías en MongoDB con el modelo jerárquico implementado.

## Estructura de un Documento de Categoría

### Campos del Schema

```typescript
{
  _id: ObjectId,              // ID único generado por MongoDB
  name: string,               // Nombre de la categoría (requerido)
  description?: string,       // Descripción opcional
  type: CategoryType,         // 'farmaceutico' | 'dermocosmetico' (requerido)
  code?: string,              // Código único opcional
  parentId: ObjectId | null,  // Referencia al padre (null para raíz)
  level: number,              // Nivel de profundidad (0, 1, 2)
  path: string[],             // Array de IDs desde la raíz
  imageUrl?: string,          // URL de imagen opcional
  isActive: boolean,          // Estado activo/inactivo (default: true)
  createdAt: Date,            // Timestamp de creación (automático)
  updatedAt: Date             // Timestamp de actualización (automático)
}
```

## Ejemplos de Documentos en MongoDB

### 1. Categoría Raíz (Nivel 0)

```json
{
  "_id": ObjectId("507f1f77bcf86cd799439011"),
  "name": "Medicamentos",
  "description": "Categoría principal de medicamentos farmacéuticos",
  "type": "farmaceutico",
  "code": "FARM-MED-001",
  "parentId": null,
  "level": 0,
  "path": [],
  "imageUrl": "https://example.com/images/medicamentos.jpg",
  "isActive": true,
  "createdAt": ISODate("2024-01-17T10:00:00.000Z"),
  "updatedAt": ISODate("2024-01-17T10:00:00.000Z")
}
```

### 2. Subcategoría (Nivel 1)

```json
{
  "_id": ObjectId("507f1f77bcf86cd799439012"),
  "name": "Analgésicos",
  "description": "Medicamentos para el alivio del dolor",
  "type": "farmaceutico",
  "code": "FARM-ANAL-001",
  "parentId": ObjectId("507f1f77bcf86cd799439011"),
  "level": 1,
  "path": ["507f1f77bcf86cd799439011"],
  "imageUrl": "https://example.com/images/analgesicos.jpg",
  "isActive": true,
  "createdAt": ISODate("2024-01-17T10:05:00.000Z"),
  "updatedAt": ISODate("2024-01-17T10:05:00.000Z")
}
```

### 3. Sub-Subcategoría (Nivel 2)

```json
{
  "_id": ObjectId("507f1f77bcf86cd799439013"),
  "name": "Paracetamol",
  "description": "Subcategoría específica de paracetamol",
  "type": "farmaceutico",
  "code": "FARM-PAR-001",
  "parentId": ObjectId("507f1f77bcf86cd799439012"),
  "level": 2,
  "path": ["507f1f77bcf86cd799439011", "507f1f77bcf86cd799439012"],
  "imageUrl": "https://example.com/images/paracetamol.jpg",
  "isActive": true,
  "createdAt": ISODate("2024-01-17T10:10:00.000Z"),
  "updatedAt": ISODate("2024-01-17T10:10:00.000Z")
}
```

### 4. Ejemplo Completo: Estructura Jerárquica

```
Categorías Farmacéuticas:
├── Medicamentos (raíz, level: 0)
│   ├── Analgésicos (subcategoría, level: 1)
│   │   ├── Paracetamol (sub-subcategoría, level: 2)
│   │   └── Ibuprofeno (sub-subcategoría, level: 2)
│   └── Antibióticos (subcategoría, level: 1)
│       ├── Penicilinas (sub-subcategoría, level: 2)
│       └── Cefalosporinas (sub-subcategoría, level: 2)

Categorías Dermocosméticas:
├── Cuidado Facial (raíz, level: 0)
│   ├── Limpieza (subcategoría, level: 1)
│   │   └── Geles (sub-subcategoría, level: 2)
│   └── Hidratación (subcategoría, level: 1)
│       └── Cremas (sub-subcategoría, level: 2)
```

### Ejemplo en MongoDB: Medicamentos > Analgésicos > Paracetamol

**Categoría Raíz:**
```json
{
  "_id": ObjectId("507f1f77bcf86cd799439011"),
  "name": "Medicamentos",
  "type": "farmaceutico",
  "parentId": null,
  "level": 0,
  "path": []
}
```

**Subcategoría:**
```json
{
  "_id": ObjectId("507f1f77bcf86cd799439012"),
  "name": "Analgésicos",
  "type": "farmaceutico",
  "parentId": ObjectId("507f1f77bcf86cd799439011"),
  "level": 1,
  "path": ["507f1f77bcf86cd799439011"]
}
```

**Sub-Subcategoría:**
```json
{
  "_id": ObjectId("507f1f77bcf86cd799439013"),
  "name": "Paracetamol",
  "type": "farmaceutico",
  "parentId": ObjectId("507f1f77bcf86cd799439012"),
  "level": 2,
  "path": ["507f1f77bcf86cd799439011", "507f1f77bcf86cd799439012"]
}
```

## Consultas Útiles en MongoDB

### Obtener todas las categorías raíz

```javascript
db.categories.find({ parentId: null, isActive: true })
```

### Obtener subcategorías de una categoría específica

```javascript
db.categories.find({ 
  parentId: ObjectId("507f1f77bcf86cd799439011"),
  isActive: true 
})
```

### Obtener categorías por tipo y nivel

```javascript
db.categories.find({ 
  type: "farmaceutico",
  level: 1,
  isActive: true 
})
```

### Obtener descendientes usando el path

```javascript
db.categories.find({
  path: { $in: ["507f1f77bcf86cd799439011"] },
  isActive: true
})
```

### Obtener categorías con sus niveles

```javascript
db.categories.aggregate([
  { $match: { isActive: true } },
  { $sort: { level: 1, name: 1 } },
  { $group: {
    _id: "$level",
    categories: { $push: "$$ROOT" }
  }}
])
```

## Índices en MongoDB

Los siguientes índices están configurados para optimizar las consultas:

```javascript
// Índice para búsqueda por padre
db.categories.createIndex({ parentId: 1, isActive: 1 })

// Índice para búsqueda por tipo y nivel
db.categories.createIndex({ type: 1, level: 1, isActive: 1 })

// Índice para búsqueda por path (descendientes)
db.categories.createIndex({ path: 1 })

// Índice único para código
db.categories.createIndex({ code: 1 }, { unique: true, sparse: true })
```

## Reglas de Validación

1. **Nivel máximo:** 2 (raíz, subcategoría, sub-subcategoría)
2. **parentId:** 
   - `null` para categorías raíz
   - ObjectId válido para subcategorías
3. **path:**
   - Array vacío `[]` para categorías raíz
   - Contiene IDs de todos los ancestros desde la raíz
4. **level:**
   - `0` para categorías raíz
   - `1` para subcategorías directas
   - `2` para sub-subcategorías

## Notas Importantes

- El campo `path` facilita búsquedas de descendientes sin necesidad de consultas recursivas
- El campo `level` permite filtrar por profundidad fácilmente
- `parentId` mantiene la relación directa padre-hijo
- Los índices optimizan las consultas comunes de jerarquías
