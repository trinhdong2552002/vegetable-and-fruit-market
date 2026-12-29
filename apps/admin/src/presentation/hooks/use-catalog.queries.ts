'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  UpsertCategoryPayload,
  UpsertProductPayload,
} from '../../domain/entities/catalog.types';
import { CategoryApiRepository } from '../../infrastructure/repositories/category-api.repository';
import { ProductApiRepository } from '../../infrastructure/repositories/product-api.repository';

const categoryRepo = new CategoryApiRepository();
const productRepo = new ProductApiRepository();

export const CATALOG_QUERY_KEYS = {
  categories: ['admin', 'categories'] as const,
  products: ['admin', 'products'] as const,
};

export function useCategoriesQuery() {
  return useQuery({
    queryKey: CATALOG_QUERY_KEYS.categories,
    queryFn: () => categoryRepo.findAll(),
  });
}

export function useCreateCategoryMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: UpsertCategoryPayload) => categoryRepo.create(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: CATALOG_QUERY_KEYS.categories });
    },
  });
}

export function useUpdateCategoryMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: UpsertCategoryPayload;
    }) => categoryRepo.update(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: CATALOG_QUERY_KEYS.categories });
      queryClient.invalidateQueries({ queryKey: CATALOG_QUERY_KEYS.products });
    },
  });
}

export function useDeleteCategoryMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => categoryRepo.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: CATALOG_QUERY_KEYS.categories });
    },
  });
}

export function useProductsQuery() {
  return useQuery({
    queryKey: CATALOG_QUERY_KEYS.products,
    queryFn: () => productRepo.findAll(),
  });
}

export function useCreateProductMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: UpsertProductPayload) => productRepo.create(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: CATALOG_QUERY_KEYS.products });
    },
  });
}

export function useUpdateProductMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: UpsertProductPayload;
    }) => productRepo.update(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: CATALOG_QUERY_KEYS.products });
    },
  });
}

export function useDeleteProductMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => productRepo.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: CATALOG_QUERY_KEYS.products });
    },
  });
}
