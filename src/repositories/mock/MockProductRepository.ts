import { ProductRepository, ProductFilters } from '../contracts/ProductRepository';
import { Product, ProductListResult, ProductTask, ProductState, ProductAudience, ProductIngredient, isSupplementProduct, isEcoProduct } from '../../domain/product/types';
import { mockDelay } from '../../infrastructure/delay/mockDelay';
import { mockProducts, mockTasks, mockStates, mockAudiences, mockIngredientsList } from '../../data/mock/seedData';
import { MockApiError } from '../../infrastructure/errors/MockApiError';

export class MockProductRepository implements ProductRepository {
  async getAll(filters?: ProductFilters): Promise<Product[]> {
    const res = await this.getList(filters);
    return res.items;
  }

  async getList(filters?: ProductFilters): Promise<ProductListResult> {
    await mockDelay();
    
    // Simulate force error if configured (assuming we check localStorage or some config somewhere, 
    // but typically mock API error can be thrown based on a flag. We'll skip for now unless requested).

    let result = [...mockProducts];
    
    // Default to supplement if type is not specified, but let type filter override it
    if (filters && filters.type) {
      result = result.filter(p => p.type === filters.type);
    } else {
      result = result.filter(p => p.type === 'supplement');
    }
    
    if (filters) {
      if (filters.categoryId) {
        result = result.filter(p => p.categoryId === filters.categoryId);
      }
      if (filters.type) {
        result = result.filter(p => p.type === filters.type);
      }
      if (filters.search) {
        const search = filters.search.toLowerCase();
        result = result.filter(p => 
          p.name.toLowerCase().includes(search) || 
          p.description.toLowerCase().includes(search)
        );
      }
      if (filters.tasks && filters.tasks.length > 0) {
        result = result.filter(p => p.type === 'supplement' && filters.tasks!.some(taskId => p.taskIds.includes(taskId)));
      }
      if (filters.states && filters.states.length > 0) {
        result = result.filter(p => p.type === 'supplement' && filters.states!.some(stateId => p.stateIds.includes(stateId)));
      }
      if (filters.audiences && filters.audiences.length > 0) {
        result = result.filter(p => p.type === 'supplement' && filters.audiences!.some(audId => p.audienceIds.includes(audId)));
      }
      
      if (filters.availability) {
        if (filters.availability === 'in_stock') {
          result = result.filter(p => p.variants?.some(v => v.stockStatus === 'in_stock' || v.stockStatus === 'preorder' || v.stock > 0));
        } else if (filters.availability === 'preorder') {
          result = result.filter(p => p.type === 'eco' && p.availableForPreorder);
        }
      }
      
      if (filters.delivery) {
        result = result.filter(p => p.type === 'eco' && p.deliveryProfile === filters.delivery);
      }
      
      if (filters.coldChain === 'true') {
        result = result.filter(p => p.type === 'eco' && p.requiresColdChain);
      }
      
      // Sorting
      if (filters.sort) {
        switch (filters.sort) {
          case 'name':
            result.sort((a, b) => a.name.localeCompare(b.name));
            break;
          case 'price_asc':
            result.sort((a, b) => a.price - b.price);
            break;
          case 'price_desc':
            result.sort((a, b) => b.price - a.price);
            break;
          case 'default':
          default:
            break;
        }
      }
    }
    
    const page = filters?.page || 1;
    const limit = filters?.limit || 12;
    const total = result.length;
    const totalPages = Math.ceil(total / limit);
    const offset = (page - 1) * limit;
    
    result = result.slice(offset, offset + limit);
    
    // Return copies
    return {
      items: JSON.parse(JSON.stringify(result)),
      total,
      page,
      totalPages
    };
  }

  async getBySlug(slug: string): Promise<Product | null> {
    await mockDelay();
    const product = mockProducts.find(p => p.slug === slug);
    return product ? JSON.parse(JSON.stringify(product)) : null;
  }

  async getByIds(ids: string[]): Promise<Product[]> {
    await mockDelay();
    const result = mockProducts.filter(p => ids.includes(p.id));
    return JSON.parse(JSON.stringify(result));
  }

  async getTasks(): Promise<ProductTask[]> {
    await mockDelay();
    return JSON.parse(JSON.stringify(mockTasks));
  }

  async getStates(): Promise<ProductState[]> {
    await mockDelay();
    return JSON.parse(JSON.stringify(mockStates));
  }

  async getAudiences(): Promise<ProductAudience[]> {
    await mockDelay();
    return JSON.parse(JSON.stringify(mockAudiences));
  }

  async getIngredients(): Promise<ProductIngredient[]> {
    await mockDelay();
    return JSON.parse(JSON.stringify(mockIngredientsList));
  }

  async getRelatedProducts(productId: string): Promise<Product[]> {
    await mockDelay();
    const result = mockProducts
      .filter(p => p.id !== productId)
      .slice(0, 3);
    return JSON.parse(JSON.stringify(result));
  }
}
