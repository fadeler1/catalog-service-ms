import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsNumber,
  IsBoolean,
  IsMongoId,
  Min,
  IsDateString,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateProductDto {
  @ApiProperty({ description: 'Nombre del producto', example: 'Paracetamol 500mg' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiPropertyOptional({ description: 'Descripción del producto' })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ description: 'Precio del producto', example: 15.5, minimum: 0 })
  @IsNumber()
  @Min(0)
  @IsNotEmpty()
  price: number;

  @ApiPropertyOptional({ description: 'Código SKU único del producto', example: 'SKU-PAR-500' })
  @IsString()
  @IsOptional()
  sku?: string;

  @ApiPropertyOptional({ description: 'ID de la categoría a la que pertenece', example: '507f1f77bcf86cd799439011' })
  @IsMongoId()
  @IsOptional()
  categoryId?: string;

  @ApiPropertyOptional({ description: 'Principio activo del producto', example: 'Paracetamol' })
  @IsString()
  @IsOptional()
  activeIngredient?: string;

  @ApiPropertyOptional({ description: 'Laboratorio fabricante', example: 'Laboratorio XYZ' })
  @IsString()
  @IsOptional()
  laboratory?: string;

  @ApiPropertyOptional({ description: 'Registro sanitario', example: 'RS-12345-2024' })
  @IsString()
  @IsOptional()
  sanitaryRegistration?: string;

  @ApiPropertyOptional({ description: 'Presentación del producto', example: 'Tabletas' })
  @IsString()
  @IsOptional()
  presentation?: string;

  @ApiPropertyOptional({ description: 'Dosis o concentración', example: '500mg' })
  @IsString()
  @IsOptional()
  dosage?: string;

  @ApiPropertyOptional({ description: 'Vía de administración', example: 'Oral' })
  @IsString()
  @IsOptional()
  administrationRoute?: string;

  @ApiPropertyOptional({ description: 'Fecha de vencimiento (ISO 8601)', example: '2025-12-31T00:00:00.000Z' })
  @IsDateString()
  @IsOptional()
  expirationDate?: string;

  @ApiPropertyOptional({ description: 'Número de lote', example: 'LOTE-2024-001' })
  @IsString()
  @IsOptional()
  batchNumber?: string;

  @ApiPropertyOptional({ description: 'URL de la imagen del producto' })
  @IsString()
  @IsOptional()
  imageUrl?: string;

  @ApiPropertyOptional({ description: 'Cantidad en stock', example: 150, minimum: 0, default: 0 })
  @IsNumber()
  @Min(0)
  @IsOptional()
  stock?: number;

  @ApiPropertyOptional({ description: 'Indica si el producto está activo', example: true, default: true })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;

  @ApiPropertyOptional({ description: 'Código de barras del producto', example: '1234567890123' })
  @IsString()
  @IsOptional()
  barcode?: string;
}
