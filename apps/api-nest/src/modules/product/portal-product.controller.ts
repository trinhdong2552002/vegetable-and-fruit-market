import { Controller, Get, Param } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { ProductService } from './product.service';

@ApiTags('Portal - Product')
@Controller('portal/product')
export class PortalProductController {
  constructor(private readonly productService: ProductService) {}

  @Get()
  @ApiOperation({ summary: 'List active products (Portal)' })
  async getAllProducts() {
    return await this.productService.getActiveProducts();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get product by ID (Portal)' })
  async getOneProduct(@Param('id') id: string) {
    return await this.productService.getOneProduct(id);
  }
}
