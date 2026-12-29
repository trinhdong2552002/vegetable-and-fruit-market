import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Product } from './entity/product.entity';
import { Repository } from 'typeorm';
import { ProductDto } from './dto/product.dto';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product)
    private productRepository: Repository<Product>,
  ) {}

  async getAllProducts(): Promise<Product[]> {
    return await this.productRepository.find({
      relations: ['category'],
      order: { name: 'ASC' },
    });
  }

  async getActiveProducts(): Promise<Product[]> {
    return await this.productRepository.find({
      where: { isActive: true },
      relations: ['category'],
      order: { name: 'ASC' },
    });
  }

  async getOneProduct(id: string): Promise<Product> {
    const product = await this.productRepository.findOne({
      where: { id },
      relations: ['category'],
    });
    if (!product) {
      throw new NotFoundException('Product not found');
    }
    return product;
  }

  async createProduct(data: ProductDto): Promise<Product> {
    const newProduct = this.productRepository.create({
      weight: 1,
      rating: 5,
      imageUrl: '',
      isActive: true,
      ...data,
    });
    return await this.productRepository.save(newProduct);
  }

  async updateProduct(id: string, data: ProductDto): Promise<Product> {
    const product = await this.productRepository.findOneBy({ id });
    if (!product) {
      throw new NotFoundException('Product not found');
    }
    const updatedProduct = this.productRepository.merge(product, data);
    return await this.productRepository.save(updatedProduct);
  }

  async deleteProduct(id: string): Promise<{ deleted: boolean; id: string }> {
    const product = await this.productRepository.findOneBy({ id });
    if (!product) {
      throw new NotFoundException('Product not found');
    }
    await this.productRepository.delete(id);
    return { deleted: true, id };
  }
}
