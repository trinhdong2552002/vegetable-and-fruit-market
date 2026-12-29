import {
  ApiProduct,
  UpsertProductPayload,
} from '../../domain/entities/catalog.types';
import { adminApiClient } from '../api/admin-api.client';

export class ProductApiRepository {
  private readonly basePath = '/api/product';

  findAll(): Promise<ApiProduct[]> {
    return adminApiClient.get<ApiProduct[]>(this.basePath);
  }

  findById(id: string): Promise<ApiProduct> {
    return adminApiClient.get<ApiProduct>(`${this.basePath}/${id}`);
  }

  create(payload: UpsertProductPayload): Promise<ApiProduct> {
    return adminApiClient.post<ApiProduct>(this.basePath, payload);
  }

  update(id: string, payload: UpsertProductPayload): Promise<ApiProduct> {
    return adminApiClient.put<ApiProduct>(`${this.basePath}/${id}`, payload);
  }

  delete(id: string): Promise<{ deleted: boolean; id: string }> {
    return adminApiClient.delete<{ deleted: boolean; id: string }>(
      `${this.basePath}/${id}`,
    );
  }
}
