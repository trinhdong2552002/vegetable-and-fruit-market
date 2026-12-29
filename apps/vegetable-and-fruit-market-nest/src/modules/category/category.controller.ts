import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { CategoryService } from './category.service';
import { CategoryDto } from './dto/category.dto';

@ApiTags('Admin - Category')
@Controller('api/category')
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  @Get()
  @ApiOperation({ summary: 'List all categories (Admin)' })
  getAll() {
    return this.categoryService.getAllCategories();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get category by ID (Admin)' })
  getOne(@Param('id') id: string) {
    return this.categoryService.getOneCategory(id);
  }

  @Post()
  @ApiOperation({ summary: 'Create a category (Admin)' })
  async createCategory(@Body() data: CategoryDto) {
    return await this.categoryService.createCategory(data);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a category (Admin)' })
  async updateCategory(@Param('id') id: string, @Body() data: CategoryDto) {
    return await this.categoryService.updateCategory(id, data);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a category (Admin)' })
  async deleteCategory(@Param('id') id: string) {
    return await this.categoryService.deleteCategory(id);
  }
}
