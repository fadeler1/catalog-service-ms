// Script Node.js para insertar un producto en MongoDB
// Ejecutar con: node scripts/insert-product-node.js

require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });

const mongoose = require('mongoose');

// Cargar URI de MongoDB
const MONGODB_URI = process.env.MONGODB_URI;

// Producto a insertar
const product = {
  name: 'Paracetamol 500mg',
  description: 'Analgésico y antipirético para el alivio del dolor y reducción de la fiebre',
  price: 15.50,
  sku: 'SKU-PAR-500-001',
  categoryId: new mongoose.Types.ObjectId('696c3ceae19cf7394c8e1928'), // ID de "Paracetamol"
  activeIngredient: 'Paracetamol',
  laboratory: 'Laboratorio Farmacéutico XYZ S.A.',
  sanitaryRegistration: 'RS-12345-2024',
  presentation: 'Tabletas',
  dosage: '500mg',
  administrationRoute: 'Oral',
  expirationDate: new Date('2025-12-31T00:00:00.000Z'),
  batchNumber: 'LOTE-2024-001',
  imageUrl: 'https://example.com/images/paracetamol-500mg.jpg',
  barcode: '1234567890123',
  stock: 150,
  isActive: true,
  createdAt: new Date(),
  updatedAt: new Date(),
};

async function insertProduct() {
  try {
    console.log('🔌 Conectando a MongoDB...');
    console.log(`URI: ${MONGODB_URI.replace(/\/\/.*@/, '//***:***@')}`);
    
    // Conectar a MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Conectado a MongoDB exitosamente');

    const db = mongoose.connection.db;
    
    // Verificar si la categoría existe
    const categoriesCollection = db.collection('categories');
    const category = await categoriesCollection.findOne({
      _id: product.categoryId,
    });

    if (!category) {
      console.warn('⚠️  ADVERTENCIA: La categoría con ID 507f1f77bcf86cd799439013 no existe.');
      console.log('   El producto se insertará de todos modos, pero la relación no será válida.');
      console.log('   Asegúrate de crear primero las categorías del árbol.');
    } else {
      console.log(`✅ Categoría encontrada: ${category.name} (level: ${category.level})`);
    }

    // Insertar el producto
    const productsCollection = db.collection('products');
    
    // Verificar si el SKU ya existe
    if (product.sku) {
      const existingProduct = await productsCollection.findOne({ sku: product.sku });
      if (existingProduct) {
        console.log(`⚠️  El SKU ${product.sku} ya existe.`);
        console.log('   ¿Deseas continuar de todos modos? El SKU debe ser único.');
        console.log('   Cambiando SKU para evitar conflicto...');
        product.sku = `SKU-PAR-500-001-${Date.now()}`;
      }
    }

    const result = await productsCollection.insertOne(product);
    console.log(`✅ Producto insertado exitosamente!`);
    console.log(`   ID: ${result.insertedId}`);

    // Mostrar el producto insertado
    const insertedProduct = await productsCollection.findOne({
      _id: result.insertedId,
    });
    
    console.log('\n📦 Producto insertado:');
    console.log(JSON.stringify(insertedProduct, null, 2));

    // Desconectar
    await mongoose.disconnect();
    console.log('\n✅ Desconectado de MongoDB');
    console.log('\n✨ ¡Producto insertado exitosamente!');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error al insertar producto:');
    console.error(error.message);
    
    if (error.code === 11000) {
      console.log('\n💡 El SKU ya existe. Usa un SKU diferente o elimina el producto existente.');
    }
    
    if (mongoose.connection.readyState === 1) {
      await mongoose.disconnect();
    }
    
    process.exit(1);
  }
}

// Ejecutar
insertProduct();
