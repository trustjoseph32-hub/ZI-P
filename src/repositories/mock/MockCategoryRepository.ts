import { CategoryRepository } from '../contracts/CategoryRepository';
import { ProductCategory } from '../../domain/product/types';
import { mockDelay } from '../../infrastructure/delay/mockDelay';
import { mockCategories } from '../../data/mock/seedData';

export class MockCategoryRepository implements CategoryRepository {
  async getSupplementCategories(): Promise<ProductCategory[]> {
    await mockDelay();
    return mockCategories.filter(c => c.type === 'supplement');
  }
  async getEcoCategories(): Promise<ProductCategory[]> {
    await mockDelay();
    return mockCategories.filter(c => c.type === 'eco');
  }
  async getBySlug(slug: string): Promise<ProductCategory | null> {
    await mockDelay();
    const category = mockCategories.find(c => c.slug === slug);
    return category || null;
  }
}
