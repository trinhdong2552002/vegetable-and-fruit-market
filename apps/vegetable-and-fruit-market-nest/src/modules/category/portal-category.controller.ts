import { Controller, Get, Param } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { CategoryService } from './category.service';

@ApiTags('Portal - Category')
@Controller('portal/category')
export class PortalCategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  @Get()
  @ApiOperation({ summary: 'List all categories (Portal)' })
  getAll() {
    return this.categoryService.getAllCategories();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get category by ID (Portal)' })
  getOne(@Param('id') id: string) {
    return this.categoryService.getOneCategory(id);
  }
}
