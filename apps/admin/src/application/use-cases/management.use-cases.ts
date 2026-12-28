import { UseCase } from '@market/shared-application';
import {
  AdminUserItem,
  CategoryItem,
  MarketProductItem,
  RoleItem,
} from '../../domain/entities/admin.types';
import {
  ICategoryRepository,
  IMarketProductRepository,
  IRoleRepository,
  IUserRepository,
} from '../../domain/repositories/management.repository';

export class GetRolesUseCase implements UseCase<void, RoleItem[]> {
  constructor(private readonly roleRepository: IRoleRepository) {}
  execute(): Promise<RoleItem[]> {
    return this.roleRepository.findAll();
  }
}

export class GetUsersUseCase implements UseCase<void, AdminUserItem[]> {
  constructor(private readonly userRepository: IUserRepository) {}
  execute(): Promise<AdminUserItem[]> {
    return this.userRepository.findAll();
  }
}

export class GetCategoriesUseCase implements UseCase<void, CategoryItem[]> {
  constructor(private readonly categoryRepository: ICategoryRepository) {}
  execute(): Promise<CategoryItem[]> {
    return this.categoryRepository.findAll();
  }
}

export class GetMarketProductsUseCase
  implements UseCase<void, MarketProductItem[]>
{
  constructor(private readonly productRepository: IMarketProductRepository) {}
  execute(): Promise<MarketProductItem[]> {
    return this.productRepository.findAll();
  }
}
