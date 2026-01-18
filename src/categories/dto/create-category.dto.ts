import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsBoolean,
  IsEnum,
  IsMongoId,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { CategoryType } from '../schemas/category.schema';

export class CreateCategoryDto {
  @ApiProperty({ description: 'Nombre de la categoría', example: 'Analgésicos' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiPropertyOptional({ description: 'Descripción de la categoría' })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({
    description: 'Tipo de categoría',
    enum: CategoryType,
    example: CategoryType.FARMACEUTICO,
  })
  @IsEnum(CategoryType)
  @IsNotEmpty()
  type: CategoryType;

  @ApiPropertyOptional({ description: 'Código único de la categoría', example: 'CAT-001' })
  @IsString()
  @IsOptional()
  code?: string;

  @ApiPropertyOptional({
    description: 'ID de la categoría padre (null para categorías raíz)',
    example: '507f1f77bcf86cd799439011',
  })
  @IsMongoId()
  @IsOptional()
  parentId?: string;

  @ApiPropertyOptional({ description: 'URL de la imagen de la categoría' })
  @IsString()
  @IsOptional()
  imageUrl?: string;

  @ApiPropertyOptional({ description: 'Indica si la categoría está activa', example: true, default: true })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
