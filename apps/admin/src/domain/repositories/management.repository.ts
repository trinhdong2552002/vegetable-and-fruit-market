import {
  AdminUserItem,
  CategoryItem,
  MarketProductItem,
  RoleItem,
} from '../entities/admin.types';

export interface IRoleRepository {
  findAll(): Promise<RoleItem[]>;
}

export interface IUserRepository {
  findAll(): Promise<AdminUserItem[]>;
}

export interface ICategoryRepository {
  findAll(): Promise<CategoryItem[]>;
}

export interface IMarketProductRepository {
  findAll(): Promise<MarketProductItem[]>;
}
