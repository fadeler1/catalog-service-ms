import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type ProductDocument = Product & Document;

@Schema({ timestamps: true })
export class Product {
  @Prop({ required: true })
  name: string;

  @Prop()
  description?: string;

  @Prop({ required: true })
  price: number;

  @Prop({ unique: true, sparse: true })
  sku?: string;

  @Prop({ type: Types.ObjectId, ref: 'Category' })
  categoryId?: Types.ObjectId;

  // Campos específicos para productos farmacéuticos/dermocosméticos
  @Prop()
  activeIngredient?: string; // Principio activo

  @Prop()
  laboratory?: string; // Laboratorio fabricante

  @Prop()
  sanitaryRegistration?: string; // Registro sanitario

  @Prop()
  presentation?: string; // Presentación (tabletas, crema, gel, etc.)

  @Prop()
  dosage?: string; // Dosis (ej: 500mg, 10ml)

  @Prop()
  administrationRoute?: string; // Vía de administración (oral, tópico, etc.)

  @Prop()
  expirationDate?: Date; // Fecha de vencimiento

  @Prop()
  batchNumber?: string; // Número de lote

  @Prop()
  imageUrl?: string;

  @Prop({ default: 0 })
  stock: number;

  @Prop({ default: true })
  isActive: boolean;

  @Prop()
  barcode?: string; // Código de barras
}

export const ProductSchema = SchemaFactory.createForClass(Product);
