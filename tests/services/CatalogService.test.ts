import { describe, it, expect, beforeEach } from 'vitest';
import { CatalogService } from '../../src/services/CatalogService';
import { MockProductRepository } from '../../src/repositories/mock/MockProductRepository';
import { MockCategoryRepository } from '../../src/repositories/mock/MockCategoryRepository';

describe('CatalogService', () => {
  let service: CatalogService;

  beforeEach(() => {
    service = new CatalogService(new MockProductRepository(), new MockCategoryRepository());
  });

  it('should get supplements list', async () => {
    const list = await service.getSupplementsList();
    expect(list.items.length).toBeGreaterThan(0);
    expect(list.items[0].type).toBe('supplement');
  });

  it('should normalize filters', () => {
    const filters = service.normalizeFilters({
      search: 'immunity',
      tasks: ['task-1', 'task-2'],
      sort: 'price_asc',
      page: '2'
    });
    
    expect(filters.search).toBe('immunity');
    expect(filters.tasks).toEqual(['task-1', 'task-2']);
    expect(filters.sort).toBe('price_asc');
    expect(filters.page).toBe(2);
  });

  it('should reject unknown sort', () => {
    const filters = service.normalizeFilters({
      sort: 'unknown'
    });
    expect(filters.sort).toBe('default');
  });

  it('should fetch product detail', async () => {
    const p = await service.getProductDetail('immunity');
    expect(p?.slug).toBe('immunity');
  });

  it('should get eco list', async () => {
    const res = await service.getEcoList();
    expect(res.items.every(p => p.type === 'eco')).toBe(true);
  });

  it('should get eco product detail by slug', async () => {
    const detail = await service.getEcoProductBySlug('altay-honey');
    expect(detail).not.toBeNull();
    expect(detail?.type).toBe('eco');
  });

  it('should return null for unknown eco slug', async () => {
    const detail = await service.getEcoProductBySlug('unknown-eco-slug-404');
    expect(detail).toBeNull();
  });
});
