import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Product, ProductDocument } from './schemas/product.schema';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { CategoriesService } from '../categories/categories.service.js';

@Injectable()
export class ProductsService {
  constructor(
    @InjectModel(Product.name) private productModel: Model<ProductDocument>,
    private categoriesService: CategoriesService,
  ) {}

  async create(createProductDto: CreateProductDto): Promise<Product> {
    if (createProductDto.categoryId) {
      await this.validateCategory(createProductDto.categoryId);
    }

    // Convertir expirationDate de string a Date si viene
    // Convertir categoryId de string a ObjectId si viene
    const productData = {
      ...createProductDto,
      categoryId: createProductDto.categoryId
        ? new Types.ObjectId(createProductDto.categoryId)
        : undefined,
      expirationDate: createProductDto.expirationDate
        ? new Date(createProductDto.expirationDate)
        : undefined,
    };

    const createdProduct = new this.productModel(productData);
    return await createdProduct.save();
  }

  async findAll(): Promise<Product[]> {
    return this.productModel.find({ isActive: true }).exec();
  }

  async findAllIncludingInactive(): Promise<Product[]> {
    return this.productModel.find().exec();
  }

  async findByCategory(categoryId: string): Promise<Product[]> {
    await this.validateCategory(categoryId);
    return this.productModel
      .find({ categoryId: new Types.ObjectId(categoryId), isActive: true })
      .exec();
  }

  async findOne(id: string): Promise<Product> {
    const product = await this.productModel.findById(id).exec();
    if (!product) {
      throw new NotFoundException(`Producto con ID ${id} no encontrado`);
    }
    return product;
  }

  async update(
    id: string,
    updateProductDto: UpdateProductDto,
  ): Promise<Product> {
    if (updateProductDto.categoryId) {
      await this.validateCategory(updateProductDto.categoryId);
    }

    // Convertir expirationDate de string a Date si viene
    // Convertir categoryId de string a ObjectId si viene
    const updateData = {
      ...updateProductDto,
      categoryId: updateProductDto.categoryId
        ? new Types.ObjectId(updateProductDto.categoryId)
        : undefined,
      expirationDate: updateProductDto.expirationDate
        ? new Date(updateProductDto.expirationDate)
        : undefined,
    };

    const updatedProduct = await this.productModel
      .findByIdAndUpdate(id, updateData, { new: true })
      .exec();

    if (!updatedProduct) {
      throw new NotFoundException(`Producto con ID ${id} no encontrado`);
    }

    return updatedProduct;
  }

  async remove(id: string): Promise<void> {
    const result = await this.productModel.findByIdAndDelete(id).exec();
    if (!result) {
      throw new NotFoundException(`Producto con ID ${id} no encontrado`);
    }
  }

  private async validateCategory(categoryId: string): Promise<void> {
    try {
      await this.categoriesService.findOne(categoryId);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw new BadRequestException(
          `Categoría con ID ${categoryId} no existe`,
        );
      }
      throw error;
    }
  }
}
