import { ProductProps } from '@market/shared-domain';

export interface PortalProductRepository {
  findAll(): Promise<ProductProps[]>;
  findById(id: number): Promise<ProductProps | null>;
}
