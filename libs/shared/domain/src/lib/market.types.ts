import { BaseEntity } from './base.entity';

export enum UserRole {
  ADMIN = 'admin',
  CUSTOMER = 'customer',
}

export interface CategoryProps extends BaseEntity<number> {
  name: string;
  description?: string;
}

export interface ProductProps extends BaseEntity<number> {
  name: string;
  price: number;
  stock: number;
  categoryId?: number;
  description?: string;
  imageUrl?: string;
}

export interface UserProps extends BaseEntity<number> {
  email: string;
  fullName?: string;
  role: UserRole;
}
