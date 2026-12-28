import { UseCase } from '@market/shared-application';
import { ProductProps } from '@market/shared-domain';
import { AdminProductRepository } from '../../domain/repositories/product.repository';

export class GetAdminProductsUseCase
  implements UseCase<void, ProductProps[]>
{
  constructor(private readonly productRepository: AdminProductRepository) {}

  execute(): Promise<ProductProps[]> {
    return this.productRepository.findAll();
  }
}
