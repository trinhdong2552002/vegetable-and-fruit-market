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
import { ProductService } from './product.service';
import { ProductDto } from './dto/product.dto';

@ApiTags('Admin - Product')
@Controller('api/product')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Get()
  @ApiOperation({ summary: 'List all products (Admin)' })
  async getAllProducts() {
    return await this.productService.getAllProducts();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get product by ID (Admin)' })
  async getOneProduct(@Param('id') id: string) {
    return await this.productService.getOneProduct(id);
  }

  @Post()
  @ApiOperation({ summary: 'Create a product (Admin)' })
  async createProduct(@Body() data: ProductDto) {
    return await this.productService.createProduct(data);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a product (Admin)' })
  async updateProduct(@Param('id') id: string, @Body() data: ProductDto) {
    return await this.productService.updateProduct(id, data);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a product (Admin)' })
  async deleteProduct(@Param('id') id: string) {
    return await this.productService.deleteProduct(id);
  }
}
