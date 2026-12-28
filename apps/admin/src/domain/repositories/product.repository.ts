import { ProductProps } from '@market/shared-domain';

export interface AdminProductRepository {
  findAll(): Promise<ProductProps[]>;
  findById(id: number): Promise<ProductProps | null>;
}
