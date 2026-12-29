import {
  ApiCategory,
  UpsertCategoryPayload,
} from '../../domain/entities/catalog.types';
import { adminApiClient } from '../api/admin-api.client';

export class CategoryApiRepository {
  private readonly basePath = '/api/category';

  findAll(): Promise<ApiCategory[]> {
    return adminApiClient.get<ApiCategory[]>(this.basePath);
  }

  findById(id: string): Promise<ApiCategory> {
    return adminApiClient.get<ApiCategory>(`${this.basePath}/${id}`);
  }

  create(payload: UpsertCategoryPayload): Promise<ApiCategory> {
    return adminApiClient.post<ApiCategory>(this.basePath, payload);
  }

  update(id: string, payload: UpsertCategoryPayload): Promise<ApiCategory> {
    return adminApiClient.put<ApiCategory>(`${this.basePath}/${id}`, payload);
  }

  delete(id: string): Promise<{ deleted: boolean; id: string }> {
    return adminApiClient.delete<{ deleted: boolean; id: string }>(
      `${this.basePath}/${id}`,
    );
  }
}
