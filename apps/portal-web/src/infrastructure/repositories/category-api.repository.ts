import { CategoryProps } from '@market/shared-domain';
import { ApiClient } from '@market/shared-infrastructure';

export class PortalCategoryApiRepository {
  constructor(private readonly apiClient: ApiClient) {}

  findAll(): Promise<CategoryProps[]> {
    return this.apiClient.get<CategoryProps[]>('/portal/category');
  }

  findById(id: string): Promise<CategoryProps | null> {
    return this.apiClient.get<CategoryProps | null>(`/portal/category/${id}`);
  }
}
