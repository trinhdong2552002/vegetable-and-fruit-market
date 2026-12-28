export interface AuthSession {
  email: string;
  name: string;
  role: string;
  token: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RoleItem {
  id: string;
  name: string;
  description: string;
  permissions: string[];
  userCount: number;
  status: 'Active' | 'Archived';
}

export interface AdminUserItem {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'Active' | 'Invited' | 'Suspended';
  lastActive: string;
}

export interface CategoryItem {
  id: string;
  name: string;
  slug: string;
  productCount: number;
  status: 'Published' | 'Draft';
  description: string;
}

export interface MarketProductItem {
  id: string;
  name: string;
  sku: string;
  category: string;
  price: number;
  unit: string;
  stock: number;
  status: 'In Stock' | 'Low Stock' | 'Out of Stock';
}
