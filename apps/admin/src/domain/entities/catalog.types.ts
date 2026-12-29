export interface ApiCategory {
  id: string;
  name: string;
  description?: string;
  imageUrl?: string;
}

export interface UpsertCategoryPayload {
  name: string;
  description?: string;
  imageUrl?: string;
}

export interface ApiProduct {
  id: string;
  name: string;
  price: number;
  stock: number;
  unit: string;
  weight: number;
  rating: number;
  imageUrl: string;
  isActive: boolean;
  categoryId: string;
  category?: ApiCategory;
}

export interface UpsertProductPayload {
  name: string;
  price: number;
  stock: number;
  unit: string;
  weight?: number;
  rating?: number;
  imageUrl?: string;
  isActive?: boolean;
  categoryId: string;
}
