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

export class MockRoleRepository implements IRoleRepository {
  async findAll(): Promise<RoleItem[]> {
    return [
      {
        id: 'role-1',
        name: 'Super Admin',
        description: 'Full access to auth, inventory, pricing, and store settings.',
        permissions: ['auth:read', 'auth:write', 'product:read', 'product:write', 'category:write'],
        userCount: 2,
        status: 'Active',
      },
      {
        id: 'role-2',
        name: 'Catalog Manager',
        description: 'Manage products, categories, seasonal pricing, and stock levels.',
        permissions: ['product:read', 'product:write', 'category:read', 'category:write'],
        userCount: 4,
        status: 'Active',
      },
      {
        id: 'role-3',
        name: 'Inventory Clerk',
        description: 'Update daily fresh produce stock counts and batch arrivals.',
        permissions: ['product:read', 'product:stock'],
        userCount: 6,
        status: 'Active',
      },
      {
        id: 'role-4',
        name: 'Support Viewer',
        description: 'Read-only access to product availability and user accounts.',
        permissions: ['auth:read', 'product:read'],
        userCount: 3,
        status: 'Archived',
      },
    ];
  }
}

export class MockUserRepository implements IUserRepository {
  async findAll(): Promise<AdminUserItem[]> {
    return [
      {
        id: 'usr-1',
        name: 'Market Super Admin',
        email: 'admin@fruitmarket.com',
        role: 'Super Admin',
        status: 'Active',
        lastActive: 'Just now',
      },
      {
        id: 'usr-2',
        name: 'Linh Nguyen',
        email: 'linh.nguyen@fruitmarket.com',
        role: 'Catalog Manager',
        status: 'Active',
        lastActive: '14 mins ago',
      },
      {
        id: 'usr-3',
        name: 'Minh Tran',
        email: 'minh.tran@fruitmarket.com',
        role: 'Inventory Clerk',
        status: 'Active',
        lastActive: '2 hours ago',
      },
      {
        id: 'usr-4',
        name: 'Elena Park',
        email: 'elena.park@fruitmarket.com',
        role: 'Catalog Manager',
        status: 'Invited',
        lastActive: 'Pending invite',
      },
      {
        id: 'usr-5',
        name: 'David Pham',
        email: 'david.pham@fruitmarket.com',
        role: 'Support Viewer',
        status: 'Suspended',
        lastActive: '12 days ago',
      },
    ];
  }
}

export class MockCategoryRepository implements ICategoryRepository {
  async findAll(): Promise<CategoryItem[]> {
    return [
      {
        id: 'cat-1',
        name: 'Tropical Fruits',
        slug: 'tropical-fruits',
        productCount: 28,
        status: 'Published',
        description: 'Fresh mangoes, dragon fruit, pineapples, and papayas.',
      },
      {
        id: 'cat-2',
        name: 'Leafy Greens',
        slug: 'leafy-greens',
        productCount: 19,
        status: 'Published',
        description: 'Hydroponic lettuce, baby spinach, kale, and bok choy.',
      },
      {
        id: 'cat-3',
        name: 'Citrus & Berries',
        slug: 'citrus-berries',
        productCount: 24,
        status: 'Published',
        description: 'Sweet navel oranges, strawberries, blueberries, and limes.',
      },
      {
        id: 'cat-4',
        name: 'Root Vegetables',
        slug: 'root-vegetables',
        productCount: 15,
        status: 'Published',
        description: 'Organic carrots, sweet potatoes, beets, and ginger.',
      },
      {
        id: 'cat-5',
        name: 'Seasonal Gift Boxes',
        slug: 'seasonal-gift-boxes',
        productCount: 4,
        status: 'Draft',
        description: 'Curated seasonal fruit hampers for holidays.',
      },
    ];
  }
}

export class MockMarketProductRepository implements IMarketProductRepository {
  async findAll(): Promise<MarketProductItem[]> {
    return [
      {
        id: 'prd-1',
        name: 'Organic Hass Avocados',
        sku: 'FRT-AVO-001',
        category: 'Tropical Fruits',
        price: 4.5,
        unit: 'kg',
        stock: 142,
        status: 'In Stock',
      },
      {
        id: 'prd-2',
        name: 'Baby Spinach Leaves',
        sku: 'VEG-SPN-014',
        category: 'Leafy Greens',
        price: 2.8,
        unit: '250g pack',
        stock: 18,
        status: 'Low Stock',
      },
      {
        id: 'prd-3',
        name: 'Sweet Navel Oranges',
        sku: 'FRT-ORG-008',
        category: 'Citrus & Berries',
        price: 3.2,
        unit: 'kg',
        stock: 210,
        status: 'In Stock',
      },
      {
        id: 'prd-4',
        name: 'Dalat Strawberries',
        sku: 'FRT-STR-022',
        category: 'Citrus & Berries',
        price: 6.9,
        unit: '500g box',
        stock: 0,
        status: 'Out of Stock',
      },
      {
        id: 'prd-5',
        name: 'Heirloom Carrots',
        sku: 'VEG-CAR-005',
        category: 'Root Vegetables',
        price: 2.4,
        unit: 'kg',
        stock: 95,
        status: 'In Stock',
      },
      {
        id: 'prd-6',
        name: 'Hoa Loc Mangoes',
        sku: 'FRT-MNG-011',
        category: 'Tropical Fruits',
        price: 5.2,
        unit: 'kg',
        stock: 12,
        status: 'Low Stock',
      },
    ];
  }
}
