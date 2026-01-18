import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import {
  Category,
  CategoryDocument,
  CategoryType,
} from './schemas/category.schema';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectModel(Category.name) private categoryModel: Model<CategoryDocument>,
  ) {}

  async create(createCategoryDto: CreateCategoryDto): Promise<Category> {
    let parentCategory: CategoryDocument | null = null;
    let level = 0;
    let path: string[] = [];

    // Si hay parentId, validar que existe y construir el path
    if (createCategoryDto.parentId) {
      parentCategory = await this.categoryModel
        .findById(createCategoryDto.parentId)
        .exec();
      if (!parentCategory) {
        throw new NotFoundException(
          `Categoría padre con ID ${createCategoryDto.parentId} no encontrada`,
        );
      }

      // Validar que no sea referencias circulares (ya se valida en validateParent)
      if (parentCategory.parentId) {
        level = parentCategory.level + 1;
        path = [...parentCategory.path, parentCategory._id.toString()];
      } else {
        level = 1;
        path = [parentCategory._id.toString()];
      }

      // Limitar la profundidad máxima (opcional, pero recomendado)
      if (level > 2) {
        throw new BadRequestException(
          'No se permiten más de 3 niveles de categorías (raíz, subcategoría, sub-subcategoría)',
        );
      }
    }

    const categoryData = {
      ...createCategoryDto,
      parentId: createCategoryDto.parentId
        ? new Types.ObjectId(createCategoryDto.parentId)
        : null,
      level,
      path,
    };

    const createdCategory = new this.categoryModel(categoryData);
    return await createdCategory.save();
  }

  async findAll(): Promise<Category[]> {
    return this.categoryModel.find({ isActive: true }).exec();
  }

  async findAllIncludingInactive(): Promise<Category[]> {
    return this.categoryModel.find().exec();
  }

  async findByType(type: CategoryType): Promise<Category[]> {
    return this.categoryModel.find({ type, isActive: true }).exec();
  }

  async findRootCategories(type?: CategoryType): Promise<Category[]> {
    const query: any = { parentId: null, isActive: true };
    if (type) {
      query.type = type;
    }
    return this.categoryModel.find(query).exec();
  }

  async findChildren(parentId: string): Promise<Category[]> {
    await this.findOne(parentId); // Validar que el padre existe
    return this.categoryModel
      .find({ parentId: new Types.ObjectId(parentId), isActive: true })
      .exec();
  }

  async findDescendants(categoryId: string): Promise<Category[]> {
    const category = await this.categoryModel.findById(categoryId).exec();
    if (!category) {
      throw new NotFoundException(
        `Categoría con ID ${categoryId} no encontrada`,
      );
    }
    const categoryPath = [...category.path, category._id.toString()];
    return this.categoryModel
      .find({
        path: { $in: categoryPath },
        isActive: true,
        _id: { $ne: category._id },
      })
      .exec();
  }

  async findTree(categoryId?: string): Promise<any> {
    let rootCategory: CategoryDocument | null = null;

    if (categoryId) {
      rootCategory = await this.categoryModel.findById(categoryId).exec();
      if (!rootCategory) {
        throw new NotFoundException(
          `Categoría con ID ${categoryId} no encontrada`,
        );
      }
      if (rootCategory.parentId) {
        throw new BadRequestException(
          'La categoría especificada no es una categoría raíz',
        );
      }
    }

    const buildTree = async (
      parentId: Types.ObjectId | null,
    ): Promise<any[]> => {
      const categories = await this.categoryModel
        .find({ parentId, isActive: true })
        .sort({ name: 1 })
        .exec();

      return Promise.all(
        categories.map(async (category) => {
          const children = await buildTree(category._id as Types.ObjectId);
          return {
            ...category.toObject(),
            children: children.length > 0 ? children : undefined,
          };
        }),
      );
    };

    if (rootCategory) {
      const children = await buildTree(rootCategory._id as Types.ObjectId);
      return {
        ...rootCategory.toObject(),
        children: children.length > 0 ? children : undefined,
      };
    }

    return buildTree(null);
  }

  async findOne(id: string): Promise<Category> {
    const category = await this.categoryModel.findById(id).exec();
    if (!category) {
      throw new NotFoundException(`Categoría con ID ${id} no encontrada`);
    }
    return category;
  }

  async update(
    id: string,
    updateCategoryDto: UpdateCategoryDto,
  ): Promise<Category> {
    // Si se está cambiando el parentId, validar que no cree referencias circulares
    if (updateCategoryDto.parentId) {
      await this.validateParent(id, updateCategoryDto.parentId);
    }

    const category = await this.findOne(id);

    // Si se cambió el parentId, recalcular level y path
    if (updateCategoryDto.parentId !== undefined) {
      let level = 0;
      let path: string[] = [];

      if (updateCategoryDto.parentId) {
        const parentCategory = await this.categoryModel
          .findById(updateCategoryDto.parentId)
          .exec();
        if (!parentCategory) {
          throw new NotFoundException(
            `Categoría padre con ID ${updateCategoryDto.parentId} no encontrada`,
          );
        }
        level = parentCategory.level + 1;
        path = [
          ...parentCategory.path,
          parentCategory._id.toString(),
        ];
      }

      updateCategoryDto = {
        ...updateCategoryDto,
        parentId: updateCategoryDto.parentId
          ? new Types.ObjectId(updateCategoryDto.parentId)
          : null,
        level,
        path,
      } as any;
    }

    const updatedCategory = await this.categoryModel
      .findByIdAndUpdate(id, updateCategoryDto, { new: true })
      .exec();

    if (!updatedCategory) {
      throw new NotFoundException(`Categoría con ID ${id} no encontrada`);
    }

    // Si se cambió el parentId, actualizar el path de todas las subcategorías
    if (updateCategoryDto.parentId !== undefined) {
      await this.updateChildrenPaths(updatedCategory._id.toString(), updatedCategory.path);
    }

    return updatedCategory;
  }

  async remove(id: string): Promise<void> {
    const category = await this.categoryModel.findById(id).exec();
    if (!category) {
      throw new NotFoundException(`Categoría con ID ${id} no encontrada`);
    }

    // Verificar si tiene subcategorías
    const childrenCount = await this.categoryModel.countDocuments({
      parentId: category._id,
    });

    if (childrenCount > 0) {
      throw new BadRequestException(
        'No se puede eliminar una categoría que tiene subcategorías. Elimine primero las subcategorías.',
      );
    }

    const result = await this.categoryModel.findByIdAndDelete(id).exec();
    if (!result) {
      throw new NotFoundException(`Categoría con ID ${id} no encontrada`);
    }
  }

  private async validateParent(
    categoryId: string,
    parentId: string,
  ): Promise<void> {
    if (categoryId === parentId) {
      throw new BadRequestException(
        'Una categoría no puede ser su propio padre',
      );
    }

    // Verificar que el parentId no sea un descendiente de categoryId (evitar ciclos)
    const category = await this.categoryModel.findById(categoryId).exec();
    if (!category) {
      throw new NotFoundException(`Categoría con ID ${categoryId} no encontrada`);
    }
    const descendants = await this.findDescendants(categoryId);

    if (descendants.some((desc: CategoryDocument) => desc._id.toString() === parentId)) {
      throw new BadRequestException(
        'No se puede establecer una subcategoría como padre de su categoría ancestro',
      );
    }
  }

  private async updateChildrenPaths(
    categoryId: string,
    newPath: string[],
  ): Promise<void> {
    const category = await this.findOne(categoryId);
    const currentPath = [...newPath, categoryId];
    const newLevel = newPath.length;

    // Actualizar directamente los hijos
    const children = await this.categoryModel
      .find({ parentId: new Types.ObjectId(categoryId) })
      .exec();

    for (const child of children) {
      await this.categoryModel.findByIdAndUpdate(child._id, {
        level: newLevel + 1,
        path: currentPath,
      });

      // Actualizar recursivamente los descendientes
      await this.updateChildrenPaths(child._id.toString(), currentPath);
    }
  }
}
