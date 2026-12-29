import { ProductProps } from '@market/shared-domain';
import { ApiClient } from '@market/shared-infrastructure';
import { PortalProductRepository } from '../../domain/repositories/product.repository';

export class ProductApiRepository implements PortalProductRepository {
  constructor(private readonly apiClient: ApiClient) {}

  findAll(): Promise<ProductProps[]> {
    return this.apiClient.get<ProductProps[]>('/portal/product');
  }

  findById(id: number): Promise<ProductProps | null> {
    return this.apiClient.get<ProductProps | null>(`/portal/product/${id}`);
  }
}
