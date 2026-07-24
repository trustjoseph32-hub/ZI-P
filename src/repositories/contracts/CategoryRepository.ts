import { ProductCategory } from '../../domain/product/types';

export interface CategoryRepository {
  getSupplementCategories(): Promise<ProductCategory[]>;
  getEcoCategories(): Promise<ProductCategory[]>;
  getBySlug(slug: string): Promise<ProductCategory | null>;
}
