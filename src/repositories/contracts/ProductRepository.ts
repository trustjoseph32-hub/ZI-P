import { Product, ProductFilters as DomainProductFilters, ProductListResult, ProductTask, ProductState, ProductAudience, ProductIngredient, ProductSort } from '../../domain/product/types';

// Keep compatibility with old code
export interface ProductFilters extends DomainProductFilters {
  categoryId?: string;
  type?: any; // To avoid type issues for now, we use string in domain but old code uses string
  sort?: ProductSort;
  page?: number;
  limit?: number;
}

export interface ProductRepository {
  getAll(filters?: ProductFilters): Promise<Product[]>; // keep for old compatibility, but we might want to return ProductListResult instead if requested.
  // We'll add getList that returns ProductListResult
  getList(filters?: ProductFilters): Promise<ProductListResult>;
  
  getBySlug(slug: string): Promise<Product | null>;
  getByIds(ids: string[]): Promise<Product[]>;
  getTasks(): Promise<ProductTask[]>;
  getStates(): Promise<ProductState[]>;
  getAudiences(): Promise<ProductAudience[]>;
  getIngredients(): Promise<ProductIngredient[]>;
  getRelatedProducts(productId: string): Promise<Product[]>;
}
