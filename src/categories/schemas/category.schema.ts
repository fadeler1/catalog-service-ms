import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type CategoryDocument = Category & Document;

export enum CategoryType {
  FARMACEUTICO = 'farmaceutico',
  DERMOCOSMETICO = 'dermocosmetico',
}

@Schema({ timestamps: true })
export class Category {
  @Prop({ required: true })
  name: string;

  @Prop()
  description?: string;

  @Prop({
    type: String,
    enum: CategoryType,
    required: true,
  })
  type: CategoryType;

  @Prop({ unique: true, sparse: true })
  code?: string;

  @Prop({ type: Types.ObjectId, ref: 'Category', default: null })
  parentId?: Types.ObjectId | null;

  @Prop({ default: 0 })
  level: number; // 0 = raíz, 1 = subcategoría, 2 = sub-subcategoría, etc.

  @Prop({ type: [String], default: [] })
  path: string[]; // Array de IDs que representa la ruta desde la raíz

  @Prop()
  imageUrl?: string;

  @Prop({ default: true })
  isActive: boolean;
}

export const CategorySchema = SchemaFactory.createForClass(Category);

// Índices para mejorar el rendimiento de consultas jerárquicas
CategorySchema.index({ parentId: 1, isActive: 1 });
CategorySchema.index({ type: 1, level: 1, isActive: 1 });
CategorySchema.index({ path: 1 });
CategorySchema.index({ code: 1 }, { unique: true, sparse: true });
