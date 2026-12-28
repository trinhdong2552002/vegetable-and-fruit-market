import { UseCase } from '@market/shared-application';
import { ProductProps } from '@market/shared-domain';
import { PortalProductRepository } from '../../domain/repositories/product.repository';

export class GetPortalProductsUseCase
  implements UseCase<void, ProductProps[]>
{
  constructor(private readonly productRepository: PortalProductRepository) {}

  execute(): Promise<ProductProps[]> {
    return this.productRepository.findAll();
  }
}
