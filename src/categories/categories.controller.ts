import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  UseGuards,
  HttpStatus,
  HttpCode,
  Inject,
  forwardRef,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiQuery,
  ApiParam,
} from '@nestjs/swagger';
import { CategoriesService } from './categories.service.js';
import { CreateCategoryDto } from './dto/create-category.dto.js';
import { UpdateCategoryDto } from './dto/update-category.dto.js';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { CategoryType } from './schemas/category.schema';
import { ProductsService } from '../products/products.service';

@ApiTags('categories')
@Controller('categories')
export class CategoriesController {
  constructor(
    private readonly categoriesService: CategoriesService,
    @Inject(forwardRef(() => ProductsService))
    private readonly productsService: ProductsService,
  ) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('manager')
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Crear una nueva categoría' })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Categoría creada exitosamente',
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Datos inválidos',
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'No autorizado',
  })
  @ApiResponse({
    status: HttpStatus.FORBIDDEN,
    description: 'No tiene permisos (requiere rol manager)',
  })
  create(@Body() createCategoryDto: CreateCategoryDto) {
    return this.categoriesService.create(createCategoryDto);
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todas las categorías activas' })
  @ApiQuery({
    name: 'type',
    required: false,
    enum: CategoryType,
    description: 'Filtrar categorías por tipo',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Lista de categorías activas',
  })
  findAll(@Query('type') type?: CategoryType) {
    if (type) {
      return this.categoriesService.findByType(type);
    }
    return this.categoriesService.findAll();
  }

  @Get('all')
  @ApiOperation({ summary: 'Obtener todas las categorías (incluyendo inactivas)' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Lista de todas las categorías',
  })
  findAllIncludingInactive() {
    return this.categoriesService.findAllIncludingInactive();
  }

  @Get('root')
  @ApiOperation({ summary: 'Obtener solo las categorías raíz' })
  @ApiQuery({
    name: 'type',
    required: false,
    enum: CategoryType,
    description: 'Filtrar categorías por tipo',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Lista de categorías raíz',
  })
  findRootCategories(@Query('type') type?: CategoryType) {
    return this.categoriesService.findRootCategories(type);
  }

  @Get('tree')
  @ApiOperation({ summary: 'Obtener árbol completo de categorías con jerarquía' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Árbol completo de categorías',
  })
  findTree() {
    return this.categoriesService.findTree();
  }

  @Get('tree/:id')
  @ApiOperation({ summary: 'Obtener árbol de categorías desde una categoría raíz específica' })
  @ApiParam({ name: 'id', description: 'ID de la categoría raíz' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Árbol de categorías desde la categoría especificada',
  })
  findTreeById(@Param('id') id: string) {
    return this.categoriesService.findTree(id);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener una categoría por ID' })
  @ApiParam({ name: 'id', description: 'ID de la categoría' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Categoría encontrada',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Categoría no encontrada',
  })
  findOne(@Param('id') id: string) {
    return this.categoriesService.findOne(id);
  }

  @Get(':id/children')
  @ApiOperation({ summary: 'Obtener subcategorías directas de una categoría' })
  @ApiParam({ name: 'id', description: 'ID de la categoría padre' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Lista de subcategorías',
  })
  findChildren(@Param('id') id: string) {
    return this.categoriesService.findChildren(id);
  }

  @Get(':id/descendants')
  @ApiOperation({ summary: 'Obtener todos los descendientes de una categoría' })
  @ApiParam({ name: 'id', description: 'ID de la categoría' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Lista de categorías descendientes',
  })
  findDescendants(@Param('id') id: string) {
    return this.categoriesService.findDescendants(id);
  }

  @Get(':id/products')
  @ApiOperation({ summary: 'Obtener todos los productos de una categoría específica' })
  @ApiParam({ name: 'id', description: 'ID de la categoría' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Lista de productos activos de la categoría',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Categoría no encontrada',
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'ID de categoría inválido',
  })
  findProductsByCategory(@Param('id') id: string) {
    return this.productsService.findByCategory(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('manager')
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Actualizar una categoría' })
  @ApiParam({ name: 'id', description: 'ID de la categoría' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Categoría actualizada exitosamente',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Categoría no encontrada',
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'No autorizado',
  })
  @ApiResponse({
    status: HttpStatus.FORBIDDEN,
    description: 'No tiene permisos (requiere rol manager)',
  })
  update(@Param('id') id: string, @Body() updateCategoryDto: UpdateCategoryDto) {
    return this.categoriesService.update(id, updateCategoryDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('manager')
  @HttpCode(HttpStatus.OK)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Eliminar una categoría' })
  @ApiParam({ name: 'id', description: 'ID de la categoría' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Categoría eliminada exitosamente',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Categoría no encontrada',
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'No se puede eliminar una categoría con subcategorías',
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'No autorizado',
  })
  @ApiResponse({
    status: HttpStatus.FORBIDDEN,
    description: 'No tiene permisos (requiere rol manager)',
  })
  remove(@Param('id') id: string) {
    return this.categoriesService.remove(id);
  }
}
